import { v4 as uuidv4 } from 'uuid';

export function uniqueArticleData() {
  const id = uuidv4().slice(0, 8);
  return {
    title: `Playwright Article ${id}`,
    description: `Description ${id}`,
    body: `Article body content generated at ${new Date().toISOString()} - ${id}`,
    tagList: [`tag-${id}`]
  };
}

export function uniqueUser() {
  const id = uuidv4().slice(0, 6);
  return {
    username: `qa_user_${id}`,
    email: `qa_user_${id}@example.com`,
    password: `Password!23${id}`
  };
}
