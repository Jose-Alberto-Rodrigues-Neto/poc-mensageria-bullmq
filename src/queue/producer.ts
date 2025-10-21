import { messageQueue } from "./queue";

export async function addMessageToQueue(content: string) {
  await messageQueue.add("new-message", { content });
  console.log(`✅ Mensagem adicionada à fila: ${content}`);
}
