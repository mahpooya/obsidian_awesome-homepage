import { ICON_AWESOME_HOMEPAGE, ICON_PLUGIN } from "src/constants";
import { getGlobals } from "src/logic/stores";
import { newAwesomeHomepageLeaf, replaceMostRecentLeaf } from "src/views/card-browser-view/card-browser-view";

////////
////////

export async function registerOpenAwesomeHomepageCommand() {
    const {plugin} = getGlobals();

    plugin.addCommand({
		id: 'open-awesome-homepage',
		name: 'Open',
        icon: ICON_AWESOME_HOMEPAGE,
        callback: () => newAwesomeHomepageLeaf()
	});
}

export async function registerOpenAwesomeHomepageRibbonIcon() {
    const {plugin} = getGlobals();

    // 'align-vertical-justify-start'
    // 'align-vertical-justify-center'
    // 'layout-list'
    // 'book'
    // 'album'
    // 'book-copy'
    // 'captions'
    // 'gallery-vertical-end'
    // 'archive'
    // 'book-text'
    // 'wallet-cards'
    plugin.addRibbonIcon(ICON_AWESOME_HOMEPAGE, 'Open Awesome Homepage', () => {
        newAwesomeHomepageLeaf()
    });
}
