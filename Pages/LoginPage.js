const { test, expect } = require("@playwright/test");

class LoginPage {
  constructor(page) {
    this.page = page;
    //  this.accpeterenbutton = page.locator('button:has-text("Accepteren")');
    //his.accpetbuttonmp = page.locator('button[title="Accepteren"]');

    // this.loginButton = page.locator('text=Inloggen');
    this.loginLink = page.getByRole("link", { name: "Inloggen" });
    this.usernameField = page.getByRole("textbox", { name: "E-mailadres" });
    this.passwordField = page.getByRole("textbox", { name: "Wachtwoord" });
    this.loginButton = page.getByRole("button", {
      name: "Inloggen met je e-mailadres",
    });
  }

  async LoginwithCred(Email, Pwd) {

      Email = String(Email);
      Pwd = String(Pwd);
    await this.page.goto("/");

    await this.page
      .locator('iframe[title="SP Consent Message"]')
      .contentFrame()
      .getByRole("button", { name: "Accepteren", exact: true })
      .click();

    await this.loginLink.click();

    await this.usernameField.click();
    await this.usernameField.fill(Email);
    await this.passwordField.click();
    await this.passwordField.fill(Pwd);

    await this.loginButton.click();
  }
}
module.exports = { LoginPage };
