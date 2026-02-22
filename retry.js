#!/usr/bin/env bun
const [cmd, ...args] = process.argv.slice(2);
const max = parseInt(process.argv.find(a => a.startsWith('--max='))?.split('=')[1] || '3');
const delay = parseInt(process.argv.find(a => a.startsWith('--delay='))?.split('=')[1] || '1000');

for (let i = 1; i <= max; i++) {
  const proc = Bun.spawn([cmd, ...args]);
  const code = await proc.exited;
  if (code === 0) process.exit(0);
  if (i < max) await new Promise(r => setTimeout(r, delay));
}
process.exit(1);
