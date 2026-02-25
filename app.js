fs = require('fs');

const data = fs.readFileSync('./data.txt')
// прочитать и вывести приложения 
console.log(data.toString());
// преобразовали в читаемую строку и прочитали файл

