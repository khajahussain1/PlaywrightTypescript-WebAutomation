import { Page, expect } from "@playwright/test";

export class HomePage {

constructor(
private page: Page
){}

title=".title";

async verifyHomePage() {

await expect(
this.page.locator(this.title)
).toBeVisible();

}
}
