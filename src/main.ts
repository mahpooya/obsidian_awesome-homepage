import { Notice, Plugin } from 'obsidian';
import { loadCardBrowserOnNewTab, registerCardBrowserView } from './views/card-browser-view/card-browser-view';
import { registerMarkdownViewMods } from './views/markdown-view-mods/markdown-view-mods';
import { registerSettingsTab } from './tabs/settings-tab/settings-tab';
import { registerOpenAwesomeHomepageCommand, registerOpenAwesomeHomepageRibbonIcon } from './commands/open-awesome-homepage';
import { migrateOutdatedSettings } from './types/plugin-settings-migrations';
import { showOnboardingNotices_maybe } from './notices/onboarding-notices';
import { DEFAULT_SETTINGS, PluginSettings } from './types/types-map';
import { initStateMenuSettings, setGlobals, initializeSettingsAtoms } from './logic/stores';
import { showVersionNotice } from './notices/version-notices';
import { registerToggleStateMenuCommand } from './commands/toggle-state-menu';
import { registerCycleStateCommands } from './commands/cycle-state';

/////////
/////////

export default class AwesomeHomepagePlugin extends Plugin {
	settings: PluginSettings;
	refreshFileDependantsTimeout: number;//was deprecated NodeJS.Timer or NodeJS.Timeout
	fileDependants: {
		[key: string]: () => void;
	} = {};

	async onload() {
		await this.loadSettings();
		
		// this.app.emulateMobile(false);

		setGlobals({
			plugin: this,
		})

		// Initialize settings atoms from current plugin settings
		initializeSettingsAtoms();
		
		initStateMenuSettings();
		registerCardBrowserView()
		registerMarkdownViewMods()
		void registerToggleStateMenuCommand();
		void registerCycleStateCommands();

		if(this.settings.access.replaceNewTab)		loadCardBrowserOnNewTab();
		if(this.settings.access.enableRibbonIcon)	void registerOpenAwesomeHomepageRibbonIcon();
		if(this.settings.access.enableCommand)		void registerOpenAwesomeHomepageCommand();

		registerSettingsTab();
		
		// If the plugin hooks up any global DOM events (on parts of the app that doesn't belong to this plugin)
		// Using this function will automatically remove the event listener when this plugin is disabled.
		// this.registerDomEvent(document, 'click', (evt: MouseEvent) => {
		// 	console.log('click', evt);
		// });

		showNotices();

		this.app.vault.on('create', () => { void this.refreshFileDependants(); })
		this.app.vault.on('delete', () => { void this.refreshFileDependants(); })
		this.app.vault.on('rename', () => { void this.refreshFileDependants(); })
	}
	

	onunload() {
		// Make sure to stop anything here
		this.app.vault.off('create', () => { void this.refreshFileDependants(); })
		this.app.vault.off('delete', () => { void this.refreshFileDependants(); })
		this.app.vault.off('rename', () => { void this.refreshFileDependants(); })
	}

	async loadSettings() {
		const loadedSettings: unknown = await this.loadData();
		this.settings = loadedSettings as PluginSettings;

		if(Object.isEmpty(this.settings)) {
			this.settings = Object.assign({}, DEFAULT_SETTINGS, this.settings);
		} else {
			this.settings = migrateOutdatedSettings(this.settings);
			void this.saveSettings();
		}	
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}

	async resetSettings() {
		this.settings = structuredClone(DEFAULT_SETTINGS);
		void this.saveSettings();
		new Notice('Awesome Homepage plugin settings reset');
	}

	/**
	 * Allows registering a handler function that should be called whenever files change across Obsidian.
	 * ie. Use it to refresh a view whenever files are deleted, created, or changed outside of that view.
	 * @param id 
	 * @param handler 
	 */
	addGlobalFileDependant(id: string, handler: () => void) {
		this.fileDependants[id] = handler;
	}

	removeFileDependant(id: string) {
		delete this.fileDependants[id];
	}

	async refreshFileDependants() {
		// Debounce slightly just so that batch file edits occur once
		
		window.clearTimeout(this.refreshFileDependantsTimeout);
		this.refreshFileDependantsTimeout = window.setTimeout(() => {
			Object.entries(this.fileDependants).forEach( ([key, handler]) => {
				try {
					handler();
				} catch(_e) {
					// TODO: This is never called because the functions seem to still fire without error even when a view no longer exists
					this.removeFileDependant(key);
				}
			})
		}, 100)
	}

}



export function showNotices() {
    const newInstall = showOnboardingNotices_maybe();
	if(!newInstall) {
		showVersionNotice();
	}
}
