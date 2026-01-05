const fs = require('fs');
const path = require('path');


// 1. Запись в файл (синхронно)
function writeFileSync(filePath, content) {
  try {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Файл записан: ${filePath}`);
  } catch (error) {
    console.error(`Ошибка записи: ${error.message}`);
  }
}

// 2. Чтение из файла (синхронно)
function readFileSync(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    console.log(`Файл прочитан: ${filePath}`);
    return content;
  } catch (error) {
    console.error(`Ошибка чтения: ${error.message}`);
    return null;
  }
}

// 3. Обновление 
function updateFileSync(filePath, newContent) {
  try {
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log(`Файл обновлен: ${filePath}`);
  } catch (error) {
    console.error(`Ошибка обновления: ${error.message}`);
  }
}

// 4. Очистка
function clearFileSync(filePath) {
  try {
    fs.writeFileSync(filePath, '', 'utf8');
    console.log(` Файл очищен: ${filePath}`);
  } catch (error) {
    console.error(` Ошибка очистки: ${error.message}`);
  }
}

// 5. Удаление (цифры и большие буквы)
function cleanFileSync(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    content = content.replace(/\d/g, '');
    content = content.toLowerCase();
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Файл очищен : ${filePath}`);
  } catch (error) {
    console.error(` Ошибка: ${error.message}`);
  }
}

// 6. Копирование 
function copyFileSync(sourcePath, destPath) {
  try {
    fs.copyFileSync(sourcePath, destPath);
    console.log(`Файл скопирован: ${sourcePath} → ${destPath}`);
  } catch (error) {
    console.error(` Ошибка копирования: ${error.message}`);
  }
}

// 7. Создание папки
function createDirSync(dirPath) {
  try {
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
      console.log(`Папка создана: ${dirPath}`);
    } else {
      console.log(`Папка уже существует: ${dirPath}`);
    }
  } catch (error) {
    console.error(` Ошибка создания папки: ${error.message}`);
  }
}

// 8. Удаление папки
function removeDirSync(dirPath) {
  try {
    if (fs.existsSync(dirPath)) {
      fs.rmSync(dirPath, { recursive: true, force: true });
      console.log(`Папка удалена: ${dirPath}`);
    } else {
      console.log(`Папка не существует: ${dirPath}`);
    }
  } catch (error) {
    console.error(` Ошибка удаления папки: ${error.message}`);
  }
}

// 9. Получить все файлы в проекте
function getAllFilesSync(dirPath = '.') {
  const files = [];
  const exclude = ['node_modules', '.git', '.env', 'package-lock.json', '.gitignore'];

  function walk(currentPath) {
    try {
      const items = fs.readdirSync(currentPath);
      
      items.forEach((item) => {
        if (exclude.includes(item)) return;
        
        const fullPath = path.join(currentPath, item);
        const stat = fs.statSync(fullPath);
        
        if (stat.isFile()) {
          files.push(fullPath);
        } else if (stat.isDirectory()) {
          walk(fullPath);
        }
      });
    } catch (error) {
      console.error(` Ошибка: ${error.message}`);
    }
  }

  walk(dirPath);
  return files;
}

// 10. Удалить все файлы в проекте
function cleanProjectSync() {
  const files = getAllFilesSync('.');
  const exclude = ['node_modules', '.git', 'package.json', 'package-lock.json', '.gitignore'];

  files.forEach((file) => {
    const shouldExclude = exclude.some((e) => file.includes(e));
    
    if (!shouldExclude) {
      try {
        fs.unlinkSync(file);
        console.log(`Удален файл: ${file}`);
      } catch (error) {
        console.error(` Ошибка удаления: ${error.message}`);
      }
    }
  });
}

// АСИНХРОННЫЕ ФУНКЦИИ

// 1. Запись в файл 
function writeFileAsync(filePath, content) {
  return new Promise((resolve, reject) => {
    fs.writeFile(filePath, content, 'utf8', (error) => {
      if (error) {
        console.error(` Ошибка записи: ${error.message}`);
        reject(error);
      } else {
        console.log(`Файл записан: ${filePath}`);
        resolve();
      }
    });
  });
}

// 2. Чтение из файла 
function readFileAsync(filePath) {
  return new Promise((resolve, reject) => {
    fs.readFile(filePath, 'utf8', (error, data) => {
      if (error) {
        console.error(` Ошибка чтения: ${error.message}`);
        reject(error);
      } else {
        console.log(` Файл прочитан: ${filePath}`);
        resolve(data);
      }
    });
  });
}

// 3. Обновление
function updateFileAsync(filePath, newContent) {
  return new Promise((resolve, reject) => {
    fs.writeFile(filePath, newContent, 'utf8', (error) => {
      if (error) {
        reject(error);
      } else {
        console.log(`Файл обновлен: ${filePath}`);
        resolve();
      }
    });
  });
}

// 4. Очистка 
function clearFileAsync(filePath) {
  return new Promise((resolve, reject) => {
    fs.writeFile(filePath, '', 'utf8', (error) => {
      if (error) {
        reject(error);
      } else {
        console.log(`Файл очищен: ${filePath}`);
        resolve();
      }
    });
  });
}

// 5. Удаление цифр и тп
function cleanFileAsync(filePath) {
  return new Promise((resolve, reject) => {
    fs.readFile(filePath, 'utf8', (error, content) => {
      if (error) {
        reject(error);
        return;
      }
      
      content = content.replace(/\d/g, '').toLowerCase();
      
      fs.writeFile(filePath, content, 'utf8', (writeError) => {
        if (writeError) {
          reject(writeError);
        } else {
          console.log(`Файл очищен от шума: ${filePath}`);
          resolve();
        }
      });
    });
  });
}

// 6. Копирование 
function copyFileAsync(sourcePath, destPath) {
  return new Promise((resolve, reject) => {
    fs.copyFile(sourcePath, destPath, (error) => {
      if (error) {
        reject(error);
      } else {
        console.log(` Файл скопирован: ${sourcePath} → ${destPath}`);
        resolve();
      }
    });
  });
}

// 7. Создание папки 
function createDirAsync(dirPath) {
  return new Promise((resolve, reject) => {
    fs.mkdir(dirPath, { recursive: true }, (error) => {
      if (error) {
        reject(error);
      } else {
        console.log(` Папка создана: ${dirPath}`);
        resolve();
      }
    });
  });
}

// 8. Удаление 
function removeDirAsync(dirPath) {
  return new Promise((resolve, reject) => {
    fs.rm(dirPath, { recursive: true, force: true }, (error) => {
      if (error) {
        reject(error);
      } else {
        console.log(` Папка удалена: ${dirPath}`);
        resolve();
      }
    });
  });
}

// 9. Получить все файлы (асинхронно)
function getAllFilesAsync(dirPath = '.') {
  return new Promise((resolve, reject) => {
    const files = [];
    const exclude = ['node_modules', '.git', '.env', 'package-lock.json', '.gitignore'];

    async function walk(currentPath) {
      try {
        const items = await fs.promises.readdir(currentPath);
        
        for (const item of items) {
          if (exclude.includes(item)) continue;
          
          const fullPath = path.join(currentPath, item);
          const stat = await fs.promises.stat(fullPath);
          
          if (stat.isFile()) {
            files.push(fullPath);
          } else if (stat.isDirectory()) {
            await walk(fullPath);
          }
        }
        
        resolve(files);
      } catch (error) {
        reject(error);
      }
    }

    walk(dirPath);
  });
}

// 10. Удалить все файлы
function cleanProjectAsync() {
  return new Promise(async (resolve, reject) => {
    try {
      const files = await getAllFilesAsync('.');
      const exclude = ['node_modules', '.git', 'package.json', 'package-lock.json', '.gitignore'];

      for (const file of files) {
        const shouldExclude = exclude.some((e) => file.includes(e));
        
        if (!shouldExclude) {
          try {
            await fs.promises.unlink(file);
            console.log(` Удален файл: ${file}`);
          } catch (error) {
            console.error(` Ошибка удаления: ${error.message}`);
          }
        }
      }
      
      resolve();
    } catch (error) {
      reject(error);
    }
  });
}

module.exports = {
  writeFileSync,
  readFileSync,
  updateFileSync,
  clearFileSync,
  cleanFileSync,
  copyFileSync,
  createDirSync,
  removeDirSync,
  getAllFilesSync,
  cleanProjectSync,
  
  writeFileAsync,
  readFileAsync,
  updateFileAsync,
  clearFileAsync,
  cleanFileAsync,
  copyFileAsync,
  createDirAsync,
  removeDirAsync,
  getAllFilesAsync,
  cleanProjectAsync
};
