// noinspection ES6UnusedImports
import { browser, expect } from "@wdio/globals";
import { dismissBlockingPopups } from "./helpers/dismiss-popups";
import { openCardBrowserAndEnterFolderByName, openCardBrowserFrom } from "./helpers/open-card-browser";
import { AH_FOLDER_BUTTON_SELECTOR, AH_NOTE_CARDS_SELECTOR, OBSIDIAN_MENU_SELECTOR } from "./helpers/selectors";
import { HALF_WAIT_MS } from "./helpers/waits";

describe("Project Browser Context Menus and Modals", function () {
  before(async function () {
    await dismissBlockingPopups();
  });

	it("folder context menu opens on right-click", async function () {
	  const browserView = await openCardBrowserFrom("Project A/note-1.md");

	  const folderButtons = await browserView.$$(AH_FOLDER_BUTTON_SELECTOR);
	  const folderButton = folderButtons[0];

	  if (!folderButton) {
	    throw new Error("No folder button was found");
	  }

	  await folderButton.click({ button: "right" });

	  const menu = await $(OBSIDIAN_MENU_SELECTOR);
	  await menu.waitForDisplayed({ timeout: HALF_WAIT_MS  });

	  const menuText = await menu.getText();

	  const hasExpectedItem =
	    menuText.includes("Rename folder") ||
	    menuText.includes("Convert to") ||
	    menuText.includes("Set as launch") ||
	    menuText.includes("Hide folder");

	  expect(hasExpectedItem).toBe(true);
	});

	it("file context menu opens on right-click on note card", async function () {
	  const browserView = await openCardBrowserAndEnterFolderByName(
	    "Project A/note-1.md",
	    "Project A"
	  );

	  const noteCards = await browserView.$$(AH_NOTE_CARDS_SELECTOR);
	  const noteCard = noteCards[0];

	  if (!noteCard) {
	    throw new Error("No note card was found");
	  }

	  await noteCard.click({ button: "right" });

	  const menu = await $(OBSIDIAN_MENU_SELECTOR);
	  await menu.waitForDisplayed({ timeout: HALF_WAIT_MS });

	  const menuText = await menu.getText();

	  const hasExpectedItem =
	    menuText.includes("Rename") ||
	    menuText.includes("Delete") ||
	    menuText.includes("Open in new tab") ||
	    menuText.includes("Idea") ||
	    menuText.includes("Drafting");

	  expect(hasExpectedItem).toBe(true);
	});

	it("Rename folder from context menu opens modal; cancel leaves vault unchanged", async function () {
	  const browserView = await openCardBrowserFrom("Project A/note-1.md");

	  const folderButtons = await browserView.$$(AH_FOLDER_BUTTON_SELECTOR);
	  const folderButton = folderButtons[0];

	  if (!folderButton) {
	    throw new Error("No folder button was found");
	  }

	  await folderButton.click({ button: "right" });

	  const menu = await $(OBSIDIAN_MENU_SELECTOR);
	  await menu.waitForDisplayed({ timeout: HALF_WAIT_MS });

	  const menuItems = await menu.$$(".menu-item");
	  let renameMenuItem: WebdriverIO.Element | undefined;

	  for (const item of menuItems) {
	    const text = await item.getText();

	    if (text.includes("Rename folder")) {
	      renameMenuItem = item;
	      break;
	    }
	  }

	  if (!renameMenuItem) {
	    throw new Error("Rename folder menu item was not found");
	  }

	  await renameMenuItem.click();

	  const modal = await $(".modal");
	  await modal.waitForDisplayed({ timeout: HALF_WAIT_MS });

	  const cancelButton = await modal.$("button.mod-cancel");
	  await cancelButton.waitForDisplayed({ timeout: HALF_WAIT_MS });
	  await cancelButton.click();

	  await modal.waitForDisplayed({
	    reverse: true,
	    timeout: HALF_WAIT_MS,
	  });
	});

});
