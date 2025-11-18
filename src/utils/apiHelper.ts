import { APIRequestContext } from '@playwright/test';

export async function registerUser(request: APIRequestContext, user: { email: string; password: string; username: string }) {
  const resp = await request.post('/api/users', {
    data: { user }
  });
  return await resp.json();
}

export async function createArticleViaAPI(request: APIRequestContext, token: string, article: { title: string; description: string; body: string; tagList?: string[] }) {
  const resp = await request.post('/api/articles', {
    headers: { Authorization: `Token ${token}` },
    data: { article }
  });
  return await resp.json();
}
