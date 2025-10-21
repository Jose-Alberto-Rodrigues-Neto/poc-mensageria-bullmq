import { Queue } from "bullmq";
import { config } from "dotenv";

config();

export const messageQueue = new Queue("message-queue", {
  connection: {
    host: process.env.REDIS_HOST,
    port: Number(process.env.REDIS_PORT),
  },
});
