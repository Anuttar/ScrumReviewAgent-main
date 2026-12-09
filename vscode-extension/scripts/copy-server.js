// Bundles the built mcp-server (and the Sprint Review Analyst agent definition)
// into this extension so the packaged .vsix is self-contained.
// Run via `npm run copy-server` (also runs automatically before packaging).
const fs = require('fs');
const path = require('path');

const repoRoot = path.join(__dirname, '..', '..');
const mcpServerRoot = path.join(repoRoot, 'mcp-server');
const destServerRoot = path.join(__dirname, '..', 'server', 'mcp-server');

if (!fs.existsSync(path.join(mcpServerRoot, 'dist', 'index.js'))) {
  console.error(
    `[copy-server] ${path.join(mcpServerRoot, 'dist', 'index.js')} not found. Run "npm run bundle" in mcp-server/ first.`
  );
  process.exit(1);
}

fs.rmSync(destServerRoot, { recursive: true, force: true });
fs.mkdirSync(destServerRoot, { recursive: true });

// 1. Copy bundled dist (single JS file + sourcemap)
const destDist = path.join(destServerRoot, 'dist');
fs.mkdirSync(destDist, { recursive: true });
for (const f of ['index.js', 'index.js.map']) {
  const src = path.join(mcpServerRoot, 'dist', f);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(destDist, f));
  }
}
console.log('[copy-server] Copied bundled dist/index.js');

// 2. Copy scripts (Outlook draft PS1)
const srcScripts = path.join(mcpServerRoot, 'scripts');
const destScripts = path.join(destServerRoot, 'scripts');
if (fs.existsSync(srcScripts)) {
  fs.cpSync(srcScripts, destScripts, { recursive: true });
  console.log('[copy-server] Copied scripts/');
}

// 3. Copy package.json (needed for ESM "type": "module")
fs.copyFileSync(
  path.join(mcpServerRoot, 'package.json'),
  path.join(destServerRoot, 'package.json')
);
console.log('[copy-server] Copied package.json');

// 4. Copy native modules and their runtime dependencies from node_modules
const sharpDeps = ['sharp', '@img', 'detect-libc', 'semver', '@napi-rs'];
const srcNM = path.join(mcpServerRoot, 'node_modules');
const destNM = path.join(destServerRoot, 'node_modules');
fs.mkdirSync(destNM, { recursive: true });

for (const dep of sharpDeps) {
  const src = path.join(srcNM, dep);
  if (fs.existsSync(src)) {
    const dest = path.join(destNM, dep);
    fs.cpSync(src, dest, { recursive: true });
    console.log(`[copy-server] Copied node_modules/${dep}`);
  }
}

// Bundle the custom agent definition so it can be installed into a user's workspace.
const agentSrc = path.join(repoRoot, '.github', 'agents', 'sprint-review.agent.md');
const resourcesDir = path.join(__dirname, '..', 'resources');
fs.mkdirSync(resourcesDir, { recursive: true });
if (fs.existsSync(agentSrc)) {
  fs.copyFileSync(agentSrc, path.join(resourcesDir, 'sprint-review.agent.md'));
  console.log('[copy-server] Copied sprint-review.agent.md');
} else {
  console.warn(`[copy-server] Agent definition not found at ${agentSrc}`);
}
