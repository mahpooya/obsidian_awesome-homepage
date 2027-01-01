#!/usr/bin/env node
/**
 * Prints which Obsidian version(s) will be tested by E2E.
 * Mirrors the resolution logic in wdio.conf.mts.
 * Run: npm run test:e2e:versions
 */
import { parseObsidianVersions, obsidianBetaAvailable } from "wdio-obsidian-service";
import path from "path";
import { env } from "process";

const cacheDir = path.resolve(".obsidian-cache");
let defaultVersions = "earliest/earliest latest/latest";
if (await obsidianBetaAvailable({ cacheDir })) {
  defaultVersions += " latest-beta/latest";
}
const desktopVersions = await parseObsidianVersions(env.OBSIDIAN_VERSIONS ?? defaultVersions, { cacheDir });
// const mobileVersions = await parseObsidianVersions(env.OBSIDIAN_MOBILE_VERSIONS ?? env.OBSIDIAN_VERSIONS ?? defaultVersions, { cacheDir });

console.log(
  "E2E will test Obsidian desktop versions:",
	desktopVersions.map(([appVersion, installerVersion]) => `${appVersion}/${installerVersion}`).join(", ")
);
// console.log(
//   "E2E will test Obsidian mobile versions:",
// 	mobileVersions.map(([appVersion, installerVersion]) => `${appVersion}/${installerVersion}`).join(", ")
// );
