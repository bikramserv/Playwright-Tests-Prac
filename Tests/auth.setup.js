import test, { test as setup, expect } from "@playwright/test";

//const dotenv = require('dotenv');
//dotenv.config();

const { LoginPage } = require("../Pages/loginPage");
const { HomePage } = require("../Pages/homePage");

const authfile = "./auth/user.json";

setup("Authenticate and save storage state", async ({ page }) => {
  const username = test.info().project.use.user;
  const password = test.info().project.use.password;

  const loginPage = new LoginPage(page);
  const homePage = new HomePage(page);
  // await loginPage.goto();
  await loginPage.LoginwithCred(username, password);
  await page.getByTestId('user-dropdown-toggle').click(); // the drop down load ythe user under subject is logged in 
  await expect(page.getByRole('link', { name: 'Uitloggen' })).toBeVisible();

  await page.context().storageState({ path: authfile });
  console.log(`Storage state saved to ${authfile}`);
});
