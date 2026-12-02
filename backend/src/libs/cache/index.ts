import { config } from "@/config";
import Redis from "ioredis";

export const redis = new Redis(config.REDIS_URL);

redis.on('error', (err) => {
    console.error('Redis connection error:', err)
});