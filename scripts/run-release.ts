
import { execa } from 'execa';

async function main() {
  const tag = process.argv[2];

  if (!tag) {
    throw new Error('Please provide a version tag.\nExample: pnpm beta-release 1.0.0-beta.1');
  }

  const cwd = process.cwd();

  const runGit = (args: string[]) =>
    execa('git', args, {
      cwd,
      stdio: 'inherit',
    });

  // Fetch remote tags and prune stale references.
  await runGit([
    'fetch',
    '--prune',
    'origin',
    '+refs/tags/*:refs/tags/*',
  ]);

  // Create the version tag.
  await runGit(['tag', tag]);

  // Push only the newly created tag.
  await runGit(['push', 'origin', tag]);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
