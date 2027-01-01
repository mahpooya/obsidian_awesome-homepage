import { browser } from '@wdio/globals';
import { obsidianPage } from 'wdio-obsidian-service';
import { AH_BROWSER_SELECTOR, AH_FOLDER_SECTION_SELECTOR, AH_FOLDER_BUTTON_SELECTOR, AH_STATE_SECTION_SELECTOR } from './selectors';
import { DEFAULT_WAIT_MS, HALF_WAIT_MS } from './waits';


// use browser.debug(); for make the obsidian browser of e2e test stop

/**
 * Opens the Project Browser from a given file path and waits for the browser view
 * and folder sections to be present. Use when tests need the card browser at root.
 */
export async function openCardBrowserFrom(filePath: string): Promise<WebdriverIO.Element> {
	const initialBrowserViewCount = (await $$(AH_BROWSER_SELECTOR)).length;

	await obsidianPage.openFile(filePath);
	await browser.executeObsidianCommand('awesome-homepage:open-awesome-homepage');

	await browser.waitUntil(async () => (await $$(AH_BROWSER_SELECTOR)).length > initialBrowserViewCount, {
		timeout: DEFAULT_WAIT_MS,
		timeoutMsg: 'Card Browser view was not rendered',
	});

	const browserViews = await $$(AH_BROWSER_SELECTOR);
	const browserView = browserViews[browserViews.length - 1];

	await browserView?.waitForExist({ timeout: DEFAULT_WAIT_MS });

	await browser.executeObsidian(async ({ app }) => {
		const browserLeaves = app.workspace.getLeavesOfType('card-browser-view');
		const rootPath = app.vault.getRoot().path;
		const targetLeaf = browserLeaves[browserLeaves.length - 1];
		if (!targetLeaf) return;

		await targetLeaf.setViewState({
			type: 'card-browser-view',
			state: { path: rootPath },
			active: true,
		});
	});

	if (!browserView) {
		throw new Error('Card Browser view was not found');
	}

	const folderSection = await browserView.$(AH_FOLDER_SECTION_SELECTOR);
	await folderSection.waitForExist({ timeout: DEFAULT_WAIT_MS });

	return browserView;
}

/**
 * Opens the card browser and navigates into the first folder (by index),
 * then waits for state sections. Use when tests need to be inside a project folder.
 * @param filePath - File to open first (e.g. "Project A/note-1.md")
 * @param folderIndex - Index of folder button to click (default 0)
 */
export async function openCardBrowserAndEnterFolder(filePath: string, folderIndex = 0): Promise<WebdriverIO.Element> {
	const browserView = await openCardBrowserFrom(filePath);

	await browser.pause(400); // Allow transition-on animation (0.3s) to complete


	await browser.waitUntil(async () => (await browserView.$$(AH_FOLDER_BUTTON_SELECTOR)).length > folderIndex, {
		timeout: HALF_WAIT_MS,
		timeoutMsg: `Folder button at index ${folderIndex} was not found (after waiting ${HALF_WAIT_MS}ms).`,
	});

	const folderButtons = await browserView.$$(AH_FOLDER_BUTTON_SELECTOR);
	const folderButton = folderButtons[folderIndex];

	if (!folderButton) {
		throw new Error(`Folder button at index ${folderIndex} was not found.`);
	}

	await folderButton.click();


	const stateSection = await browserView.$(AH_STATE_SECTION_SELECTOR);
	await stateSection.waitForExist({ timeout: DEFAULT_WAIT_MS });

	return browserView;
}

/**
 * Opens the card browser and navigates into the folder whose button text contains the given name,
 * then waits for state sections. Use when tests need a specific project folder (e.g. "Project A").
 */
export async function openCardBrowserAndEnterFolderByName(
  filePath: string,
  folderName: string
): Promise<WebdriverIO.Element> {
  const browserView = await openCardBrowserFrom(filePath);

  let targetButton: WebdriverIO.Element | undefined;

  await browser.waitUntil(
    async () => {
      const folderButtons = await browserView.$$(AH_FOLDER_BUTTON_SELECTOR);

      for (const button of folderButtons) {
        const text = await button.getText();

        if (text.includes(folderName)) {
          targetButton = button;
          return true;
        }
      }

      return false;
    },
    {
      timeout: DEFAULT_WAIT_MS,
      timeoutMsg: `Folder button containing "${folderName}" was not rendered`,
    }
  );

  if (!targetButton) {
    throw new Error(`Folder button containing "${folderName}" was not found.`);
  }

  await targetButton.click();

  const stateSection = await browserView.$(AH_STATE_SECTION_SELECTOR);
  await stateSection.waitForExist({ timeout: DEFAULT_WAIT_MS });

	return browserView;
}

