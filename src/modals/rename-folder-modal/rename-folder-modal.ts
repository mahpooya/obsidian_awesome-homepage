// import { Keyboard } from "lucide-react";
import { Modal, Setting, TFolder } from "obsidian";
import { getGlobals } from "src/logic/stores";
import { renameTFolder } from "src/utils/file-manipulation";//createFolder, createProject, renameTFile,
import { sanitizeFileFolderName } from "src/utils/string-processes";//folderPathSanitize,

/////////
/////////

interface RenameFolderModalProps {
    folder: TFolder,
}

export class RenameFolderModal extends Modal {
    folder: TFolder;
    name: string;
    resolveModal: (file: TFolder) => void;
	rejectModal: (reason: string) => void;

	constructor(props: RenameFolderModalProps) {
		const {plugin} = getGlobals();
		super(plugin.app);
		this.folder = props.folder;
		this.name = props.folder.name;
	}

    /**
	 * Opens the modal and returns the folder that was renamed.
	 */
	public showModal(): Promise<TFolder> {
		return new Promise((resolve, reject) => {
			this.open();
			this.resolveModal = resolve;
			this.rejectModal = reject;
		})
	}

	public onOpen() {
		const {titleEl, contentEl} = this;

		titleEl.setText('Rename folder');
		
        // const _inputSetting =
        new Setting(contentEl)
            .setClass('awesome-homepage_setting')
            .setName('Folder name')
            .addText((text) => {
                text.setValue(this.name);
                text.inputEl.addEventListener('blur', (_e) => {
					this.name = sanitizeFileFolderName(text.getValue());
					if(this.name.trim() ==='') this.name = 'Unnamed';
					text.setValue(this.name);
                });
                text.inputEl.addEventListener('keyup', (event) => {
                    if ((event).key === "Enter") {
						this.name = sanitizeFileFolderName(text.getValue());
						if(this.name.trim() ==='') this.name = 'Unnamed';
						text.setValue(this.name);
                        void renameTFolder(this.folder, this.name);	// TODO: If this fails, the modal should report a fail
						this.resolveModal(this.folder);
						this.close();
                    }
                });
				text.inputEl.focus();
				text.inputEl.select();
            });

		new Setting(contentEl).addButton(cancelBtn => {
			cancelBtn.setClass('awesome-homepage_button');
			cancelBtn.setButtonText('Cancel');
			cancelBtn.setClass('mod-cancel');
			cancelBtn.onClick( () => {
                this.rejectModal('cancelled');
				this.close();
			})
		})
		.addButton( confirmBtn => {
			confirmBtn.setClass('awesome-homepage_button');
			confirmBtn.setCta();
			confirmBtn.setButtonText('Save');
			confirmBtn.onClick(() => {
				void renameTFolder(this.folder, this.name);	// TODO: If this fails, the modal should report a fail
				this.resolveModal(this.folder);
				this.close();
			})
		})
	}

	public onClose() {
		const {titleEl, contentEl} = this;
		titleEl.empty();
		contentEl.empty();
	}

	//////

}

