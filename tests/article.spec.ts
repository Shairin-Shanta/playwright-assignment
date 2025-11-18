import { test, expect } from './fixtures';
import { HomePage } from '../src/pages/HomePage';
import { NewArticlePage } from '../src/pages/NewArticlePage';
import { ArticlePage } from '../src/pages/ArticlePage';
import { uniqueArticleData } from '../src/utils/data';

test('Create new article - UI', async ({ page, authToken }) => {
  const home = new HomePage(page);
  await home.goto();
  await home.clickNewArticle();
  const newArticle = new NewArticlePage(page);
  const data = uniqueArticleData();
  await newArticle.createArticle(data.title, data.description, data.body, data.tagList);
  await expect(page.locator('h1')).toHaveText(data.title);
  await expect(page.locator('div.article-content')).toContainText(data.body.slice(0, 20));
});

test('Create article - negative (empty title)', async ({ page }) => {
  await page.goto('/');
  await page.locator('a[href="/editor"]').click();
  await page.locator('input[placeholder="Article Title"]').fill('');
  await page.locator('input[placeholder="What\'s this article about?"]').fill('desc');
  await page.locator('textarea[placeholder="Write your article (in markdown)"]').fill('body');
  await page.locator('button', { hasText: 'Publish Article' }).click();
  await expect(page).toHaveURL(/editor/);
});

test('Edit and Delete article (API precondition)', async ({ page, request, authToken }) => {
  const articleData = uniqueArticleData();
  const createResp = await request.post('/api/articles', {
    headers: { Authorization: `Token ${authToken}` },
    data: { article: articleData }
  });
  const created = await createResp.json();
  const slug = created.article.slug;
  await page.goto(`/article/${slug}`);
  const article = new ArticlePage(page);
  await expect(page.locator('h1')).toHaveText(articleData.title);
  await article.editArticle();
  const newTitle = articleData.title + ' EDITED';
  await page.locator('input[placeholder="Article Title"]').fill(newTitle);
  await page.locator('button', { hasText: 'Publish Article' }).click();
  await expect(page.locator('h1')).toHaveText(newTitle);
  await article.deleteArticle();
  await expect(page).toHaveURL('/');
});
