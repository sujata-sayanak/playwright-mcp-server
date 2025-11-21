import { Page } from '@playwright/test';

export class RegisterPage {
  readonly page: Page;
  readonly userInput = 'input[name="UserName"]';
  readonly passInput = 'input[name="Password"]';
  readonly confirmInput = 'input[name="ConfirmPassword"]';
  readonly emailInput = 'input[name="Email"]';
  readonly registerButton = 'text=Register';

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('/Account/Register');
  }

  async register(user: { userName: string; password: string; email: string }) {
    await this.page.fill(this.userInput, user.userName);
    await this.page.fill(this.passInput, user.password);
    await this.page.fill(this.confirmInput, user.password);
    await this.page.fill(this.emailInput, user.email);
    await this.page.click(this.registerButton);
  }
}
