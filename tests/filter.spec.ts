import { test, expect } from './fixtures';
import { HomePage } from '../src/pages/HomePage';
import { uniqueArticleData } from '../src/utils/data';

test('Filter articles by tag', async ({ page, request, authToken }) => {
  const data = uniqueArticleData();
  await request.post('/api/articles', { headers: { Authorization: `Token ${authToken}` }, data: { article: data } });
  await page.goto('/');
  const home = new HomePage(page);
  await home.filterByTag(data.tagList![0]);
  await expect(page.locator('.article-preview')).toContainText(data.title.slice(0, 10));
});
