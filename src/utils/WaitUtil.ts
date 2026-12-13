import { Page } from "@playwright/test";

export class WaitUtil {

static async waitForElement(

page: Page,
locator: string

){

await page.waitForSelector(
locator,
{
timeout:10000
});

}
}