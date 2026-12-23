// Завдання 4. Додавання та видалення властивостей
const person = {
  firstName: 'Софія',
  lastName: 'Коваль',
  age: 19
};

person.email = 'sofia@example.com';
delete person.age;

console.log('=== Завдання 4. Оновлена особа ===');
console.log(person);
