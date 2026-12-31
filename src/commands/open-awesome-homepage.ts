import { ICON_AWESOME_HOMEPAGE } from "src/constants";
import { getGlobals } from "src/logic/stores";
import { newAwesomeHomepageLeaf } from "src/views/card-browser-view/card-browser-view";

////////
////////

export async function registerOpenAwesomeHomepageCommand() {
    const {plugin} = getGlobals();

    plugin.addCommand({
		id: 'open-awesome-homepage',
		name: 'Open',
        icon: ICON_AWESOME_HOMEPAGE,
        callback: () => {void newAwesomeHomepageLeaf()}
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
        void newAwesomeHomepageLeaf()
    });
}
