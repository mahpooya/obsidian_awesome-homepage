import * as semVer from 'semver';
import { createNoticeTemplate, createNoticeCtaBar, launchPersistentNotice } from 'src/components/dom-components/notice-components';
import { getGlobals } from 'src/logic/stores';

///////////
///////////

export function showVersionNotice() {
    const {plugin} = getGlobals()
    const curVersion = plugin.manifest.version;

    const lastVersionTipRead = plugin.settings.onboardingNotices.lastVersionNoticeRead;
    const noLastVersionTipRead = !semVer.valid(lastVersionTipRead)
    const updatedToNewerVersion = semVer.gt(curVersion, lastVersionTipRead);

    if(noLastVersionTipRead || updatedToNewerVersion) {
        showLatestChanges();
    }
}

export function showRecentChanges() {
    showLatestChanges();
}

//////////


function showLatestChanges() {
    const {plugin} = getGlobals()

    const { noticeBody, scrollAreaEl, footerEl } = createNoticeTemplate(1,3);
    scrollAreaEl.createEl('h1').setText(`Awesome Homepage v0.4`);
    scrollAreaEl.createEl('p').setText(`Added:`);
    let listEl = scrollAreaEl.createEl('ul');
    listEl.createEl('li').setText(`File type visibility options.`);
    listEl.createEl('li').setText(`File extension visibility option.`);
    listEl.createEl('li').setText(`Fixed stateless sections ignoring quick menu settings.`);
    listEl.createEl('li').setText(`Fixed files/folders moving to the vault root upon renaming.`);

    scrollAreaEl.createEl('p').setText(`Breaking changes:`);
    listEl = scrollAreaEl.createEl('ul');
    listEl.createEl('li').setText(`Default hotkeys have been removed to align with Obsidian recommendations. Set you preferred hotkeys in the Obsidian settings.`);

    scrollAreaEl.createEl('h2').setText('Also...');
    scrollAreaEl.createEl('p').appendText('Virtualized list is coming!');

    const {
        tertiaryBtnEl
    } = createNoticeCtaBar(footerEl, {
        footerLink: {
            href: 'https://youtu.be/na0eSecbRUI',
            label: 'View release video',
        },
        tertiaryLabel: 'Dismiss',
    })

    const notice = launchPersistentNotice(noticeBody);

    if(tertiaryBtnEl) {
        tertiaryBtnEl.addEventListener('click', () => {
            notice.hide();
            plugin.settings.onboardingNotices.lastVersionNoticeRead = plugin.manifest.version;
            void plugin.saveSettings();
        });
    }

}

