#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const ROOT_DIR = path.resolve(__dirname, '..');
const CHECK_DIRS = ['src', 'public/js', 'test', 'scripts'];
const FORBIDDEN_TRACKED_PATTERNS = [
  /\.db$/i,
  /\.db-wal$/i,
  /\.db-shm$/i,
  /\.db\.enc$/i,
  /\.key$/i,
  /^\.env(\..+)?$/i
];

function collectJsFiles(dirPath, acc = []) {
  if (!fs.existsSync(dirPath)) return acc;
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      collectJsFiles(fullPath, acc);
    } else if (entry.isFile() && entry.name.endsWith('.js')) {
      acc.push(fullPath);
    }
  }
  return acc;
}

function runLint() {
  console.log('🔍 Running Money Tracker IL syntax & security hygiene checks...');

  // 1. Validate package.json & package-lock.json JSON syntax
  for (const jsonFile of ['package.json', 'package-lock.json']) {
    const full = path.join(ROOT_DIR, jsonFile);
    if (fs.existsSync(full)) {
      JSON.parse(fs.readFileSync(full, 'utf8'));
    }
  }
  console.log('   ✅ package.json & package-lock.json are valid JSON.');

  // 2. Syntax-check all JavaScript files via `node --check`
  const jsFiles = [];
  for (const relDir of CHECK_DIRS) {
    collectJsFiles(path.join(ROOT_DIR, relDir), jsFiles);
  }

  for (const file of jsFiles) {
    execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
  }
  console.log(`   ✅ Syntax verified across ${jsFiles.length} JavaScript files.`);

  // 3. Ensure no sensitive database, key, or env files are tracked in git
  try {
    const trackedOut = execFileSync('git', ['ls-files'], {
      cwd: ROOT_DIR,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore']
    });
    const trackedFiles = trackedOut.split('\n').map(s => s.trim()).filter(Boolean);
    const leaked = trackedFiles.filter(file => {
      const base = path.basename(file);
      if (base === '.env.example') return false;
      if (file.startsWith('data/') && file !== 'data/.gitkeep') return true;
      return FORBIDDEN_TRACKED_PATTERNS.some(rx => rx.test(base));
    });

    if (leaked.length > 0) {
      throw new Error(`Sensitive files tracked in git: ${leaked.join(', ')}`);
    }
    console.log('   ✅ Repository privacy check passed (no databases, keys, or personal data tracked).');
  } catch (err) {
    if (err.message && err.message.startsWith('Sensitive files tracked')) {
      throw err;
    }
    console.log('   ℹ️ Git index check skipped (git metadata unavailable).');
  }
}

try {
  runLint();
} catch (err) {
  console.error('❌ Lint check failed:', err.message || err);
  process.exit(1);
}
