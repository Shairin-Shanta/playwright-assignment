import { BasePage } from './BasePage';

export class ArticlePage extends BasePage {
  async editArticle() {
    await this.page.locator('a', { hasText: 'Edit Article' }).click();
  }

  async deleteArticle() {
    await this.page.locator('button', { hasText: 'Delete Article' }).click();
  }

  async getTitle() {
    return this.page.locator('h1').textContent();
  }
}
