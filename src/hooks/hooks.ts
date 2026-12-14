import { Before, After } from "@cucumber/cucumber";
import { PlaywrightManager } from "../utils/PlaywrightManager";
import { CustomWorld } from "../support/world";
import { ScreenshotUtil } from "../utils/ScreenshotUtil";


Before(async function (this: CustomWorld){
this.page = await PlaywrightManager.launchBrowser();

});

After(async function (this: CustomWorld, scenario) {

    if (scenario.result?.status === "FAILED") {
        ScreenshotUtil.takeScreenshot(this.page, scenario.pickle.name);
        // const screenshotPath = `screenshots/${Date.now()}.png`;
        // await this.page.screenshot({path: screenshotPath, fullPage: true});
    }

    await PlaywrightManager.closeBrowser();

});