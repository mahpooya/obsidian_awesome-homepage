// import { FOLDER_NAME } from "src/constants";
// import ProjectCardsPlugin from "src/main";

import { DataWriteOptions, TAbstractFile, TFile, TFolder, Vault } from "obsidian";
import { folderPathSanitize, parseFilepath, sanitizeFileFolderName } from "./string-processes";
import { setFileState } from "src/logic/frontmatter-processes";
import { FOLDER_SETTINGS_FILENAME } from "src/constants";
import { getGlobals } from "src/logic/stores";
import { DEFAULT_FOLDER_SETTINGS, FolderSettings } from "src/types/types-map";//DEFAULT_SETTINGS,
import { getStateByName } from "src/logic/get-state-by-name";

// //////////
// //////////

// const getNewTimestampedFilepath = async (plugin: ProjectCardsPlugin, ext: string) => {
//     const date = new Date();
//     let monthStr = date.getMonth().toString();
//     let dateStr = date.getDate().toString();
//     let hours = date.getHours();
//     let minutesStr = date.getMinutes().toString();
//     let suffix = 'am';

//     if(minutesStr.length < 2) minutesStr = '0' + minutesStr;
//     let filename = date.getFullYear() + '.' + monthStr + '.' + dateStr + ' - ' + hours + '.' + minutesStr + suffix;

//     const pathAndBasename = FOLDER_NAME + '/' + filename;
//     let version = 1;
//     let pathAndVersionedBasename = pathAndBasename;

//     while( await plugin.app.vault.adapter.exists(`${pathAndVersionedBasename}.${ext}`) ) {
//         version ++;
// 		pathAndVersionedBasename = pathAndBasename + ' (' + version + ')';
//     }

//     return pathAndVersionedBasename + '.' + ext;
// }

interface CreateProjectProps {
    parentFolder: TFolder,
    projectName: string,
    stateName?: string,
}
export async function createProject(props: CreateProjectProps): Promise<TFile> {
    const v = props.parentFolder.vault;
    const globals = getGlobals();
        
    // Creating a project folder
    // const projectFolder = await createFolders(v, projectPath);
    // const primaryProjectFile = await createDefaultMarkdownFile(v, projectFolder, 'Article');
    
    const primaryProjectFile = await createDefaultMarkdownFile(v, props.parentFolder, props.projectName);

    if(props.stateName) {
        const stateSettings = getStateByName(props.stateName);
        if(stateSettings) {
            await setFileState(primaryProjectFile, stateSettings);
        }
    } else if(globals.plugin.settings.defaultState) {
        const stateSettings = getStateByName(globals.plugin.settings.defaultState);
        if(stateSettings) {
            await setFileState(primaryProjectFile, stateSettings);
        }
    }

    return primaryProjectFile;
}


export async function createFolder(folderPath: string): Promise<TFolder> {
    const {plugin} = getGlobals();
    const safeFolderPath = folderPathSanitize(folderPath);
    // noinspection UnnecessaryLocalVariableJS
    const folder = await plugin.app.vault.createFolder(safeFolderPath);
    return folder
}

export async function renameAbstractFile(abstractFile: TAbstractFile, newName: string | null): Promise<string|null> {
    if(!newName) return null;
    const safeFilename = sanitizeFileFolderName(newName);
    if(abstractFile instanceof TFile) {
        return await renameTFile(abstractFile, safeFilename);
    } if(abstractFile instanceof TFolder) {
        return await renameTFolder(abstractFile, safeFilename);
    }
    
    console.warn('Unknown AbstractFile Type:', abstractFile);
    return null;
}


export async function renameTFile(file: TFile, safeName: string): Promise<string|null> {
    const {folderpath} = parseFilepath(file.path);
    let newPathAndName = safeName;

    if(file.extension) {
        newPathAndName = `${safeName}.${file.extension}`;
    }

    if (folderpath) {
        newPathAndName = `${folderpath}/${newPathAndName}`;
    }

    try {
        await file.vault.rename(file, newPathAndName);
        return newPathAndName;
    } catch(e) {
        console.error(e)
        return null;
    }
}

export async function renameTFolder(folder: TFolder, safeName: string): Promise<string|null> {
    const { folderpath } = parseFilepath(folder.path);
    let newPathAndName = safeName;
    if (folderpath) {
        newPathAndName = `${folderpath}/${safeName}`;
    }

    try {
        await folder.vault.rename(folder, newPathAndName);
        return newPathAndName;
    } catch(e) {
        console.error(e)
        return null;
    }
}
/**
 * Moves a file into the target folder. Returns the new path on success, null on failure.
 */
export async function moveFileToFolder(file: TFile, targetFolder: TFolder): Promise<string | null> {
    const newPath = targetFolder.path ? `${targetFolder.path}/${file.name}` : file.name;
    try {
        await file.vault.rename(file, newPath);
        return newPath;
    } catch (e) {
        console.error(e);
        return null;
    }
}

// /**
//  * Recursively create folders, if they don't exist.
//  */
// async function createFolders(vault: Vault, path: string): Promise<TFolder> {
//     let normalizedPath = normalizePath(path);
//
//     // TODO: unclashFoldername instead of below
//     let folder = vault.getAbstractFileByPath(normalizedPath);
//     if (folder && folder instanceof TFolder) {
//         return folder;
//     }
//
//     // Create folder and check if it exists
//     await vault.createFolder(normalizedPath);
//     folder = vault.getAbstractFileByPath(normalizedPath);
//     if (!(folder instanceof TFolder)) {
//         throw new Error(`Failed to create folder at "${path}"`);
//     }
//
//     return folder;
// }

async function createDefaultMarkdownFile(vault: Vault, folder: TFolder, title: string): Promise<TFile> {
    const filename = sanitizeFileFolderName(title);

    // @ts-ignore
    return await createNewMarkdownFile(vault, folder, filename);
}

/**
 * Creates an empty markdown file and returns it. If the file exists already it creates a new one and appends a version number.
 * Don't include file extension unless it should appear in the note's title.
 */
async function createNewMarkdownFile(
    vault: Vault,
    folder: TFolder,
    filename: string,
    writeOptions?: DataWriteOptions,
    version: number = 1
): Promise<TFile | null> {
    let pathAndVersionedBasename: string;
    let fileRef: TFile | null = null;

    try {
        if (version === 1) {
            pathAndVersionedBasename = `${folder.path}/${filename}`;
        } else {
            pathAndVersionedBasename = `${folder.path}/${filename} (${version})`;
        }

        if (await vault.adapter.exists(`${pathAndVersionedBasename}.md`)) {
            fileRef = await createNewMarkdownFile(
                vault,
                folder,
                filename,
                writeOptions,
                version + 1
            );
        } else {
            fileRef = await vault.create(`${pathAndVersionedBasename}.md`, '', writeOptions);
        }
    } catch (reason) {
        console.error(reason);
    }

    return fileRef;
}


export async function getFolderSettings(
  vault: Vault,
  folder: TFolder,
): Promise<FolderSettings> {
    let settingsFile: TFile | null = null;
    let folderSettings: FolderSettings = structuredClone(DEFAULT_FOLDER_SETTINGS);
    const filename = `${folder.path}/${FOLDER_SETTINGS_FILENAME}`;

    try {
        settingsFile = vault.getFileByPath(filename);
    } catch (_e) {
        // File lookup failure is handled below.
    }

    if (settingsFile) {
        try {
            const parsedSettings: unknown = JSON.parse(await vault.read(settingsFile));

            if (
                typeof parsedSettings === 'object' &&
                parsedSettings !== null &&
                !Array.isArray(parsedSettings)
            ) {
                folderSettings = {
                    ...folderSettings,
                    ...parsedSettings,
                };
            }
        } catch (e) {
            console.error('Error reading folder settings', e);
            console.debug('Creating empty settings');
        }
    }

    return folderSettings;
}

export async function saveFolderSettings(vault: Vault, folder: TFolder, settings: FolderSettings) {
    let settingsFile: TFile | null = null;
    const filename = `${folder.path}/${FOLDER_SETTINGS_FILENAME}`;

    try {
        settingsFile = vault.getFileByPath(filename);
// eslint-disable-next-line no-empty -- File lookup failure is handled below
    } catch (_e) {}

    if(settingsFile) {
        try {
            await vault.modify(settingsFile, JSON.stringify(settings, null, 2) );
        } catch(e) {
            console.error(`Error writing to folder settings file`, e);
        }

    } else {
        try {
            await vault.create(filename, JSON.stringify(settings, null, 2));
        } catch(e) {
            console.error(`Error creating folder settings file`, e);
        }
    }
}


export async function hideFolder(folder: TFolder): Promise<void> {
    const {plugin} = getGlobals();
    const folderSettings = await getFolderSettings(plugin.app.vault, folder);
    folderSettings.isHidden = true;
    void saveFolderSettings(plugin.app.vault, folder, folderSettings);
}

export async function unhideFolder(folder: TFolder): Promise<void> {
    const {plugin} = getGlobals();
    const folderSettings = await getFolderSettings(plugin.app.vault, folder);
    delete folderSettings.isHidden;
    void saveFolderSettings(plugin.app.vault, folder, folderSettings);
}


