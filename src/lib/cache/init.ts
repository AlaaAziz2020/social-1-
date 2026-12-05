import { RedisCacheProvider } from "../../app/pkg/cache/redis";
import { env } from "../config/env.js";

export const cacheProvider = new RedisCacheProvider({
    host: env.redis.host,
    port: env.redis.port,
    password: env.redis.password || ''
});