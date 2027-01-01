import { globalIgnores, defineConfig } from 'eslint/config';
import obsidianmd from 'eslint-plugin-obsidianmd';
import globals from 'globals';
// import tseslint from 'typescript-eslint';

export default defineConfig([
	globalIgnores([
		'node_modules/**',
		'dist/**',
		'build/**',
		'babel.config.js',
		'esbuild.config.mjs',
		'eslint.config.mjs',
		'scripts/**',
		'qa-test-vault/**',
		'tests/e2e/**',
		'tests/__mocks__/**',
		'wdio.conf.mts',
		// "manifest-beta.json",

		//from https://github.com/jesse-r-s-hines/wdio-obsidian-service-sample-plugin/blob/main/eslint.config.mts
		// 'version-bump.mjs',
		// 'versions.json',
		// 'main.js',
		'package.json',
		// 'package-lock.json',
		'pnpm-lock.yaml',
	]),
	{
		languageOptions: {
			globals: {
				...globals.browser,
			},
			parserOptions: {
				projectService: {
					allowDefaultProject: ['eslint.config.mts', 'manifest.json', 'wdio.conf.mts'],//, 'wdio.mobile.conf.mts'
				},
				tsconfigRootDir: import.meta.dirname,
				extraFileExtensions: ['.json'],
			},
		},
	},
	...obsidianmd.configs.recommended,
	{
		files: ['**/*.ts', '**/*.tsx'],
		// languageOptions: {
		// 	parserOptions: { project: './tsconfig.json' },
		// },
		rules: {
			'@typescript-eslint/no-empty-function': 'off',
		},
	},
	{
		files: ['**/settings-tab.ts'],
		rules: {
			'obsidianmd/settings-tab/prefer-setting-definitions': 'off', //Keeping the existing custom React-based settings UI.
			'obsidianmd/settings-tab/prefer-update-over-display': 'off',
			'@typescript-eslint/no-deprecated': 'off',
		},
	},
]);

