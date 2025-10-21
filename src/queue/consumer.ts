import { Worker } from "bullmq";
import { config } from "dotenv";

config();

const worker = new Worker(
  "message-queue",
  async job => {
    console.log(`📨 Processando mensagem: ${job.data.content}`);
    await new Promise(r => setTimeout(r, 2000)); // simula processamento
    console.log(`✅ Mensagem processada: ${job.data.content}`);
  },
  {
    connection: {
      host: process.env.REDIS_HOST,
      port: Number(process.env.REDIS_PORT),
    },
  }
);

worker.on("completed", job => {
  console.log(`🎉 Job ${job.id} concluído.`);
});

worker.on("failed", (job, err) => {
  console.error(`❌ Job ${job?.id} falhou: ${err.message}`);
});
