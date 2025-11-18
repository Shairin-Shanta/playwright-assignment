import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  async goto() {
    await this.page.goto('/login');
  }

  async login(email: string, password: string) {
    await this.page.locator('input[type="email"]').fill(email);
    await this.page.locator('input[type="password"]').fill(password);
    await this.page.locator('button[type="submit"]', { hasText: 'Sign in' }).click();
    await this.page.locator('a.nav-link', { hasText: 'Your Feed' }).first().waitFor({ state: 'visible' });
  }
}
