import { Page, Locator } from '@playwright/test';

export class EmployeePage {
  readonly page: Page;
  readonly searchInput = 'input[type="search"], input[name="search"], input[placeholder]';
  readonly tableRows = 'table tbody tr';

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('/Employee');
  }

  async search(text: string) {
    await this.page.fill(this.searchInput, text);
    await this.page.keyboard.press('Enter');
  }

  async rowCount() {
    return this.page.locator(this.tableRows).count();
  }

  async clickCreate() {
    await this.page.click('text=Create');
  }

  async clickEditRowByName(name: string) {
    const row = this.page.locator(this.tableRows).filter({ hasText: name }).first();
    await row.locator('text=Edit').click();
  }

  async clickDeleteRowByName(name: string) {
    const row = this.page.locator(this.tableRows).filter({ hasText: name }).first();
    await row.locator('text=Delete').click();
  }
}
