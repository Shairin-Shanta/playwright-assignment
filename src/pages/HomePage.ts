import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  constructor(page) {
    super(page);
  }

  async goto() {
    await this.page.goto('/');
  }

  async clickNewArticle() {
    await this.page.locator('a[href="/editor"]').first().click();
  }

  async openSettings() {
    await this.page.locator('a[href="/settings"]').first().click();
  }

  async filterByTag(tag: string) {
    await this.page.locator('a.tag-pill', { hasText: tag }).first().click();
  }
}
