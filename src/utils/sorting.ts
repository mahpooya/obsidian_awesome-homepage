import { TAbstractFile, TFile } from "obsidian";
import { getFilePrioritySettings } from "src/logic/frontmatter-processes";
import { StateSettings, StateViewOrder } from "src/types/types-map";

//////////////////
//////////////////

export function sortItems(items: Array<TAbstractFile>, stateSettings: StateSettings): TAbstractFile[] {
    let sortedItems: TAbstractFile[];

    if(stateSettings.defaultViewPriorityGrouping) {
        if(stateSettings?.defaultViewOrder === StateViewOrder.AliasOrFilename) {
            sortedItems = sortItemsByPriorityThenName(items, 'ascending');
        } else if(stateSettings?.defaultViewOrder === StateViewOrder.CreationDate) {
            sortedItems = sortItemsByPriorityThenCreationDate(items, 'ascending');
        } else if(stateSettings?.defaultViewOrder === StateViewOrder.ModifiedDate) {
            sortedItems = sortItemsByPriorityThenModifiedDate(items, 'descending');
        } else {
            // Default if no sort order is set for some reason
            sortedItems = sortItemsByPriorityThenName(items, 'ascending');
        }
    } else {
        if(stateSettings?.defaultViewOrder === StateViewOrder.AliasOrFilename) {
            sortedItems = sortItemsByName(items, 'ascending');
        } else if(stateSettings?.defaultViewOrder === StateViewOrder.CreationDate) {
            sortedItems = sortItemsByCreationDate(items, 'ascending');
        } else if(stateSettings?.defaultViewOrder === StateViewOrder.ModifiedDate) {
            sortedItems = sortItemsByModifiedDate(items, 'descending');
        } else {
            // Default if no sort order is set for some reason
            sortedItems = sortItemsByName(items, 'ascending');
        }
    }
    
    return sortedItems;
}

export function sortItemsByName(items: Array<TAbstractFile>, direction: 'ascending' | 'descending'): TAbstractFile[] {
    const sortedItems = [...items];

    sortedItems.sort( (a: TAbstractFile, b: TAbstractFile) => {
        if(direction === 'ascending') {
            return a.name.localeCompare(b.name);
        } else {
            return a.name.localeCompare(b.name) * -1;
        }
    });

    return sortedItems;
}

export function sortItemsByCreationDate(items: Array<TAbstractFile>, direction: 'ascending' | 'descending'): TAbstractFile[] {
    const sortedItems = [...items];

    sortedItems.sort( (a: TAbstractFile, b: TAbstractFile) => {
        if(!(a instanceof TFile) || !(b instanceof TFile)) return 0;

        const aCtime = (a).stat.ctime;
        const bCtime = (b).stat.ctime;

        if(direction === 'ascending') {
            return aCtime - bCtime;
        } else {
            return bCtime - aCtime;
        }
    });

    return sortedItems;
}

export function sortItemsByModifiedDate(items: Array<TAbstractFile>, direction: 'ascending' | 'descending'): TAbstractFile[] {
    const sortedItems = [...items];

    sortedItems.sort( (a: TAbstractFile, b: TAbstractFile) => {
        if(!(a instanceof TFile) || !(b instanceof TFile)) return 0;

        const aMtime = (a).stat.mtime;
        const bMtime = (b).stat.mtime;

        if(direction === 'ascending') {
            return aMtime - bMtime;
        } else {
            return bMtime - aMtime;
        }
    });

    return sortedItems;
}

export function sortItemsByPriority(
  items: TAbstractFile[],
): TAbstractFile[] {
  const sortedItems = [...items];

  sortedItems.sort((a, b) => {
    // Don't sort if either item is a folder.
    if (!(a instanceof TFile) || !(b instanceof TFile)) {
      return 0;
    }

    const aPriority = getFilePrioritySettings(a);
    const bPriority = getFilePrioritySettings(b);

    if (!aPriority && !bPriority) return 0;
    if (!aPriority) return bPriority.name === "High" ? 1 : -1;
    if (!bPriority) return aPriority.name === "High" ? -1 : 1;

    if (aPriority.name === bPriority.name) return 0;

    return aPriority.name === "High" ? -1 : 1;
  });

  return sortedItems;
}

export function sortItemsByPriorityThenName(items: Array<TAbstractFile>, direction: 'ascending' | 'descending'): TAbstractFile[] {
    const itemsSortedByName = sortItemsByName(items, direction);
    // noinspection UnnecessaryLocalVariableJS
    const itemsSortedByNameAndPriority = sortItemsByPriority(itemsSortedByName);
    return itemsSortedByNameAndPriority;
}

export function sortItemsByPriorityThenCreationDate(items: Array<TAbstractFile>, direction: 'ascending' | 'descending'): TAbstractFile[] {
    const itemsSortedByCreationDate = sortItemsByCreationDate(items, direction);
		// noinspection UnnecessaryLocalVariableJS
    const itemsSortedByCreationDateAndPriority = sortItemsByPriority(itemsSortedByCreationDate);
    return itemsSortedByCreationDateAndPriority;
}

export function sortItemsByPriorityThenModifiedDate(items: Array<TAbstractFile>, direction: 'ascending' | 'descending'): TAbstractFile[] {
    const itemsSortedByModifiedDate = sortItemsByModifiedDate(items, direction);
		// noinspection UnnecessaryLocalVariableJS
    const itemsSortedByModifiedDateAndPriority = sortItemsByPriority(itemsSortedByModifiedDate);
    return itemsSortedByModifiedDateAndPriority;
}

