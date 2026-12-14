import { Page } from '@playwright/test';
import { config } from "../support/config";
//import { BasePage } from "./BasePage";
import { CommonActions } from '../utils/CommonActions';


export class LoginPage {

   private usernameTxt = this.page.locator("#user-name");
   private passwordTxt = this.page.locator("#password");
   private loginBtn = this.page.locator("#login-button");

    constructor(private page: Page){}

    async launchApplication() {
        //await this.page.goto('https://www.saucedemo.com');
        await this.page.goto(config.qa.baseUrl);
    }

    async enterCredentials(){
        let Username = config.qa.username;
        let Password = config.qa.password;
        await CommonActions.enterText(this.usernameTxt, Username);
        await CommonActions.enterText(this.passwordTxt, Password);
    }

    async clickLoginButton() {
        await CommonActions.clickButton(this.loginBtn);
         
    }
   
}

