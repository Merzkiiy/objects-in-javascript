// Завдання 3. Об'єднання об'єктів через spread
const car1 = {
  brand: 'BMW',
  model: '525i E34',
  year: 1993
};

const car2 = {
  brand: 'BMW',
  model: 'M5 E34',
  // За умовою owner має бути числом, що позначає рік випуску.
  owner: 1994
};

const car3 = { ...car1, ...car2 };
console.log('=== Завдання 3. Об’єднаний автомобіль ===');
console.log(car3);
// Спільні ключі brand і model отримують значення з car2.
