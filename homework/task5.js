// Завдання 5. Масив об'єктів, for...of та деструктуризація
const users = [
  { name: 'Максим', email: 'maksym@example.com', age: 18 },
  { name: 'Софія', email: 'sofia@example.com', age: 19 },
  { name: 'Андрій', email: 'andrii@example.com', age: 20 }
];

console.log('=== Завдання 5. Користувачі ===');
for (const { name, email, age } of users) {
  console.log(`Ім’я: ${name}; email: ${email}; вік: ${age}`);
}
