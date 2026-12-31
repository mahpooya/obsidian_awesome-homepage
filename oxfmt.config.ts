import { defineConfig } from "oxfmt";

import type { OxfmtConfig } from 'oxfmt';

export const baseConfig: OxfmtConfig = {
	// ===== experimental, from prettier, not yet support =====
	// experimentalTernaries: true, // Better formatting for ternary operators
	// experimentalOperatorPosition: 'end', // Place operators at start of line (for ternaries)

	// ===== General Styling =====
	semi: true, // Use semicolons at the end of lines
	singleQuote: true, // Use ' instead of "
	jsxSingleQuote: false, // Use " in JSX (for compatibility with prettier-plugin-tailwindcss)
	trailingComma: 'all', // Trailing commas in arrays and objects (cleaner for git diff)
	printWidth: 140, // Maximum line length (100 for better readability)
	endOfLine: 'crlf', //End of Line character
	useTabs: true, // Use tabs instead of spaces
	tabWidth: 2, // Number of spaces per tab //uncomment if you want space tabs

	// ===== JSX and React Management =====
	bracketSpacing: true, // Spaces between {} in JSX: { x } instead of {x}
	bracketSameLine: false, // Self-closing tag on new line for components
	arrowParens: 'always', // Always use parentheses for arrow function arguments: (x) => x

	overrides: [
		{
			files: ['*.md', '*.mdx', '*.mdx?'],
			options: {
				tabWidth: 4,
				useTabs: false,
				proseWrap: 'always',
				endOfLine: 'lf',
			},
		},
	],

	// sortImports: {
	// 	newlinesBetween: false,
	// 	sideEffects: true, //maybe not working
	// 	sortSideEffects: true,
	// 	// internalPattern: ['@moon/', '#/', '~/'],
	// 	// internalPattern: [],
	// 	internalPattern: ['no-need-for-internal-pattern-we-do-it-in-custom-groups/'],
	//
	// 	customGroups: [
	// 		// node
	// 		{
	// 			groupName: 'node-types',
	// 			elementNamePattern: ['node:*'],
	// 		},
	//
	// 		// react
	// 		{
	// 			groupName: 'react',
	// 			elementNamePattern: ['react', 'react/**', 'react-native/**'],
	// 		},
	//
	// 		// next
	// 		{
	// 			groupName: 'next',
	// 			elementNamePattern: ['next', 'next/**'],
	// 		},
	//
	// 		// expo
	// 		{
	// 			groupName: 'expo',
	// 			elementNamePattern: ['expo', 'expo/**'],
	// 		},
	//
	// 		// moon packages
	// 		{
	// 			groupName: 'moon-api',
	// 			elementNamePattern: ['@moon/api/**'],
	// 		},
	// 		{
	// 			groupName: 'moon-auth',
	// 			elementNamePattern: ['@moon/auth/**'],
	// 		},
	// 		{
	// 			groupName: 'moon-db',
	// 			elementNamePattern: ['@moon/db/**'],
	// 		},
	// 		{
	// 			groupName: 'moon-i18n',
	// 			elementNamePattern: ['@moon/i18n/**'],
	// 		},
	// 		{
	// 			groupName: 'moon-mock',
	// 			elementNamePattern: ['@moon/mock/**'],
	// 		},
	// 		{
	// 			groupName: 'moon-ui',
	// 			elementNamePattern: ['@moon/ui/**'],
	// 		},
	// 		{
	// 			groupName: 'moon-validators',
	// 			elementNamePattern: ['@moon/validators/**'],
	// 		},
	// 		{
	// 			groupName: 'moon-tsconfig',
	// 			elementNamePattern: ['@moon/tsconfig/**'],
	// 		},
	// 		{
	// 			groupName: 'moon-oxlint',
	// 			elementNamePattern: ['@moon/oxlint-config/**'],
	// 		},
	// 		{
	// 			groupName: 'moon-eslint',
	// 			elementNamePattern: ['@moon/eslint-config/**'],
	// 		},
	// 		{
	// 			groupName: 'moon-oxfmt',
	// 			elementNamePattern: ['@moon/oxfmt-config/**'],
	// 		},
	// 		{
	// 			groupName: 'moon-prettier',
	// 			elementNamePattern: ['@moon/prettier-config/**'],
	// 		},
	// 		{
	// 			groupName: 'moon-tailwind',
	// 			elementNamePattern: ['@moon/tailwind-config/**'],
	// 		},
	// 		{
	// 			groupName: 'moon-github',
	// 			elementNamePattern: ['@moon/github/**'],
	// 		},
	// 		{
	// 			groupName: 'moon',
	// 			elementNamePattern: ['@moon/**'],
	// 		},
	//
	// 		// aliases
	// 		{
	// 			groupName: 'tilde',
	// 			elementNamePattern: ['~/**'],
	// 		},
	//
	// 		// internal #
	// 		{
	// 			groupName: 'core-types',
	// 			elementNamePattern: ['#core-types/**'],
	// 		},
	// 		{
	// 			groupName: 'package-types',
	// 			elementNamePattern: ['#types/**'],
	// 		},
	// 		{
	// 			groupName: 'core-env',
	// 			elementNamePattern: ['#core/env'],
	// 		},
	// 		{
	// 			groupName: 'core',
	// 			elementNamePattern: ['#core/**'],
	// 		},
	// 		{
	// 			groupName: 'corex',
	// 			elementNamePattern: ['#corex/**'],
	// 		},
	// 		{
	// 			groupName: 'constants',
	// 			elementNamePattern: ['#constants/**'],
	// 		},
	// 		{
	// 			groupName: 'components-ui',
	// 			elementNamePattern: ['#components/ui/**'],
	// 		},
	// 		{
	// 			groupName: 'components',
	// 			elementNamePattern: ['#components/**'],
	// 		},
	// 		{
	// 			groupName: 'db-env',
	// 			elementNamePattern: ['#db/env'],
	// 		},
	// 		{
	// 			groupName: 'auth-env',
	// 			elementNamePattern: ['#auth/env'],
	// 		},
	// 		{
	// 			groupName: 'ui-env',
	// 			elementNamePattern: ['#ui/env'],
	// 		},
	// 		{
	// 			groupName: 'validators-env',
	// 			elementNamePattern: ['#validators/env'],
	// 		},
	// 		{
	// 			groupName: 'hooks',
	// 			elementNamePattern: ['#hooks/**'],
	// 		},
	// 		{
	// 			groupName: 'hooksx',
	// 			elementNamePattern: ['#hooksx/**'],
	// 		},
	// 		{
	// 			groupName: 'lib-utils',
	// 			elementNamePattern: ['#lib/utils/**'],
	// 		},
	// 		{
	// 			groupName: 'lib',
	// 			elementNamePattern: ['#lib/**'],
	// 		},
	// 		{
	// 			groupName: 'auth',
	// 			elementNamePattern: ['#auth/**'],
	// 		},
	// 		{
	// 			groupName: 'trpc',
	// 			elementNamePattern: ['#trpc/**'],
	// 		},
	// 		{
	// 			groupName: 'query',
	// 			elementNamePattern: ['#query/**'],
	// 		},
	// 		{
	// 			groupName: 'router',
	// 			elementNamePattern: ['#router/**'],
	// 		},
	//
	// 		// layouts
	// 		{
	// 			groupName: 'layouts',
	// 			elementNamePattern: ['#layouts/**'],
	// 		},
	// 		{
	// 			groupName: 'templates',
	// 			elementNamePattern: ['#templates/**'],
	// 		},
	// 		{
	// 			groupName: 'pages',
	// 			elementNamePattern: ['#pages/**'],
	// 		},
	// 		{
	// 			groupName: 'uikit',
	// 			elementNamePattern: ['#uikit/**'],
	// 		},
	// 		{
	// 			groupName: 'spacekit',
	// 			elementNamePattern: ['#spacekit/**'],
	// 		},
	// 		{
	// 			groupName: 'styles',
	// 			elementNamePattern: ['#styles/**'],
	// 		},
	// 		{
	// 			groupName: 'internal-hash',
	// 			elementNamePattern: ['#/**'],
	// 		},
	//
	// 		// lucide
	// 		{
	// 			groupName: 'lucide',
	// 			elementNamePattern: ['lucide-react'],
	// 		},
	//
	// 		// {
	// 		// 	groupName: 'boooooob',
	// 		// 	elementNamePattern: ['boooooob'],
	// 		// },
	// 		// {
	// 		// 	groupName: 'poooooop',
	// 		// 	elementNamePattern: ['poooooop'],
	// 		// },
	// 	],
	//
	// 	groups: [
	// 		'type-import',
	//
	// 		'node-types',
	// 		'builtin',
	//
	// 		{ newlinesBetween: true },
	//
	// 		'react',
	// 		'next',
	// 		'expo',
	// 		'external',
	//
	// 		{ newlinesBetween: true },
	//
	// 		'moon-api',
	// 		'moon-auth',
	// 		'moon-db',
	// 		'moon-i18n',
	// 		'moon-ui',
	// 		'moon-validators',
	// 		'moon-mock',
	// 		'moon-tsconfig',
	// 		'moon-oxlint',
	// 		'moon-eslint',
	// 		'moon-oxfmt',
	// 		'moon-prettier',
	// 		'moon-tailwind',
	// 		'moon-github',
	// 		'moon',
	//
	// 		{ newlinesBetween: true },
	//
	// 		'tilde',
	//
	// 		{ newlinesBetween: true },
	//
	// 		'core-types',
	// 		'package-types',
	// 		'core-env',
	// 		'core',
	// 		'corex',
	// 		'constants',
	// 		'components-ui',
	// 		'components',
	// 		'db-env',
	// 		'auth-env',
	// 		'ui-env',
	// 		'validators-env',
	// 		'hooks',
	// 		'hooksx',
	// 		'lib-utils',
	// 		'lib',
	// 		'auth',
	// 		'trpc',
	// 		'query',
	// 		'router',
	//
	// 		{ newlinesBetween: true },
	// 		// import b from 'boooooob';//these two are for test import sorting only
	// 		// import p from 'poooooop';//these two are for test import sorting only
	//
	// 		// 'boooooob',
	// 		'layouts',
	// 		'templates',
	// 		'pages',
	// 		'uikit',
	// 		'spacekit',
	// 		'styles',
	// 		'internal-hash',
	// 		// { newlinesBetween: true },
	// 		// "internal",
	// 		// 'poooooop',
	//
	// 		{ newlinesBetween: true },
	//
	// 		['parent', 'sibling', 'index'],
	//
	// 		{ newlinesBetween: true },
	//
	// 		'lucide',
	//
	// 		'style',
	// 		'unknown',
	// 	],
	// },

	// sortTailwindcss: {
	// 	functions: ['clsx', 'cn', 'cva'],
	// 	preserveWhitespace: false,
	// },
};


// noinspection JSUnusedGlobalSymbols
export default defineConfig({
    ...baseConfig,
    ignorePatterns: [
        "**/node_modules/**",
        "**/dist/**",
        "**/build/**",
        "**/.next/**",
        "**/out/**",
        "**/.turbo/**",
        "**/coverage/**",
        "**/.cache/**",
        "**/pnpm-lock.yaml",
        "**/package-lock.json",
        "**/yarn.lock",
        "**/*.log",
        "**/.env",
        "**/.env.*",
        "**/.DS_Store",
        "**/*.min.js",
        "**/*.min.css",
        "**/*.bundle.js",
        "**/*.hbs",
    ],
});
