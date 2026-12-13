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
    loginPage =new LoginPage( this.page);

await loginPage.launchApplication();

});

// Given(
//     "User launches application",
//     async function (this: CustomWorld) {
//         loginPage =new LoginPage(this.page);
//         homePage = new HomePage(this.page);
//         await loginPage.openSite();
//     });

When('User logs in',
async function(
this: CustomWorld
){

await loginPage.login(
config.qa.username,
config.qa.password
);

});

// When(
//     "User enters username {string}",
//     async function (this: CustomWorld, username) {

//         await loginPage.enterUsername(
//             username
//         );
//     });

// When(
//     "User enters password {string}",
//     async function (this: CustomWorld, password) {

//         await loginPage.enterPassword(
//             password
//         );
//     });

// When(
//     "User clicks login",
//     async function (this: CustomWorld) {

//         await loginPage.clickLogin();
//     });

// Then(
//     "User should login successfully",
//     async function (this: CustomWorld) {

//         await expect(
//             this.page
//         ).toHaveURL(/inventory/);
//     });

Then(
'User should be navigated to home page',
async function(
this: CustomWorld
){

homePage =
new HomePage(
this.page
);

await homePage
.verifyHomePage();

});