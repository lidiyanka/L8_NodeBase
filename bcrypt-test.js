const bcrypt = require('bcrypt');

async function testBcrypt() {
  const passwords = Array(13).fill('MySecurePassword123');
  const saltRounds = 10;
  
  console.log('Тестирование bcrypt ');
  
  const times = [];
  
  for (let i = 0; i < passwords.length; i++) {
    const startTime = Date.now();
    const hashedPassword = await bcrypt.hash(passwords[i], saltRounds);
    const endTime = Date.now();
    const duration = endTime - startTime;
    
    times.push(duration);
    console.log(`Пароль ${String(i + 1).padStart(2, '0')}: ${duration}ms`);
  }
  
  const avgTime = (times.reduce((a, b) => a + b, 0) / times.length).toFixed(2);
  const minTime = Math.min(...times);
  const maxTime = Math.max(...times);
  
  console.log(`Среднее время: ${avgTime}ms`);
  console.log(`Минимальное время: ${minTime}ms`);
  console.log(`Максимальное время: ${maxTime}ms`);
  
}

testBcrypt().catch(console.error);
