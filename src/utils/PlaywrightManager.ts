import { Browser, BrowserContext, chromium, Page, firefox, webkit } from '@playwright/test';

export class PlaywrightManager {

    static browser: Browser;
    static context: BrowserContext;
    static page: Page;

    static async launchBrowser() {
    const browserName = process.env.BROWSER || "chromium";

    switch(browserName) {
        case "chrome":
            this.browser =await chromium.launch({headless:false, args: ['--start-maximized']});
        break;
    
        case "firefox":
            this.browser =await firefox.launch({headless:false});
        break;

        case "webkit":
            this.browser = await webkit.launch({headless:false});
        break;

        default:
            this.browser = await chromium.launch({headless:false});
    }

    this.context = await this.browser.newContext({ viewport: null });
    this.page = await this.context.newPage();
    return this.page;
}

    // static async launchBrowser() {

    //     this.browser = await chromium.launch({
    //         headless: false
    //     });

    //     this.context = await this.browser.newContext();

    //     this.page = await this.context.newPage();

    //     return this.page;
    // }

    static async closeBrowser() {

        if (this.browser) {
           // await this.browser.close();
        }
    }
}

