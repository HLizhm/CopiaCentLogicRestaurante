#!/usr/bin/env node

import { Service } from 'node-windows';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const svc = new Service({
  name: 'CentLogic Printer Agent',
  description: 'Agente de impresión local para CentLogic Restaurant',
  script: path.join(__dirname, 'printer-agent.js'),
  nodeOptions: [
    '--harmony',
    '--max_old_space_size=4096'
  ],
  env: {
    name: "RESTAURANT_ID",
    value: process.env.RESTAURANT_ID || "CONFIGURAR_RESTAURANT_ID"
  }
});

svc.on('install', () => {
  console.log('✅ Servicio instalado exitosamente');
  console.log('💡 Para iniciarlo: net start "CentLogic Printer Agent"');
  console.log('💡 Para detenerlo: net stop "CentLogic Printer Agent"');
  console.log('💡 Para desinstalarlo: npm run uninstall-service');
});

svc.on('alreadyinstalled', () => {
  console.log('⚠️ El servicio ya está instalado');
});

svc.on('error', (err) => {
  console.error('❌ Error instalando servicio:', err);
});

if (process.platform === 'win32') {
  import('is-admin').then(isAdmin => {
    if (!isAdmin.default()) {
      console.error('❌ Este script debe ejecutarse como Administrador');
      process.exit(1);
    }
    
    console.log('🔧 Instalando servicio de Windows...');
    svc.install();
  });
} else {
  console.error('❌ Este instalador solo funciona en Windows');
  process.exit(1);
}
