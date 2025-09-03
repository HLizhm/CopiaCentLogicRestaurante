#!/usr/bin/env node

// CentLogic Restaurant - Script de Docker Management

import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs/promises';

const execAsync = promisify(exec);

const COMMANDS = {
  'start': {
    description: 'Iniciar aplicación completa (backend + frontend)',
    command: 'docker-compose up -d'
  },
  'start-dev': {
    description: 'Iniciar aplicación completa con agente de impresión para desarrollo',
    command: 'docker-compose -f docker-compose.dev.yml up -d'
  },
  'stop': {
    description: 'Detener todos los servicios',
    command: 'docker-compose down'
  },
  'restart': {
    description: 'Reiniciar todos los servicios',
    command: 'docker-compose restart'
  },
  'logs': {
    description: 'Ver logs de todos los servicios',
    command: 'docker-compose logs -f'
  },
  'logs-backend': {
    description: 'Ver logs del backend',
    command: 'docker-compose logs -f backend'
  },
  'logs-frontend': {
    description: 'Ver logs del frontend',
    command: 'docker-compose logs -f frontend'
  },
  'logs-printer': {
    description: 'Ver logs del agente de impresión',
    command: 'docker-compose -f docker-compose.dev.yml logs -f printer-agent'
  },
  'build': {
    description: 'Construir todas las imágenes',
    command: 'docker-compose build'
  },
  'clean': {
    description: 'Limpiar contenedores, volúmenes e imágenes no utilizados',
    command: 'docker system prune -f && docker volume prune -f'
  },
  'reset': {
    description: 'Resetear completamente el proyecto (CUIDADO: elimina datos)',
    command: 'docker-compose down -v && docker system prune -f'
  },
  'status': {
    description: 'Ver estado de todos los contenedores',
    command: 'docker-compose ps'
  },
  'shell-backend': {
    description: 'Acceder al shell del backend',
    command: 'docker-compose exec backend sh'
  },
  'shell-frontend': {
    description: 'Acceder al shell del frontend',
    command: 'docker-compose exec frontend sh'
  },
  'mongo': {
    description: 'Conectar a MongoDB',
    command: 'docker-compose exec mongodb mongosh centlogic_restaurant'
  }
};

async function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  if (!command || command === 'help' || command === '--help') {
    showHelp();
    return;
  }

  if (!COMMANDS[command]) {
    console.error(`❌ Comando desconocido: ${command}`);
    console.log('\n💡 Comandos disponibles:');
    showHelp();
    process.exit(1);
  }

  const { description, command: dockerCommand } = COMMANDS[command];
  
  console.log(`🚀 ${description}...`);
  console.log(`📋 Ejecutando: ${dockerCommand}\n`);

  try {
    const { stdout, stderr } = await execAsync(dockerCommand);
    
    if (stdout) {
      console.log(stdout);
    }
    
    if (stderr) {
      console.error(stderr);
    }

    // Mostrar información útil después de algunos comandos
    if (command === 'start' || command === 'start-dev') {
      console.log('\n✅ Aplicación iniciada!');
      console.log('🌐 Frontend: http://localhost:3000');
      console.log('🔧 Backend API: http://localhost:5000');
      console.log('🏥 Health Check: http://localhost:5000/health');
      console.log('📊 Swagger Docs: http://localhost:5000/api-docs');
      
      if (command === 'start-dev') {
        console.log('🖨️ Agente de impresión: Incluido para testing');
      }
    }

  } catch (error) {
    console.error(`❌ Error ejecutando comando: ${error.message}`);
    process.exit(1);
  }
}

function showHelp() {
  console.log('🏪 CentLogic Restaurant - Docker Management\n');
  
  Object.entries(COMMANDS).forEach(([cmd, { description }]) => {
    console.log(`  ${cmd.padEnd(15)} - ${description}`);
  });
  
  console.log('\n📖 Ejemplos de uso:');
  console.log('  node docker.js start        # Iniciar aplicación');
  console.log('  node docker.js start-dev    # Iniciar con agente de impresión');
  console.log('  node docker.js logs-backend # Ver logs del backend');
  console.log('  node docker.js stop         # Detener aplicación');
}

main().catch(console.error);
