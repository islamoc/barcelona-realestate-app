const redis = require('redis');

let client;

async function initRedis() {
    if (process.env.REDIS_URL) {
        try {
            client = redis.createClient({
                url: process.env.REDIS_URL
            });

            client.on('error', (err) => console.error('Redis Client Error', err));
            await client.connect();
            console.log('✅ Redis connected');
        } catch (error) {
            console.error('❌ Redis connection failed:', error.message);
            console.log('⚠️  Continuing without cache');
        }
    } else {
        console.log('⚠️  REDIS_URL not set, continuing without cache');
    }
}

async function getCachedData(key) {
    if (!client || !client.isOpen) return null;

    try {
        const data = await client.get(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Cache get error:', error);
        return null;
    }
}

async function setCachedData(key, data, expirationSeconds = 3600) {
    if (!client || !client.isOpen) return false;

    try {
        await client.setEx(key, expirationSeconds, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('Cache set error:', error);
        return false;
    }
}

async function deleteCachedData(key) {
    if (!client || !client.isOpen) return false;

    try {
        await client.del(key);
        return true;
    } catch (error) {
        console.error('Cache delete error:', error);
        return false;
    }
}

async function clearCache() {
    if (!client || !client.isOpen) return false;

    try {
        await client.flushAll();
        return true;
    } catch (error) {
        console.error('Cache clear error:', error);
        return false;
    }
}

// Initialize Redis when module loads
initRedis();

module.exports = {
    getCachedData,
    setCachedData,
    deleteCachedData,
    clearCache
};
