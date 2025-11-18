import { test, expect } from './fixtures';
import { SettingsPage } from '../src/pages/SettingsPage';

test('Update user settings', async ({ page, authToken }) => {
  await page.goto('/settings');
  const settings = new SettingsPage(page);
  await settings.updateSettings({ bio: 'Updated bio from Playwright test', username: `qa_user_updated` });
  await expect(page.locator('a.nav-link', { hasText: 'Settings' })).toBeVisible();
});
