import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { stripFencedCodeBlocks } from "./sync-version.mjs";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const defaultRootDir = path.resolve(scriptDir, "..");

const DEFAULT_CONFIG = {
  validation: {
    requiredFiles: [
      "README.md",
      "README.id.md",
      "PRD.md",
      "DESIGN.md",
      "CHANGELOG.md",
      "AGENTS.md",
      "CONTRIBUTING.md",
      "SECURITY.md",
      "LICENSE",
      "docs/RELEASE-CHECKLIST.md",
      "docs/adr/README.md",
      "docs/adr/0000-template.md",
      "docs/planning/README.md",
      "docs/planning/BACKLOG.md",
      "docs/planning/sprints/00-template.md",
      "docs/RUNBOOK.md",
      ".github/pull_request_template.md",
    ],
    headingRules: {
      "README.md": ["^#\\s+.+"],
      "README.id.md": ["^#\\s+.+"],
      "PRD.md": [
        "^#\\s+PRD\\b",
        "^##\\s+.*(Kebutuhan fungsional|Functional requirements)",
        "^##\\s+.*(Metrik keberhasilan|Success metrics)",
      ],
      "DESIGN.md": [
        "^#\\s+Design\\b",
        "^##\\s+.*(Arsitektur sistem|System architecture)",
        "^##\\s+.*(Keamanan dan privasi|Security and privacy)",
      ],
      "CHANGELOG.md": ["^#\\s+Changelog\\b", "^##\\s+\\[Unreleased\\]"],
      "AGENTS.md": [
        "^#\\s+AGENTS",
        "^##\\s+.*(Perintah kerja|Commands)",
        "^##\\s+.*(Batas kerja|Boundaries)",
      ],
      "CONTRIBUTING.md": ["^#\\s+"],
      "SECURITY.md": ["^#\\s+"],
      "docs/RELEASE-CHECKLIST.md": ["^#\\s+"],
      "docs/adr/0000-template.md": ["^#\\s+ADR-0000"],
      "docs/planning/README.md": ["^#\\s+"],
      "docs/planning/BACKLOG.md": ["^#\\s+"],
      "docs/planning/sprints/00-template.md": ["^#\\s+Sprint"],
      "docs/RUNBOOK.md": ["^#\\s+"],
    },
    placeholderScanFiles: [
      "README.md",
      "README.id.md",
      "PRD.md",
      "DESIGN.md",
      "AGENTS.md",
      "SECURITY.md",
      "LICENSE",
      "docs/planning/BACKLOG.md",
      "docs/RUNBOOK.md",
      "kit.config.json",
    ],
    criticalPlaceholders: [
      "{{PROJECT_NAME}}",
      "{{SECURITY_CONTACT}}",
      "{{REPO_URL}}",
      "{{COPYRIGHT_HOLDER}}",
      "{{YEAR}}",
    ],
    secretScan: {
      enabled: true,
      ignoredDirectories: [
        ".git",
        "node_modules",
        "dist",
        "build",
        "coverage",
        ".next",
        ".turbo",
      ],
      ignoredPaths: ["scripts/validate-kit.mjs", "scripts/__tests__"],
    },
  },
};

const MAX_SCAN_BYTES = 512 * 1024;

function buildSecretRules() {
  const pemPrefix = "-----BEGIN ";
  const pemSuffix = "PRIVATE KEY-----";
  return [
    {
      name: "Private Key PEM",
      regex: new RegExp(
        `${pemPrefix}(?:RSA |EC |OPENSSH |DSA |PGP )?${pemSuffix}`,
      ),
    },
    {
      name: "GitHub Token",
      regex: new RegExp(
        `\\b(?:gh[pousr]_[A-Za-z0-9_]{36,}|github_pat_[A-Za-z0-9_]{20,})\\b`,
      ),
    },
    {
      name: "AWS Access Key ID",
      regex: new RegExp(`\\bAKIA[0-9A-Z]{16}\\b`),
    },
  ];
}

const SECRET_RULES = buildSecretRules();

export function stripInlineCode(content) {
  return content.replace(/`[^`\n]+`/g, "");
}

function toPosixRelative(rootDir, targetPath) {
  return path.relative(rootDir, targetPath).split(path.sep).join("/");
}

function isIgnoredRelativePath(relPosix, ignoredPaths) {
  if (!relPosix) return false;
  return ignoredPaths.some((entry) => {
    const clean = entry.replace(/^\.?\//, "").replace(/\/+$/, "");
    return relPosix === clean || relPosix.startsWith(`${clean}/`);
  });
}

function scanDirectoryForSecrets(rootDir, directory, ignoredDirs, ignoredPaths, findings) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.isSymbolicLink()) continue;

    const entryPath = path.join(directory, entry.name);
    const relPosix = toPosixRelative(rootDir, entryPath);

    if (isIgnoredRelativePath(relPosix, ignoredPaths)) continue;

    if (entry.isDirectory()) {
      if (!ignoredDirs.has(entry.name)) {
        scanDirectoryForSecrets(rootDir, entryPath, ignoredDirs, ignoredPaths, findings);
      }
      continue;
    }

    if (!entry.isFile()) continue;

    const stat = fs.statSync(entryPath);
    if (stat.size > MAX_SCAN_BYTES) continue;

    const buffer = fs.readFileSync(entryPath);
    if (buffer.includes(0)) continue;

    const lines = buffer.toString("utf8").split(/\r?\n/);
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      for (const rule of SECRET_RULES) {
        if (rule.regex.test(line)) {
          findings.push({
            file: relPosix,
            line: i + 1,
            rule: rule.name,
          });
        }
      }
    }
  }
}

function loadConfig(rootDir) {
  const configPath = path.join(rootDir, "kit.config.json");
  if (!fs.existsSync(configPath)) {
    return DEFAULT_CONFIG;
  }
  const raw = fs.readFileSync(configPath, "utf8");
  const parsed = JSON.parse(raw);
  return {
    ...DEFAULT_CONFIG,
    ...parsed,
    validation: {
      ...DEFAULT_CONFIG.validation,
      ...(parsed.validation ?? {}),
      secretScan: {
        ...DEFAULT_CONFIG.validation.secretScan,
        ...(parsed.validation?.secretScan ?? {}),
      },
    },
  };
}

export function runValidateKit(options = {}) {
  const rootDir = path.resolve(options.rootDir ?? defaultRootDir);
  const strict = Boolean(options.strict);
  const noTbd = Boolean(options.noTbd);

  const logs = [];
  const warnings = [];
  const errors = [];

  let config;
  try {
    config = loadConfig(rootDir);
  } catch (error) {
    return {
      exitCode: 1,
      logs,
      warnings,
      errors: [`kit.config.json tidak valid: ${error.message}`],
    };
  }

  const validation = config.validation;
  const requiredFiles = validation.requiredFiles ?? [];
  const headingRules = validation.headingRules ?? {};
  const placeholderScanFiles = validation.placeholderScanFiles ?? [];
  const criticalSet = new Set(validation.criticalPlaceholders ?? []);

  for (const relPath of requiredFiles) {
    const absPath = path.join(rootDir, relPath);
    if (!fs.existsSync(absPath)) {
      errors.push(`${relPath} tidak ditemukan.`);
      continue;
    }
    const content = fs.readFileSync(absPath, "utf8");
    if (content.trim().length === 0) {
      errors.push(`${relPath} kosong.`);
    }
  }

  for (const [relPath, patterns] of Object.entries(headingRules)) {
    const absPath = path.join(rootDir, relPath);
    if (!fs.existsSync(absPath)) {
      if (!requiredFiles.includes(relPath)) {
        errors.push(`${relPath} tidak ditemukan.`);
      }
      continue;
    }

    const content = stripFencedCodeBlocks(fs.readFileSync(absPath, "utf8"));
    for (const pattern of patterns) {
      let regex;
      try {
        regex = new RegExp(pattern, "m");
      } catch (error) {
        errors.push(
          `Pola regex headingRules tidak valid pada ${relPath} (${pattern}): ${error.message}`,
        );
        continue;
      }
      if (!regex.test(content)) {
        errors.push(`${relPath} tidak memuat heading wajib (${pattern}).`);
      }
    }
  }

  const packageJsonPath = path.join(rootDir, "package.json");
  if (fs.existsSync(packageJsonPath)) {
    try {
      JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
    } catch (error) {
      errors.push(`package.json tidak valid: ${error.message}`);
    }
  }

  let totalTemplatePlaceholders = 0;
  let totalTbd = 0;
  const placeholderBreakdown = [];
  const foundCritical = new Set();

  for (const relPath of placeholderScanFiles) {
    const absPath = path.join(rootDir, relPath);
    if (!fs.existsSync(absPath)) continue;

    let clean = fs.readFileSync(absPath, "utf8");
    if (relPath === "kit.config.json") {
      try {
        const cfgObj = JSON.parse(clean);
        clean = JSON.stringify(cfgObj.project ?? {});
      } catch {
        // Invalid JSON is already reported when loading config
        continue;
      }
    } else if (relPath.endsWith(".md")) {
      clean = stripInlineCode(stripFencedCodeBlocks(clean));
    }

    const templateMatches = clean.match(/\{\{[^{}\n]+\}\}/g) ?? [];
    const tbdMatches = clean.match(/\bTBD\b/g) ?? [];

    for (const token of templateMatches) {
      if (criticalSet.has(token)) {
        foundCritical.add(token);
      }
    }

    totalTemplatePlaceholders += templateMatches.length;
    totalTbd += tbdMatches.length;

    if (templateMatches.length > 0 || tbdMatches.length > 0) {
      placeholderBreakdown.push(
        `${relPath} (template: ${templateMatches.length}, TBD: ${tbdMatches.length})`,
      );
    }
  }

  if (validation.secretScan?.enabled !== false) {
    const secretFindings = [];
    const ignoredDirs = new Set(validation.secretScan?.ignoredDirectories ?? []);
    const ignoredPaths = validation.secretScan?.ignoredPaths ?? [];
    scanDirectoryForSecrets(rootDir, rootDir, ignoredDirs, ignoredPaths, secretFindings);

    for (const finding of secretFindings) {
      errors.push(
        `Terdeteksi potensi secret (${finding.rule}) di ${finding.file}:${finding.line}.`,
      );
    }
  }

  if (strict && totalTemplatePlaceholders > 0) {
    const criticalList =
      foundCritical.size > 0
        ? ` Termasuk placeholder kritis: ${[...foundCritical].join(", ")}.`
        : "";
    errors.push(
      `Mode --strict: ditemukan ${totalTemplatePlaceholders} placeholder {{...}} yang belum diisi.${criticalList}`,
    );
  }

  if (noTbd && totalTbd > 0) {
    errors.push(`Mode --no-tbd: masih ditemukan ${totalTbd} penanda TBD.`);
  }

  if (errors.length > 0) {
    return {
      exitCode: 1,
      logs,
      warnings,
      errors: ["Validasi project kit gagal:", ...errors.map((e) => `- ${e}`)],
    };
  }

  logs.push("Dokumen inti project kit lengkap.");
  if (totalTemplatePlaceholders > 0 || totalTbd > 0) {
    warnings.push(
      `Catatan: ditemukan ${totalTemplatePlaceholders} placeholder {{...}} dan ${totalTbd} TBD -> ${placeholderBreakdown.join("; ")}.`,
    );
  }

  return { exitCode: 0, logs, warnings, errors };
}

function parseCliArgs(argv) {
  let strict = false;
  let noTbd = false;
  let rootDir = defaultRootDir;
  let help = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      help = true;
    } else if (arg === "--strict") {
      strict = true;
    } else if (arg === "--no-tbd") {
      noTbd = true;
    } else if (arg === "--root") {
      const next = argv[i + 1];
      if (!next || next.startsWith("-")) {
        return { error: "Flag --root membutuhkan path direktori." };
      }
      rootDir = next;
      i += 1;
    } else {
      return { error: `Argumen tidak dikenal: ${arg}` };
    }
  }

  return { strict, noTbd, rootDir, help };
}

function printHelp() {
  console.log(`Penggunaan: node scripts/validate-kit.mjs [--strict] [--no-tbd] [--root <dir>]

Opsi:
  --strict      Gagal jika masih ada placeholder {{...}} yang belum diisi
  --no-tbd      Gagal jika masih ada penanda TBD
  --root <dir>  Direktori akar proyek (default: root repositori)
  -h, --help    Tampilkan bantuan ini`);
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  const parsedArgs = parseCliArgs(process.argv.slice(2));
  if (parsedArgs.help) {
    printHelp();
    process.exit(0);
  }
  if (parsedArgs.error) {
    console.error(parsedArgs.error);
    process.exit(2);
  }

  const result = runValidateKit({
    strict: parsedArgs.strict,
    noTbd: parsedArgs.noTbd,
    rootDir: parsedArgs.rootDir,
  });

  for (const line of result.logs) console.log(line);
  for (const warn of result.warnings) console.warn(warn);
  for (const err of result.errors) console.error(err);

  process.exit(result.exitCode);
}
