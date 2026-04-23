class LoginPage {
  constructor(page) {
    this.page = page;
    this.loginButton = page.locator('#login2');
    this.usernameInput = page.locator('#loginusername');
    this.passwordInput = page.locator('#loginpassword');
    this.submitButton = page.locator('button:has-text("Log in")');
    this.logoutButton = page.locator('#logout2');
  }

  async goto() {
    await this.page.goto('https://www.demoblaze.com');
  }

  async login(username, password) {
    await this.loginButton.click();
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async logout() {
    await this.logoutButton.click();
  }
}

module.exports = { LoginPage };