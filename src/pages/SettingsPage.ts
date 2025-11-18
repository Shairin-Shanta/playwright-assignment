import { BasePage } from './BasePage';

export class SettingsPage extends BasePage {
  async goto() {
    await this.page.goto('/settings');
  }

  async updateSettings({ bio, image, username }: { bio?: string; image?: string; username?: string }) {
    if (image) await this.page.locator('input[placeholder="URL of profile picture"]').fill(image);
    if (username) await this.page.locator('input[placeholder="Your username"]').fill(username);
    if (bio) await this.page.locator('textarea[placeholder="Short bio about you"]').fill(bio);
    await this.page.locator('button', { hasText: 'Update Settings' }).click();
  }
}
