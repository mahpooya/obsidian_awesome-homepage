import { mkdir, writeFile, access } from 'node:fs/promises';
import { resolve } from 'node:path';

const pluginsDir = resolve(
  process.cwd(),
  'qa-test-vault/.obsidian/plugins',
);

const force = process.env.FORCE === '1';

const plugins: { repo: string; id: string }[] = [
  // Add community plugins here.
  // { repo: 'owner/repo', id: 'plugin-id' },
];

async function downloadFile(url: string, destination: string) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Download failed: ${url} (${response.status} ${response.statusText})`,
    );
  }

  await writeFile(destination, Buffer.from(await response.arrayBuffer()));
}

async function downloadPlugin(repo: string, id: string) {
  const destination = resolve(pluginsDir, id);
  const mainFile = resolve(destination, 'main.js');

  if (!force) {
    try {
      await access(mainFile);
      console.log(
        `Skipping ${id} (already present; run with FORCE=1 to re-download)`,
      );
      return;
    } catch {
      // Continue when the plugin is not already installed.
    }
  }

  console.log(`Downloading ${id} from ${repo}...`);

  await mkdir(destination, { recursive: true });

  const baseUrl = `https://github.com/${repo}/releases/latest/download`;

  await downloadFile(`${baseUrl}/main.js`, mainFile);
  await downloadFile(
    `${baseUrl}/manifest.json`,
    resolve(destination, 'manifest.json'),
  );

  try {
    await downloadFile(
      `${baseUrl}/styles.css`,
      resolve(destination, 'styles.css'),
    );
  } catch {
    // styles.css is optional.
  }

  console.log(`  -> ${destination}`);
}

async function main() {
  for (const plugin of plugins) {
    await downloadPlugin(plugin.repo, plugin.id);
  }

  console.log(`Done. Plugins at ${pluginsDir}`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
