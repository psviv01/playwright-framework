class LoginPage {
    constructor(page) {
      this.page = page;
      this.loginPageLink = page.getByRole('link', { name: 'Test Login Page' });
      this.username = page.locator('#username');
      this.password = page.locator('#password');
      this.submitBtn = page.getByRole('button', { name: 'Submit' });
      this.errorMsg = page.locator('#error');
      this.successMsg = page.locator('.post-title');
    }
  
    async navigate() {
      await this.page.goto('/practice/');
      await this.loginPageLink.click();
    }
  
    async login(user, pass) {
      await this.username.fill(user);
      await this.password.fill(pass);
      await this.submitBtn.click();
    }
  }
  
  module.exports = LoginPage;