const fs = require('fs');
const path = require('path');

const FILE_PATH = path.join(__dirname, '../data/todos.json');

function readTodos() {
  if (!fs.existsSync(FILE_PATH)) {
    fs.writeFileSync(FILE_PATH, JSON.stringify([]));
  }
  const data = fs.readFileSync(FILE_PATH, 'utf-8');
  return JSON.parse(data);
}

function writeTodos(todos) {
  fs.writeFileSync(FILE_PATH, JSON.stringify(todos, null, 2));
}

module.exports = { readTodos, writeTodos };
