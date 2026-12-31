import { insertStateEditor } from 'src/components/state-editor/state-editor';
import { insertFileTypeEditor } from 'src/components/file-type-editor/file-type-editor';
import 'src/shared/settings.scss';
import { PluginSettingTab, Setting } from "obsidian";
import MyPlugin from "src/main";
import { ConfirmationModal } from "src/modals/confirmation-modal/confirmation-modal";
import { folderPathSanitize } from 'src/utils/string-processes';
import { getGlobals } from 'src/logic/stores';
import { StateSettings } from 'src/types/types-map';
import { showWelcomeTips } from "src/notices/onboarding-notices";
import { showRecentChanges } from "src/notices/version-notices";

/////////
/////////

export function registerSettingsTab() {
	const {plugin} = getGlobals();
	plugin.addSettingTab(new MySettingsTab());
}

export class MySettingsTab extends PluginSettingTab {
    plugin: MyPlugin;

    constructor() {
        const {plugin} = getGlobals();
        super(plugin.app, plugin);
        this.plugin = plugin;
    }

	private refreshSettings = (): void => {
		this.display();
	};

	//it is very complicated to migrate to new api
	display = (): void => {
		const {containerEl} = this;

		containerEl.empty();

		containerEl
					.createEl("p")
					.setText(
						"Displays your vault files as a friendly list of cards. Customise card appearances, and filter simply by typing.",
					);

		// insertPrereleaseWarning(containerEl);
		// containerEl.createEl('hr');
		
		containerEl.createEl("hr");
		insertSetupTroubleshootSection(containerEl);
		insertAccessSettings(containerEl, this.refreshSettings);
		containerEl.createEl("hr");
		insertStateSettings(containerEl, this.refreshSettings);
		containerEl.createEl("hr");
		insertPrioritySettings(containerEl, this.refreshSettings);
		containerEl.createEl("hr");
		insertNoteSettings(containerEl, this.refreshSettings);
		containerEl.createEl("hr");
		insertFileTypeSettings(containerEl, this.refreshSettings);
		containerEl.createEl("hr");

		// TODO: Collapsible change log
		// containerEl.createEl('p', {
		// 	text: 'Alpha v0.0.359 changes',
		// 	cls: 'ddc_pb_text-warning',
		// });		
		
		// insertAccessSettings(containerEl, this.plugin, () => this.refreshSettings());
	
		new Setting(containerEl)
			.setClass("ddc_pb_bare-setting")
			.addButton( (button) => {
				button.setButtonText('Reset settings…');
        button.onClick(() => {
            new ConfirmationModal({
                title: 'Please confirm',
                message: 'Revert all Awesome Homepage settings to defaults??',
                confirmLabel: 'Reset settings',
                confirmAction: () => {
                    void (async () => {
                        await this.plugin.resetSettings();
                        this.refreshSettings();
                    })();
                }
            }).open();
        })
			})
		
		containerEl.createEl("hr");
		insertMoreInfoLinks(containerEl);
	}
}

function insertMoreInfoLinks(containerEl: HTMLElement) {
	const wrapperEl = containerEl.createDiv("ddc_pb_section");
	const sectionEl = wrapperEl.createDiv("ddc_pb_controls-section");

	new Setting(sectionEl)
		.setClass("ddc_pb_controls-header")
		.setName("Plugin development")
		.setDesc(
			"For information on this plugin's development, visit the links below.",
		);

	const contentEl = sectionEl.createDiv("ddc_pb_controls-content");
	const tipsGridEl = contentEl.createDiv("ddc_pb_tips-grid");

	const addLinkRow = (
		parent: HTMLElement,
		href: string,
		label: string,
		description: string,
	) => {
		const labelEl = parent.createDiv("ddc_pb_tips-label");
		const link = labelEl.createEl("a", { href, text: label });
		link.setAttribute("target", "_blank");
		link.setAttribute("rel", "noopener");
		parent.createDiv("ddc_pb_tips-desc").setText(description);
	};

	addLinkRow(
		tipsGridEl,
		"https://github.com/mahpooya/obsidian_awesome-homepage/releases",
		"Latest changes",
		"Version history, release notes, and download links for each Awesome Homepage release.",
	);
	addLinkRow(
		tipsGridEl,
		"https://github.com/mahpooya/obsidian_awesome-homepage",
		"Roadmap",
		"Main repository with source code, roadmap, and project information.",
	);
	addLinkRow(
		tipsGridEl,
		"https://github.com/mahpooya/obsidian_awesome-homepage/issues",
		"Request feature / Report bug",
		"Submit feature requests, report bugs, or join the discussion.",
	);
}


function insertSetupTroubleshootSection(containerEl: HTMLElement) {
	const { plugin } = getGlobals();
	const isExpanded = plugin.settings.onboardingSectionExpanded ?? true;

	const wrapperEl = containerEl.createDiv("ddc_pb_section-wrapper");
	if (isExpanded) wrapperEl.classList.add("ddc_pb_expanded");

	const sectionEl = wrapperEl.createDiv("ddc_pb_controls-section");

	const headerSetting = new Setting(sectionEl)
		.setClass("ddc_pb_controls-header")
		.setClass("ddc_pb_controls-header--clickable")
		.setName("Setup & troubleshoot")
		.setDesc("Configuration tips and getting started resources.");

	const arrowEl = headerSetting.settingEl.createSpan("ddc_pb_collapse-arrow");
	arrowEl.setText("›");
	if (isExpanded) arrowEl.classList.add("ddc_pb_expanded");

	headerSetting.settingEl.addEventListener("click", () => {
		const expanded = wrapperEl.classList.toggle("ddc_pb_expanded");
		arrowEl.classList.toggle("ddc_pb_expanded", expanded);
		plugin.settings.onboardingSectionExpanded = expanded;
		void plugin.saveSettings();
	});

	const contentEl = sectionEl.createDiv("ddc_pb_controls-content");

	const tipsSectionEl = contentEl.createDiv("ddc_pb_tips-section");
	const tipsGridEl = tipsSectionEl.createDiv("ddc_pb_tips-grid");
	tipsGridEl.createDiv("ddc_pb_tips-label").setText("Obsidian Sync");
	tipsGridEl
		.createDiv("ddc_pb_tips-desc")
		.setText(
			`If using "Obsidian Sync", turn on "Sync all other types" in the Obsidian sync settings. This ensures that your project folder settings are synced across devices.`,
		);

	new Setting(contentEl)
		.setClass("ddc_pb_bare-setting")
		.setClass("ddc_pb_bare-setting--no-bottom-margin")
		.addButton((btn) => {
			btn.setButtonText("View recent changes");
			btn.onClick(() => showRecentChanges());
		})
		.addButton((btn) => {
			btn.setButtonText("Rewatch welcome tips");
			btn.setCta();
			btn.onClick(() => showWelcomeTips());
		});
}

function insertAccessSettings(containerEl: HTMLElement, refresh: () => void) {
	const {plugin} = getGlobals();

	const sectionEl = containerEl.createDiv('ddc_pb_settings-section');

	new Setting(sectionEl)
		.setClass('ddc_pb_setting')
		.setName('Replace empty tab')
		.setDesc('Create a new, empty tab to access the Awesome Homepage.')
		.addToggle((toggle) => {
			toggle.setValue(plugin.settings.access.replaceNewTab);
			toggle.onChange(async (value) => {
				plugin.settings.access.replaceNewTab = value;
				await plugin.saveSettings();
				refresh();
			});
		});

	new Setting(sectionEl)
		.setClass('ddc_pb_setting')
		.setName('Enable ribbon icon')
		.setDesc('Click an icon in the Obsidian ribbon menu bar to open the Awesome Homepage in a new tab.')
		.addToggle((toggle) => {
			toggle.setValue(plugin.settings.access.enableRibbonIcon);
			toggle.onChange(async (value) => {
				plugin.settings.access.enableRibbonIcon = value;
				await plugin.saveSettings();
				refresh();
			});
		});

	new Setting(sectionEl)
		.setClass('ddc_pb_setting')
		.setName('Enable command')
		.setDesc('Run a command from the Command Palette at any time to open the Awesome Homepage in a new tab.')
		.addToggle((toggle) => {
			toggle.setValue(plugin.settings.access.enableCommand);
			toggle.onChange(async (value) => {
				plugin.settings.access.enableCommand = value;
				await plugin.saveSettings();
				refresh();
			});
		});

	new Setting(sectionEl)
		.setClass('ddc_pb_setting')
		.setName('Launch folder')
		.setDesc('Which folder should new Awesome Homepage tabs open in.')
		.addText((text) => {
			text.setValue(plugin.settings.access.launchFolder);
			text.inputEl.addEventListener( 'blur', (_e) => {
				const safeValue = folderPathSanitize(text.getValue());
				text.setValue(safeValue);
				plugin.settings.access.launchFolder = safeValue;
				void plugin.saveSettings();
			})
		})

	new Setting(sectionEl)
		.setClass('ddc_pb_setting')
		.setName('Use Aliases')
		.setDesc(`Display the first alias of a file as it's name in the Awesome Homepage if available.`)
		.addToggle((toggle) => {
			toggle.setValue(plugin.settings.useAliases);
			toggle.onChange(async (value) => {
				plugin.settings.useAliases = value;
				await plugin.saveSettings();
				refresh();
			});
		})
}

function insertStateSettings(containerEl: HTMLElement, refresh: () => void) {
	const {plugin} = getGlobals();
	const sectionEl = containerEl.createDiv('ddc_pb_controls-section ddc_pb_controls-section--states');
	new Setting(sectionEl)
		.setClass("ddc_pb_controls-header")
		.setName('States')
		.setDesc(`This is the list of categories that Awesome Homepage will help assign notes and group by in the Browser view. Add new states and drag them to reorder or delete.`);

	// sectionEl.createEl('h2', { text: 'States' });
	// sectionEl.createEl('p', { text: `This is the list of categories that Awesome Homepage will help assign notes and group by in the Browser view. Add new states and drag them to reorder or delete.` });
	// sectionEl.createEl('p', { text: `Notes states will appear in reverse order in the Browser view so that more progressed notes are shown higher. Hidden states will not show.` });

	new Setting(sectionEl)
		.setClass('ddc_pb_setting')
		.setName('Loop states')
		.setDesc('When pressing the hotkeys to step states forward or backward, should it cycle back to the first or last state when the end is reached?')
		.addToggle((toggle) => {
			toggle.setValue(plugin.settings.loopStatesWhenCycling);
			toggle.onChange(async (value) => {
				plugin.settings.loopStatesWhenCycling = value;
				await plugin.saveSettings();
				refresh();
			});
		});

	insertStateEditor(sectionEl);

	new Setting(sectionEl)
		.setClass('ddc_pb_setting')
		.setName('Default state')
		.addDropdown((dropdown) => {
			function updateDropdownOptions() {
				const options: Record<string, string> = {};
				Object.values(plugin.settings.states.visible).map((stateSettings: StateSettings) => {
					options[stateSettings.name] = stateSettings.name;
				});
				Object.values(plugin.settings.states.hidden).map((stateSettings: StateSettings) => {
					options[stateSettings.name] = stateSettings.name;
				});
				options['(None)'] = '(None)';
				dropdown.selectEl.empty();
				dropdown.addOptions(options)
			}
			updateDropdownOptions();
			dropdown.selectEl.addEventListener('focus', (_event) => {
				updateDropdownOptions();
			});
			dropdown.selectEl.addEventListener('change', (_event) => {
				plugin.settings.defaultState = dropdown.getValue() == '(None)' ? undefined : dropdown.getValue();
				void plugin.saveSettings();
			});
		})
}

function insertFileTypeSettings(containerEl: HTMLElement, refresh: () => void) {
	const sectionEl = containerEl.createDiv('ddc_pb_settings-section ddc_pb_section-wrapper ddc_pb_controls-section');

	new Setting(sectionEl)
		.setClass("ddc_pb_controls-header")
		.setName('File type visibility')
		.setDesc('Control which file types appear in the awesome homepage. Drag items between visible and hidden to change their visibility.');

	// sectionEl.createEl('h2', { text: 'File type visibility', cls: 'my-heading' });
	// sectionEl.createEl('p', {
	// 	text: 'Control which file types appear in the awesome homepage. Drag items between visible and hidden to change their visibility.',
	// 	cls: 'my-heading'
	// });
	const contentEl = sectionEl.createDiv("ddc_pb_controls-content");
	insertFileTypeEditor(contentEl, refresh);
}

function insertPrioritySettings(containerEl: HTMLElement, refresh: () => void) {
	const {plugin} = getGlobals();
	const sectionEl = containerEl.createDiv('ddc_pb_settings-section ddc_pb_controls-section');
	new Setting(sectionEl)
		.setClass("ddc_pb_controls-header")
		.setName('Priorities')
		.setDesc(`Files can be given high or low priorities from within the browser panel. This can make notes appear with different styling or as grouped by priority.`);
	// sectionEl.createEl('h2', { text: 'Priorities' });
	// sectionEl.createEl('p', { text: `Files can be given high or low priorities from within the browser panel. This can make notes appear with different styling or as grouped by priority.` });

	// Add toggle for treating priorities as links
	new Setting(sectionEl)
		.setClass('ddc_pb_setting')
		.setName('Treat priorities as links')
		.setDesc('This will input priorities as internal Obsidian links so that they can be opened and will appear in the graph view as nodes.')
		.addToggle((toggle) => {
			// Check if any priority has link enabled to set the initial state
			const hasLinkEnabled = plugin.settings.priorities.some(priority => priority.link);
			toggle.setValue(hasLinkEnabled);
			toggle.onChange(async (value) => {
				// Update all priorities to have the same link setting
				plugin.settings.priorities.forEach(priority => {
					priority.link = value;
				});
				await plugin.saveSettings();
				refresh();
			});
		});
}

function insertNoteSettings(containerEl: HTMLElement, refresh: () => void) {
	const {plugin} = getGlobals();
	const sectionEl = containerEl.createDiv('ddc_pb_settings-section ddc_pb_controls-section');
	new Setting(sectionEl)
		.setClass("ddc_pb_controls-header")
		.setName('Notes')
		.setDesc('This section defines how Awesome Homepage features are integrated on screen when your markdown notes display.');
	// sectionEl.createEl('h2', { text: 'Notes' });
	// sectionEl.createEl('p', { text: 'This section defines how Awesome Homepage features are integrated on screen when your markdown notes display.' });
	new Setting(sectionEl)
		.setClass('ddc_pb_setting')
		.setName('Show state menu in notes')
		.setDesc('This can be toggled any time through a command (Default shortcut: Cmd+Shift+S).')
		.addToggle((toggle) => {
			toggle.setValue(plugin.settings.showStateMenu);
			toggle.onChange(async (value) => {
				plugin.settings.showStateMenu = value;
				await plugin.saveSettings();
				refresh();
			});
		});

	new Setting(sectionEl)
		.setClass('ddc_pb_setting')
		.setName('Show file extension for non-markdown files')
		.setDesc('Display the full filename (including extension) on card titles for non-markdown files (e.g. PDF, images). When off, only the basename without extension is shown.')
		.addToggle((toggle) => {
			toggle.setValue(plugin.settings.showFileExtForNonMdFiles);
			toggle.onChange(async (value) => {
				plugin.settings.showFileExtForNonMdFiles = value;
				await plugin.saveSettings();
				refresh();
			});
		});
}

// function insertDrawingSettings(containerEl: HTMLElement) {
// 	const sectionEl = containerEl.createDiv('ddc_pb_settings-section ddc_pb_controls-section');
// 	sectionEl.createEl('h2', { text: 'Drawing' });
// 	sectionEl.createEl('p', { text: `While editing a Markdown file, run the action 'Insert new hand drawn section' to embed a drawing canvas.` });
// }
//
// function insertWritingSettings(containerEl: HTMLElement) {
// 	const sectionEl = containerEl.createDiv('ddc_pb_settings-section ddc_pb_controls-section');
// 	sectionEl.createEl('h2', { text: 'Writing' });
// 	sectionEl.createEl('p', { text: `While editing a Markdown file, run the action 'Insert new handwriting section' to embed a section for writing with a stylus.` });
// 	insertWritingLimitations(sectionEl);
// }
//
// function insertWritingLimitations(containerEl: HTMLElement) {
// 	const sectionEl = containerEl.createDiv('ddc_pb_settings-section ddc_pb_current-limitations-section');
// 	const accordion = sectionEl.createEl('details');
// 	accordion.createEl('summary', { text: `Notable writing limitations (Expand for details)` });
// 	accordion.createEl('p', { text: `Only the last 300 strokes will be visible while writing (Others will dissapear). This is because the plugin currently experiences lag while displaying long amounts of writing that degrades pen fluidity.` });
// 	accordion.createEl('p', { text: `All your writing is still saved, however, and will appear in full whenever the embed is locked.` });
// }
//
// function insertPrereleaseWarning(containerEl: HTMLElement) {
// 	const sectionEl = containerEl.createDiv('ddc_pb_settings-section ddc_pb_prerelease-warning-section');
// 	const accordion = sectionEl.createEl('details', {cls: 'ddc_pb_settings-section-warning'});
// 	accordion.createEl('summary', { text: `This plugin is in an Alpha state (Expand for details)` });
// 	accordion.createEl('p', { text: `What does Alpha mean? Development of products like this plugin often involve moving through multiple different stages (e.g. Alpha, Beta, then Standard Release).` });
// 	accordion.createEl('p', { text: `Alpha, the current stage, means that this plugin is in early development and may undergo large changes that break or change previous functionality.` });
// 	accordion.createEl('p', { text: `While in Alpha, please exercise caution while using the plugin, however, note that I (The developer of this plugin) am proceeding with caution to help ensure any files created in this version will be compatible or converted to work with future versions (My own vaults depend on it as well).` });
// }
//
// function insertGenericWarning(containerEl: HTMLElement, text: string) {
// 	const sectionEl = containerEl.createDiv('ddc_pb_settings-section ddc_pb_generic-warning-section');
// 	const warningEl = sectionEl.createDiv('ddc_pb_settings-section-warning');
// 	warningEl.createEl('p', {text});
// }
