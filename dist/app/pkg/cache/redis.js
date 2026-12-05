"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedisCacheProvider = void 0;
const ioredis_1 = __importDefault(require("ioredis"));
class RedisCacheProvider {
    client;
    // setup config - general
    constructor(config) {
        this.client = new ioredis_1.default({
            host: config.host,
            port: config.port,
            password: config.password,
            lazyConnect: true,
            maxLoadingRetryTime: 3
        });
        // this.client = new Redis(config.url);
        this.client.on('error', (err) => console.log('redis server error:', err.message));
        this.client.connect()
            .catch((err) => console.log('fail to connect to redis', err.message)); // >> connect to localhost:6379
    }
    async set(key, value, ttl) {
        return this.client.set(key, value, 'EX', ttl);
    }
    async get(key) {
        return this.client.get(key);
    }
    async del(key) {
        return this.client.del(key);
    }
    async ttl(key) {
        return this.client.ttl(key); // 162
    }
}
exports.RedisCacheProvider = RedisCacheProvider;
// new RedisCacheProvider({
//     host: "127.0.0.1",
//     port: 6379,
//     password: "",
// });
