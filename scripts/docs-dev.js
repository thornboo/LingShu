import { spawn } from 'node:child_process';

// pnpm script arg forwarding ("pnpm <script> -- <args>") inserts a literal "--"
// which breaks Docusaurus flags like "--locale". We forward args ourselves.
const pnpm = process.platform === 'win32' ? 'pnpm.cmd' : 'pnpm';
const args = process.argv.slice(2).filter((arg) => arg !== '--');

const child = spawn(pnpm, ['--filter', 'website', 'start', ...args], {
  stdio: 'inherit',
  env: process.env,
});

child.on('close', (code, signal) => {
  if (signal) {
    // Propagate the same signal to this process (so Ctrl+C behaves normally).
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});

child.on('error', (err) => {
  console.error('[docs:dev] failed to start Docusaurus:', err);
  process.exit(1);
});
