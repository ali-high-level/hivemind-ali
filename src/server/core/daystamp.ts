import { redis } from '@devvit/web/server';

const KEY = 'hive:lastPostDay';

export const today = () => new Date().toISOString().slice(0, 10);

export const getLastPostDay = () => redis.get(KEY);

export const markPostedToday = async () => {
  await redis.set(KEY, today());
};
