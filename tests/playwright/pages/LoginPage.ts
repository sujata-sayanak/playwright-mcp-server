import { Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly userInput = 'input[name="UserName"]';
  readonly passInput = 'input[name="Password"]';
  readonly loginButton = 'text=Log in';

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('/Account/Login');
  }

  async login(username: string, password: string) {
    await this.page.fill(this.userInput, username);
    await this.page.fill(this.passInput, password);
    await this.page.click(this.loginButton);
  }
}
