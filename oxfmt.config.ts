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
	// 		// aliases
	// 		{
	// 			groupName: 'tilde',
	// 			elementNamePattern: ['~/**'],
	// 		},
	//
	// 		// internal #
	// 		{
	// 			groupName: 'package-types',
	// 			elementNamePattern: ['#types/**'],
	// 		},
	// 		{
	// 			groupName: 'constants',
	// 			elementNamePattern: ['#constants'],
	// 		},
	// 		{
	// 			groupName: 'components-dom',
	// 			elementNamePattern: ['#components-dom/**'],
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
	// 			groupName: 'ui-env',
	// 			elementNamePattern: ['#ui/env'],
	// 		},
	// 		{
	// 			groupName: 'validators-env',
	// 			elementNamePattern: ['#validators/env'],
	// 		},
	// 		{
	// 			groupName: 'utils',
	// 			elementNamePattern: ['#utils/**'],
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
	// 			groupName: 'uikit',
	// 			elementNamePattern: ['#uikit/**'],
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
	// 		'external',
	//
	// 		{ newlinesBetween: true },
	//
	// 		{ newlinesBetween: true },
	//
	// 		'tilde',
	//
	// 		{ newlinesBetween: true },
	//
	// 		'package-types',
	// 		'constants',
	// 		'components-dom',
	// 		'components',
	// 		'db-env',
	// 		'ui-env',
	// 		'validators-env',
	// 		'utils',
	// 		'query',
	// 		'router',
	//
	// 		{ newlinesBetween: true },
	// 		// import b from 'boooooob';//these two are for test import sorting only
	// 		// import p from 'poooooop';//these two are for test import sorting only
	//
	// 		// 'boooooob',
	// 		'uikit',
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
