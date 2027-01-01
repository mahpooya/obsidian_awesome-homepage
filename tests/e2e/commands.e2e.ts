import { browser, expect } from '@wdio/globals';
import { describe, it } from 'mocha';
import { dismissBlockingPopups } from './helpers/dismiss-popups';
import { openCardBrowserFrom, openCardBrowserAndEnterFolderByName } from './helpers/open-card-browser';

import { AH_FOLDER_SECTION_SELECTOR, AH_FOLDER_BUTTON_SELECTOR, AH_NOTE_CARDS_SELECTOR } from "./helpers/selectors";


// const standardNoteFilePath = 'Archive/old-ideas.md';

// noinspection JSUnusedLocalSymbols
async function resetStandardNoteStateToIdea(): Promise<void> {
	await browser.executeObsidian(async ({ app }) => {
		const file = app.vault.getAbstractFileByPath('Archive/old-ideas.md');
		if (!file || !('path' in file)) return;

		await app.fileManager.processFrontMatter(file as any, (frontmatter: Record<string, string | undefined>) => {
			frontmatter.state = 'Idea';
		});
	});
}

describe('Awesome Homepage Commands', function () {
	before(async function () {
		await dismissBlockingPopups();
	});

	it('plugin is loaded', async function () {
		const loaded = await browser.executeObsidian(({ app }) => {
			const appWithPluginManager = app as typeof app & {
				plugins: {
					plugins: Record<string, unknown>;
				};
			};
			return !!appWithPluginManager.plugins.plugins['awesome-homepage'];
		});
		expect(loaded).toBe(true);
	});

	it('command opens card browser view', async function () {
		const browserView = await openCardBrowserFrom('Project A/note-1.md');
		await expect(browserView).toExist();
	});

	it('card browser displays folder sections at root', async function () {
		const browserView = await openCardBrowserFrom('Project A/note-1.md');
		const folderSection = await browserView.$(AH_FOLDER_SECTION_SELECTOR);
		await expect(folderSection).toExist();
		const folderButtons = await browserView.$$(AH_FOLDER_BUTTON_SELECTOR);
		expect(folderButtons.length).toBeGreaterThanOrEqual(2);
	});

	it('card browser shows notes in state sections when navigating into folder', async function () {
		// const browserView = await openCardBrowserAndEnterFolder('Project A/note-1.md', 1);
		const browserView = await openCardBrowserAndEnterFolderByName('Project A/note-1.md', "Project A");
		const noteCards = await browserView.$$(AH_NOTE_CARDS_SELECTOR);
		expect(noteCards.length).toBeGreaterThanOrEqual(1);
	});
});

