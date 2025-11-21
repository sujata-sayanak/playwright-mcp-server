import { Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly bannerSelector = 'img[alt]';
  readonly navSelector = 'nav';

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('/');
  }

  async isBannerVisible() {
    return this.page.isVisible(this.bannerSelector);
  }

  async navContains(linkText: string) {
    return this.page.locator(`nav >> text=${linkText}`).count().then(c => c > 0);
  }
}
