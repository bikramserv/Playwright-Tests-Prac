const { test, expect, chromium } = require('@playwright/test');
require('dotenv').config();

const dotenv = require('dotenv');
dotenv.config();

const { LoginPage } = require('../Pages/loginPage');
const { HomePage } = require('../Pages/homePage');

import {test as setup , expect} from '@playwright/test';    

const authfile = './auth/user.json';

setup ('authenticate user for UI ', async ({page},testinfo) => {

    const username = testinfo.project.use.username;
    const password = testinfo.project.use.password;




test('Open Markplaats.nl and Login with credentials', async ({ page }) => {
  
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    //await loginPage.goto();
    await loginPage.LoginwithCred(username, password);

   //await page.getByRole('link', { name: 'Uitloggen' }).toBeVisible();
   //await page.getByRole('link',{name :'Inloggen'}).toHaveCount(0);
});

    // Optional: Validate search results contain "fiets" and "Amsterdam"

});

