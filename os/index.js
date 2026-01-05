const os = require('os');
require('dotenv').config();

// информация об ОС
function getSystemInfo() {
  console.log('Информация ОС');
  console.log(`Платформа: ${os.platform()}`);
  
  const freeMemGB = os.freemem() / 1024 / 1024 / 1024;
  console.log(`Свободная память: ${freeMemGB.toFixed(2)} GB`);
  
  console.log(`Главная директория: ${os.homedir()}`);
  console.log(`Имя компьютера: ${os.hostname()}`);
  
  const interfaces = os.networkInterfaces();
  console.log(`Сетевые интерфейсы:`);
  Object.keys(interfaces).forEach(name => {
    if (interfaces[name][0]) {
      console.log(`  ${name}: ${interfaces[name][0].address}`);
    }
  });
}

// есть ли свободной памяти больше 4GB
function checkMemory() {
  const freeMemGB = os.freemem() / 1024 / 1024 / 1024;
  const hasEnoughMemory = freeMemGB > 4;
  
  console.log(`\nСвободная память: ${freeMemGB.toFixed(2)} GB`);
  
  if (hasEnoughMemory) {
    console.log(`Памяти достаточно`);
  } else {
    console.log(`Памяти недостаточно `);
  }
  
  return hasEnoughMemory;
}

// показ информации если режим разрешает
function getSystemInfoIfAllowed() {
  const mode = process.env.MODE;
  
  if (mode === 'admin' || mode === 'user') {
    console.log(` Режим "${mode}" разрешает доступ`);
    getSystemInfo();
  } else {
    console.log(` Режим "${mode}" НЕ разрешает доступ`);
  }
}

module.exports = {
  getSystemInfo,
  checkMemory,
  getSystemInfoIfAllowed
};
