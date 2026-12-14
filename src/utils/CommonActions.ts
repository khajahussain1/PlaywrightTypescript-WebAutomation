import {Locator, Page} from '@playwright/test';
import { config } from "../support/config";
//import { BasePage } from "./BasePage";

export class CommonActions {

   // constructor(private page: Page) {}

    static async enterText(locator: Locator, text: string) {
        await locator.fill(text);
    }

    static async clickButton(locator: Locator) {
        await locator.click();
    }

    // static async getText(locator: Locator): Promise<string> {
    //     return await locator.textContent() || '';
    // }  
    
    // static async isElementVisible(locator: Locator): Promise<boolean> {
    //     return await locator.isVisible();
    // }

    static async getCurrentUrl(page: Page): Promise<string> {
        return page.url();
    }   

    static async navigateTo(page: Page, url: string) {
        await page.goto(url);
    }   

    static async getTitle(page: Page): Promise<string> {
        return await page.title();
    }

    static async waitForElement(locator: Locator, timeout: number = 5000) {
        await locator.waitFor({ state: 'visible', timeout });
    }   

    static async waitForNavigation(page: Page, timeout: number = 5000) {
        await page.waitForNavigation({ timeout });
    }   

    static async waitForTimeout(timeout: number) {
        await new Promise(resolve => setTimeout(resolve, timeout));
    }   

    static async waitForSelector(page: Page, selector: string, timeout: number = 5000) {
        await page.waitForSelector(selector, { timeout });
    }   

    static async waitForLoadState(page: Page, state: 'load' | 'domcontentloaded' | 'networkidle' = 'load', timeout: number = 5000) {
        await page.waitForLoadState(state, { timeout });
    }   

    static async waitForResponse(page: Page, url: string, timeout: number = 5000) {
        await page.waitForResponse(response => response.url() === url, { timeout });
    }   

    static async waitForRequest(page: Page, url: string, timeout: number = 5000) {
        await page.waitForRequest(request => request.url() === url, { timeout });
    }   

    static async waitForFunction(page: Page, func: () => boolean, timeout: number = 5000) {
        await page.waitForFunction(func, { timeout });
    }   

    // static async waitForEvent(page: Page, event: string, timeout: number = 5000) {
    //     await page.waitForEvent(event, { timeout });
    // }   

    static async waitForTimeoutWithLogging(timeout: number, message: string) {
        console.log(`Waiting for ${timeout} ms: ${message}`);
        await new Promise(resolve => setTimeout(resolve, timeout));
    }

    static async waitForElementWithLogging(locator: Locator, timeout: number = 5000, message: string) {
        console.log(`Waiting for element to be visible: ${message}`);
        await locator.waitFor({ state: 'visible', timeout });
    }

    static async waitForNavigationWithLogging(page: Page, timeout: number = 5000, message: string) {
        console.log(`Waiting for navigation: ${message}`);
        await page.waitForNavigation({ timeout });
    }

    static async waitForSelectorWithLogging(page: Page, selector: string, timeout: number = 5000, message: string) {
        console.log(`Waiting for selector: ${message}`);
        await page.waitForSelector(selector, { timeout });
    }   

    static async waitForLoadStateWithLogging(page: Page, state: 'load' | 'domcontentloaded' | 'networkidle' = 'load', timeout: number = 5000, message: string) {
        console.log(`Waiting for load state: ${message}`);
        await page.waitForLoadState(state, { timeout });
    }   

    static async waitForResponseWithLogging(page: Page, url: string, timeout: number = 5000, message: string) {
        console.log(`Waiting for response from URL: ${url}. ${message}`);
        await page.waitForResponse(response => response.url() === url, { timeout });
    }   

    static async waitForRequestWithLogging(page: Page, url: string, timeout: number = 5000, message: string) {
        console.log(`Waiting for request to URL: ${url}. ${message}`);
        await page.waitForRequest(request => request.url() === url, { timeout });
    }   

    // static async getcurrentDate(format: string = 'YYYY-MM-DD'): Promise<string> {
    //     const date = new Date();
    //     const year = date.getFullYear();
    //     const month = String(date.getMonth() + 1).padStart(2, '0');
    //     const day = String(date.getDate()).padStart(2, '0');

    //     switch (format) {
    //         case 'YYYY-MM-DD':
    //             return `${year}-${month}-${day}`;
    //         case 'MM/DD/YYYY':
    //             return `${month}/${day}/${year}`;
    //         case 'DD/MM/YYYY':
    //             return `${day}/${month}/${year}`;
    //         default:
    //             throw new Error(`Unsupported date format: ${format}`);
    //             return `${year}-${month}-${day}`;
    //     }   

        // static async getcurrentTime(format: string = 'HH:mm:ss'): Promise<string> {
        //     const date = new Date();
        //     const hours = String(date.getHours()).padStart(2, '0');
        //     const minutes = String(date.getMinutes()).padStart(2, '0');
        //     const seconds = String(date.getSeconds()).padStart(2, '0');

        //     switch (format) {
        //         case 'HH:mm:ss':
        //             return `${hours}:${minutes}:${seconds}`;
        //         case 'HH:mm':
        //             return `${hours}:${minutes}`;
        //         default:
        //             throw new Error(`Unsupported time format: ${format}`);
        //     }   
        // }   
       

        static async getcurrentDate()
        {
            return new Date().toLocaleDateString();
        }

        static async getTimestamp()
        {
            return new Date().toString();
        }

        static async capture(page: Page, name: string)
        {
            await page.screenshot({ path: `screenshots/${name}.png` });
        }

        static async getText(Locator: Locator): Promise<string> {
            return await Locator.textContent() || '';
        }

        static async isElementVisible(element: Locator): Promise<boolean> {
            return await element.isVisible();
        }   
    }

           