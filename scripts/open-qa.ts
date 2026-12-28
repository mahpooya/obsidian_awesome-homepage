import { execa } from 'execa';

async function main() {
  const cwd = process.cwd();
  const verbose = process.argv.some(
    (arg) => arg === '--verbose' || arg === '-v',
  );

  const run = (command: string, args: string[]) =>
    execa(command, args, {
      cwd,
      stdio: 'inherit',
    });

  console.log('Building plugin...');
  await run('pnpm', ['run', 'build']);

  console.log('Generating QA vault...');
  await run('pnpm', ['run', 'download-test-plugins']);
  await run('node', ['qa-test-vault/generate.mjs']);

  console.log('Opening Obsidian with QA vault (isolated instance)...');

  const launcherArgs = [
    'exec',
    'obsidian-launcher',
    'launch',
    '--copy',
    '--plugin',
    './dist',
    'qa-test-vault',
  ];

  if (verbose) {
    launcherArgs.push('--', '--verbose');
  }

  await run('pnpm', launcherArgs);

  console.log('Done. Obsidian should open with the QA vault.');
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
