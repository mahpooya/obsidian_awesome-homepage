import { Menu, TFile } from "obsidian";
import { openFileInBackgroundTab } from "src/logic/file-access-processes";
import { deleteFileWithConfirmation } from "src/logic/file-processes";
import { getFileStateSettings, getFilePrioritySettings, setFilePriority, setFileState } from "src/logic/frontmatter-processes";
import { getGlobals } from "src/logic/stores";
import { RenameFileModal } from "src/modals/rename-file-modal/rename-file-modal";
import { PrioritySettings, StateSettings } from "src/types/types-map";

////////
////////

interface registerFileContextMenuProps {
    fileButtonEl: HTMLElement,
    file: TFile,
    onFileChange: () => void,
}

export function registerFileContextMenu(props: registerFileContextMenuProps) {
    const {plugin} = getGlobals();    
    // const folder = props.file.parent;

    const priorities = structuredClone(plugin.settings.priorities);
    const visibleStates = structuredClone(plugin.settings.states.visible);
    visibleStates.reverse();
    const hiddenStates = structuredClone(plugin.settings.states.hidden);
    hiddenStates.reverse();

    props.fileButtonEl.addEventListener('contextmenu', function(event) {
        
        // Prevent container divs opening their context menus
        event.stopPropagation();
        
        // Close other menus (Only works on iOS for some reason, but also only needed there)
        activeDocument.body.click();
        
        const menu = new Menu();
        menu.addItem((item) => {
            item.setTitle('Open in new tab');
            item.onClick(() => {
                void openFileInBackgroundTab(props.file)
            });
        });
        menu.addSeparator();
        priorities.forEach( (prioritySettings: PrioritySettings) => {
            menu.addItem((item) => {
                const fileRawPriority = getFilePrioritySettings(props.file);
                item.setTitle(prioritySettings.name);
                if(prioritySettings.name === fileRawPriority?.name) item.setChecked(true);
                item.onClick(() => {
                    void setFilePriority(props.file, prioritySettings);
                    props.onFileChange();
                });
            });
        })
        menu.addSeparator();
        visibleStates.forEach( (stateSettings: StateSettings) => {
            menu.addItem((item) => {
                const fileRawState = getFileStateSettings(props.file);
                item.setTitle(stateSettings.name);
                if(stateSettings.name === fileRawState?.name) item.setChecked(true);
                item.onClick(() => {
                    void setFileState(props.file, stateSettings);
                    props.onFileChange();
                });
            });
        })
        menu.addSeparator();
        hiddenStates.forEach( (stateSettings: StateSettings) => {
            menu.addItem((item) => {
                const fileRawState = getFileStateSettings(props.file);
                item.setTitle(stateSettings.name);
                if(stateSettings.name === fileRawState?.name) item.setChecked(true);
                item.onClick(() => {
                    void setFileState(props.file, stateSettings);
                    props.onFileChange();
                })
            });
        })
        menu.addSeparator();
        menu.addItem((item) =>
            item.setTitle("Rename")
            .onClick(() => {
                // renameFileOrFolderInPlace(props.file, props.noteEl);
                void new RenameFileModal({
                    file: props.file,
                }).showModal()
                props.onFileChange();
            })
        );
        menu.addItem((item) =>
            item.setTitle("Delete")
            .onClick(() => {
                deleteFileWithConfirmation(props.file);
                props.onFileChange();
            })
        );
        menu.showAtMouseEvent(event);

    }, false);


}
