import { BasePage } from './BasePage';

export class NewArticlePage extends BasePage {
  async createArticle(title: string, description: string, body: string, tags: string[]) {
    await this.page.locator('input[placeholder="Article Title"]').fill(title);
    await this.page.locator('input[placeholder="What\'s this article about?"]').fill(description);
    await this.page.locator('textarea[placeholder="Write your article (in markdown)"]').fill(body);
    if (tags.length) await this.page.locator('input[placeholder="Enter tags"]').fill(tags.join(','));
    await this.page.locator('button', { hasText: 'Publish Article' }).click();
    await this.page.locator('h1', { hasText: title }).waitFor();
  }
}
