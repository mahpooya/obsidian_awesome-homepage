
import { execa } from 'execa';

const TAG = 'internal-test';

async function main() {
  const cwd = process.cwd();

  const runGit = (args: string[]) =>
    execa('git', args, {
      cwd,
      stdio: 'inherit',
    });

  // Prune stale remote-tracking tags.
  await runGit([
    'fetch',
    '--prune',
    'origin',
    '+refs/tags/*:refs/tags/*',
  ]);

  // Delete the local tag if it exists.
  const { stdout: localTags } = await execa(
    'git',
    ['tag', '--list', TAG],
    { cwd },
  );

  if (localTags.trim()) {
    await runGit(['tag', '-d', TAG]);
  }

  // Delete the remote tag if it exists.
  const { stdout: remoteTags } = await execa(
    'git',
    ['ls-remote', '--tags', 'origin', `refs/tags/${TAG}`],
    { cwd },
  );

  if (remoteTags.trim()) {
    await runGit(['push', 'origin', '--delete', TAG]);
  }

  // Create and push the new tag.
  await runGit(['tag', TAG]);
  await runGit(['push', 'origin', TAG]);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
