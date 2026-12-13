import Redis from "ioredis";


const client = new Redis({
  host: process.env.REDIS_HOST || "localhost",
  port: 6379,
});

export default client