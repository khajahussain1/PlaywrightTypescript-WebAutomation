import { Page, expect } from "@playwright/test";
//import { BasePage } from "./BasePage";
import { CommonActions } from '../utils/CommonActions';

export class HomePage {

constructor(private page: Page){}

title=".title";

async verifyHomePage() {
await expect(this.page.locator(this.title)).toBeVisible();

}
}
