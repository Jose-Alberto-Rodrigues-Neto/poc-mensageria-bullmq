import { addMessageToQueue } from "./queue/producer";

async function main() {
  console.log("🚀 Iniciando envio de mensagens para a fila...");

  const totalMessages = 100; // número de mensagens para teste
  const delayMs = 100;       // tempo entre cada envio (simula fluxo contínuo)

  for (let i = 1; i <= totalMessages; i++) {
    await addMessageToQueue(`Mensagem de teste #${i}`);
    console.log(`✅ Mensagem #${i} adicionada`);
    
    // Pequeno delay para não saturar o Redis de uma vez
    await new Promise(res => setTimeout(res, delayMs));
  }

  console.log("🎉 Todas as mensagens foram enviadas para a fila!");
}

main().catch(err => {
  console.error("❌ Erro ao enviar mensagens:", err);
});
