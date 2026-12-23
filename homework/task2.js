// Завдання 2. Деструктуризація об'єкта
// year — рядок, як зазначено в умові; використовуємо рік видання.
const book = {
  title: 'Мистецтво перегонів під дощем',
  author: 'Гарт Стайн',
  year: '2008'
};

const { title, author } = book;
console.log('=== Завдання 2. Книга ===');
console.log('Назва:', title);
console.log('Автор:', author);
