import { test as setup } from '@playwright/test';
import { uniqueUser } from '../../src/utils/data';
import { registerUser } from '../../src/utils/apiHelper';

setup('authenticate user', async ({ request, browser }) => {
  const user = uniqueUser();

  // Register via API
  const res = await registerUser(request, {
    email: user.email,
    password: user.password,
    username: user.username
  });

  const token = res.user.token;

  // Create a logged-in browser context
  const context = await browser.newContext({
    storageState: {
      cookies: [{
          name: 'jwt',
          value: token,
          domain: 'conduit.bondaracademy.com',
          path: '/',
          httpOnly: false,
          secure: true,
          sameSite: 'Lax',
          expires: 0
      }],
      origins: []
    }
  });

  // Save session
  await context.storageState({ path: 'storageState.json' });
  await context.close();
});
