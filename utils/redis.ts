import { Redis } from "@upstash/redis";

let client: Redis | undefined;

export function getRedisClient(): Redis {
    if (client) return client;

    const url = process.env.UPSTASH_REDIS_REST_URL;
    const token = process.env.UPSTASH_REDIS_REST_TOKEN;
    if (!url || !token) {
        throw new Error(
            "UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN must be set",
        );
    }

    client = new Redis({ url, token, automaticDeserialization: false });
    return client;
}
