import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { CustomWorld } from "../support/world";
import { config } from "../support/config";
import { HomePage } from "../pages/HomePage";

let loginPage: LoginPage;
let homePage: HomePage;

 Given('User launches application',
  async function(this: CustomWorld){
    loginPage =new LoginPage(this.page);
    homePage =new HomePage(this.page);
    await loginPage.launchApplication();
    });

When('User logs in with credentials', async function(this: CustomWorld){
    await loginPage.enterCredentials();
});

Then('User click on login button', async function(this: CustomWorld){
    await loginPage.clickLoginButton();
 });


Then('User should be navigated to home page', async function(this: CustomWorld){
 await homePage.verifyHomePage();
 });
