import { getGlobals, getStateMenuSettings, setStateMenuSettings } from "./stores";

//////////////////
//////////////////

export function toggleStateMenu() {
    const {plugin} = getGlobals();
    const stateMenuSettings = getStateMenuSettings();
    const newStateMenuSettings = structuredClone(stateMenuSettings);
    newStateMenuSettings.visible = !newStateMenuSettings.visible;
    setStateMenuSettings(newStateMenuSettings);
    
    plugin.settings.showStateMenu = newStateMenuSettings.visible;
    void plugin.saveSettings();
}

//////////////////

let cycleStateTimeout: number | null = null;//was NodeJS.Timeout
let openedByFunction = false;

export function openStateMenuIfClosed(): boolean {
    const curStateMenuSettings = getStateMenuSettings();
    if(curStateMenuSettings.visible) return true;
    const newStateMenuSettings = structuredClone(curStateMenuSettings);
    newStateMenuSettings.visible = true;
    setStateMenuSettings(newStateMenuSettings);
    openedByFunction = true;
    return false;
}

export function returnStateMenuAfterDelay() {
    if(cycleStateTimeout) window.clearTimeout(cycleStateTimeout);
    cycleStateTimeout = window.setTimeout(() => {
        if(!openedByFunction) return;
        openedByFunction = false;
        const curStateMenuSettings = getStateMenuSettings();
        const newStateMenuSettings = structuredClone(curStateMenuSettings);
        newStateMenuSettings.visible = false;
        setStateMenuSettings(newStateMenuSettings);
    }, 1000);
}

