const { loadData } = require('./modules/dataLoader.js');
const { sortStringsIgnoreSpaces } = require('./modules/sortStrings.js');
const fsModule = require('./modules/fileSystem.js');

async function main() {
  console.log('Использование кастомных модулей');
  
  console.log('Загрузка пользователей с JSONPlaceholder...');
  const result = await loadData('https://jsonplaceholder.typicode.com/users');
  
  if (result.error) {
    console.error(`Ошибка: ${result.error}`);
    return;
  }
  
  const users = result.data;
  console.log(`Загружено ${users.length} пользователей\n`);
  
  console.log('Сортировка пользователей по именам...');
  const userNames = users.map(u => u.name);
  const sortedNames = sortStringsIgnoreSpaces(userNames);
  console.log(` Пользователи отсортированы\n`);
  
  console.log(' Создание папки users...');
  fsModule.createDirSync('./users');
  
  console.log(' Запись данных в файлы...\n');
  
  const names = users.map(u => u.name).join('\n');
  const emails = users.map(u => u.email).join('\n');
  
  fsModule.writeFileSync('./users/names.txt', names);
  fsModule.writeFileSync('./users/emails.txt', emails);
  }

main().catch(console.error);
