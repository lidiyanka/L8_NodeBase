require('dotenv').config();

console.log(`Текущий режим: ${process.env.MODE}`);
console.log(` Приложение запущено в режиме: ${process.env.MODE.toUpperCase()}\n`);
