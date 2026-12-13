import { Page } from '@playwright/test';
import { config } from "../support/config";

export class LoginPage {

    constructor(private page: Page) { }

    usernameTxt = "#user-name";
    passwordTxt = "#password";
    loginBtn = "#login-button";

    async launchApplication() {
        //await this.page.goto('https://www.saucedemo.com');
        await this.page.goto(config.qa.baseUrl);
    }

async login(username:string,password:string){

await this.page.fill(this.usernameTxt, username)

await this.page.fill(this.passwordTxt,password);

    // async enterUsername(username: string) {
    //     await this.page.fill(this.usernameTxt, username);
    // }

    // async enterPassword(password: string) {
    //     await this.page.fill(this.passwordTxt, password);
    // }

    // async clickLogin() {
    //     await this.page.click(this.loginBtn);
    // }
await this.page.click(this.loginBtn);
}
}
