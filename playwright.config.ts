// import { defineConfig, devices } from '@playwright/test';

// export default defineConfig({

//     testDir: './features',

//     timeout: 60 * 1000,

//     expect: {
//         timeout: 10000
//     },

//     fullyParallel: true,

//     forbidOnly: !!process.env.CI,

//     retries: process.env.CI ? 2 : 0,

//     workers: process.env.CI ? 2 : undefined,

//     reporter: [
//         ['html'],
//         ['list']
//     ],

//     use: {

//         baseURL: 'https://www.saucedemo.com',

//         headless: false,

//         viewport: {
//             width: 1920,
//             height: 1080
//         },

//         ignoreHTTPSErrors: true,

//         screenshot: 'only-on-failure',

//         video: 'retain-on-failure',

//         trace: 'retain-on-failure',

//         actionTimeout: 15000,

//         navigationTimeout: 30000
//     },

//     projects: [

//         {
//             name: 'Chromium',
//             use: {
//                 ...devices['Desktop Chrome']
//             }
//         },

//         {
//             name: 'Firefox',
//             use: {
//                 ...devices['Desktop Firefox']
//             }
//         },

//         {
//             name: 'Webkit',
//             use: {
//                 ...devices['Desktop Safari']
//             }
//         }
//     ]
// });