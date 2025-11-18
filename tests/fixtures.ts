import { test as base } from '@playwright/test';
import { uniqueUser } from '../src/utils/data';
import { registerUser } from '../src/utils/apiHelper';

export const test = base.extend<{ authToken: string }>({
  authToken: async ({ request }, use) => {
    const user = uniqueUser();
    const res = await registerUser(request, { email: user.email, password: user.password, username: user.username });
    const token = res?.user?.token;
    await use(token);
  }
});

export { expect } from '@playwright/test';
