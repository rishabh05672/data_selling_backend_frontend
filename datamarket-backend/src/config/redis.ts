import Redis from 'ioredis';
import { config } from './index';

// Create a Redis instance
export const redis = new Redis(config.REDIS_URL, {
  maxRetriesPerRequest: 3,
});

redis.on('connect', () => {
  console.log('✅ Redis client connected successfully');
});

redis.on('error', (err) => {
  console.error('❌ Redis connect error', err);
});

export default redis;
