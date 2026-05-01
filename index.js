import inquirer from "inquirer";
import qr from "qr-image";
import fs from "fs";

/**
 * Função principal da aplicação:
 * - Solicita ao usuário uma URL
 * - Gera um QR Code com base na entrada
 * - Salva o QR Code como imagem PNG
 * - Armazena a URL original em um arquivo de texto
 */

async function main() {
  try {
    // Solicita ao usuário que digite uma URL
    const answer = await inquirer.prompt({
      type: "input",
      name: "url",
      message: "Digite a URL:",
    });

    // Gera o QR Code como um stream de imagem PNG
    const qrCode = qr.image(answer.url, { type: "png" });

    // Cria um stream de escrita e salva a imagem do QR Code
    qrCode.pipe(fs.createWriteStream("qr_code.png"));

    // Salva a URL informada em um arquivo de texto
    fs.writeFile("qr_code.txt", answer.url, (err) => {
      if (err) throw err;

      // Mensagem de confirmação após criação dos arquivos
      console.log("✅ QR Code criado com sucesso!");
    });
  } catch (error) {
    // Tratamento de erros
    console.error("❌ Erro:", error);
  }
}

main();
