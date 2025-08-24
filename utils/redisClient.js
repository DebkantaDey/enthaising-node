const { createClient } = require("redis")
require('dotenv').config();


const redisClient = createClient({
  url: process.env.REDIS_URL || "redis://localhost:6379",
});

redisClient.on("error", (err) => console.error("Redis Error", err));

const connectRedis = async () => {
  if (!redisClient.isOpen) {
    await redisClient.connect();
    console.log("Redis Connected");
  }
};

const cache = {
  get: async (key) => {
    const data = await redisClient.get(key);
    return data ? JSON.parse(data) : null;
  },

  set: async (key, value, expiry = 3600) => {
    await redisClient.setEx(key, expiry, JSON.stringify(value));
  },
};

module.exports = { connectRedis, cache };
