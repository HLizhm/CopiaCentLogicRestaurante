#!/usr/bin/env node

import { createInterface } from 'readline';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rl = createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

async function main() {
  console.log('🎯 CentLogic Printer Agent - Configuración\n');

  try {
    const restaurantId = await question('🏢 Restaurant ID: ');
    if (!restaurantId.trim()) {
      console.error('❌ Restaurant ID es obligatorio');
      process.exit(1);
    }

    const isProd = (await question('🏭 ¿Producción? (s/N): ')).toLowerCase() === 's';
    
    let serverUrl;
    if (isProd) {
      serverUrl = await question('🔗 URL servidor (wss://tu-app.onrender.com/ws/printer): ') || 'wss://your-app.onrender.com/ws/printer';
    } else {
      serverUrl = 'ws://localhost:5000/ws/printer';
    }

    const apiKey = await question('🔑 API Key: ') || 'devprinterkey';

    console.log('\n🖨️ Tipos de impresora:');
    console.log('  1) Sistema (por defecto)');
    console.log('  2) Red (TCP/IP)');
    console.log('  3) Serial/USB');
    console.log('  4) Cloud/HTTP');
    
    const typeNum = parseInt(await question('¿Tipo? [1]: ')) || 1;
    
    let envContent = `RESTAURANT_ID=${restaurantId.trim()}
PRINTER_API_KEY=${apiKey}
CENTLOGIC_SERVER_URL=${serverUrl}
NODE_ENV=${isProd ? 'production' : 'development'}
`;

    switch (typeNum) {
      case 2:
        const ip = await question('🌐 IP impresora: ');
        const port = await question('🔌 Puerto [9100]: ') || '9100';
        envContent += `PRINTER_TYPE=network
PRINTER_IP=${ip}
PRINTER_PORT=${port}
`;
        break;
      case 3:
        const serialPort = await question('🔌 Puerto serial (COM3, /dev/ttyUSB0): ');
        const baud = await question('📡 Velocidad [9600]: ') || '9600';
        envContent += `PRINTER_TYPE=serial
PRINTER_PORT=${serialPort}
PRINTER_BAUD=${baud}
`;
        break;
      case 4:
        const endpoint = await question('🌐 URL del servicio: ');
        const cloudKey = await question('🔑 API Key servicio: ');
        envContent += `PRINTER_TYPE=cloud
PRINTER_ENDPOINT=${endpoint}
PRINTER_CLOUD_KEY=${cloudKey}
`;
        break;
      default:
        const printerName = await question('🖨️ Nombre impresora (opcional): ');
        envContent += `PRINTER_TYPE=system
${printerName ? `PRINTER_NAME=${printerName}` : '# PRINTER_NAME='}
`;
    }

    await fs.writeFile(path.join(__dirname, '.env'), envContent);
    
    console.log('\n✅ Configuración guardada en .env');
    console.log('🚀 Ejecuta: npm start');

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  } finally {
    rl.close();
  }
}

try {
  await fs.access(path.join(__dirname, '.env'));
  const overwrite = await question('⚠️ ¿Sobrescribir .env existente? (s/N): ');
  if (overwrite.toLowerCase() !== 's') {
    console.log('📋 Cancelado');
    process.exit(0);
  }
} catch (error) {
  // Archivo no existe, continuar
}

await main();
