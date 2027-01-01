// import { browser } from "@wdio/globals";

/**
 * Dismiss blocking popups (e.g. onboarding notices) if present.
 * Pre-seeding plugin data.json with welcomeNoticeRead: true is preferred;
 * this is a fallback when notices still appear.
 */
export async function dismissBlockingPopups(): Promise<void> {
  const notice = await $(".ddc_pb_notice");

  try {
    await notice.waitForExist({ timeout: 500 });
  } catch {
    return;
  }

  const dismissButton = await notice.$("button");

  if (await dismissButton.isExisting()) {
    await dismissButton.click();
    await notice.waitForExist({ reverse: true, timeout: 3000 });
  }
}
