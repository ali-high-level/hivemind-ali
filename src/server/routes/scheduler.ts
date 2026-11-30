import { Hono } from 'hono';
import { createPost } from '../core/post';
import { getLastPostDay, markPostedToday, today } from '../core/daystamp';

export const scheduler = new Hono();

scheduler.post('/daily-post', async (c) => {
  try {
    const last = await getLastPostDay();
    if (!last) {
      await markPostedToday();
      console.log('Daily check: first run, marked today as done');
      return c.json({ status: 'ok' }, 200);
    }
    if (last === today()) {
      return c.json({ status: 'ok' }, 200);
    }
    const post = await createPost();
    console.log(`Daily post created: ${post.id}`);
    return c.json({ status: 'ok' }, 200);
  } catch (error) {
    console.error(`Daily post failed: ${error}`);
    return c.json({ status: 'error', message: String(error) }, 500);
  }
});
