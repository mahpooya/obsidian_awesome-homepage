// import dns from 'node:dns';
// import type { LookupAddress } from "node:dns";
import * as path from 'path';
import { parseObsidianVersions, obsidianBetaAvailable } from 'wdio-obsidian-service';
import { env } from 'process';

const cacheDir = path.resolve('.obsidian-cache');

// E2E tests run against Obsidian latest (stable) and latest-beta when available.
// No pinned versions. Override with OBSIDIAN_VERSIONS for ad-hoc testing, e.g.:
//   OBSIDIAN_VERSIONS=latest/latest   — only stable
//   OBSIDIAN_VERSIONS=latest-beta/latest — only beta (when published)
let defaultVersions = 'earliest/earliest latest/latest';
if (await obsidianBetaAvailable({ cacheDir })) {
	defaultVersions += ' latest-beta/latest';
}
const desktopVersions = await parseObsidianVersions(env.OBSIDIAN_VERSIONS ?? defaultVersions, { cacheDir });
const mobileVersions = await parseObsidianVersions(env.OBSIDIAN_MOBILE_VERSIONS ?? env.OBSIDIAN_VERSIONS ?? defaultVersions, { cacheDir });

if (env.CI) {
	console.log('obsidian-cache-key:', JSON.stringify([desktopVersions, mobileVersions]));
}
// console.log(' ');
// console.log('env', env);
// console.log(' ');
// console.log(' ');
// console.log('env.NODE_OPTIONS:', env.NODE_OPTIONS);
// console.log('Node:', process.version);
// console.log('DNS order:', dns.getDefaultResultOrder());
// dns.lookup('localhost', { all: true }, (err: NodeJS.ErrnoException | null, addresses: LookupAddress[]) => { console.log("dns.lookup:", "addresses:", addresses, "err:", err);console.log(' ');console.log(' '); });

export const config: WebdriverIO.Config = {
	runner: 'local',
	framework: 'mocha',

	// hostname: 'localhost',//if you set any of these, it try to connect to a Remote Driver that you run it yourself, so don't set any of these
	// port: 4444,//if you set any of these, it try to connect to a Remote Driver that you run it yourself, so don't set any of these

	specs: ['./tests/e2e/**/*.e2e.ts'],

	maxInstances: Number(env.WDIO_MAX_INSTANCES || 4),

	capabilities: [
		...desktopVersions.map(([appVersion, installerVersion]) => ({
			browserName: 'obsidian',
			browserVersion: appVersion,
			'wdio:obsidianOptions': {
				appVersion,
				installerVersion,
				plugins: ['./dist'],
				vault: 'qa-test-vault',
			},
		})),
		// ...mobileVersions.map<WebdriverIO.Capabilities>(([appVersion, installerVersion]) => ({
		// 	browserName: 'obsidian',
		// 	browserVersion: appVersion,
		// 	'wdio:obsidianOptions': {
		// 		appVersion,
		// 		installerVersion,
		// 		emulateMobile: true,
		// 		plugins: ['./dist'],
		// 		vault: 'qa-test-vault',
		// 	},
		// 	'goog:chromeOptions': {
		// 		mobileEmulation: {
		// 			// can also set deviceName: "iPad" etc. instead of hard-coding size.
		// 			// If you have issues getting click events etc. to work properly, try
		// 			// setting `touch: false` here.
		// 			deviceMetrics: { width: 390, height: 844 },
		// 		},
		// 	},
		// })),
	],

	services: ['obsidian'],
	reporters: ['obsidian'],

	mochaOpts: {
		ui: 'bdd',
		timeout: 60 * 1000,
	},
	waitforInterval: 250,
	waitforTimeout: 5 * 1000,
	logLevel: 'warn',

	cacheDir,

	injectGlobals: true,
};

