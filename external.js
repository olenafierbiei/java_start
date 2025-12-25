// Зовнішній JavaScript
function externalFunction() {
  alert('Привіт з Зовнішнього JS!');
}

// Виклик функції при завантаженні сторінки
window.onload = function () {
  externalFunction();
}

// 1. Привітання користувача
const userName = prompt("Як вас звати?");
alert(`Привіт, ${userName}!`);

// 2. Розрахунок віку
const CURRENT_YEAR = 2025; // Поточний рік як константа
const birthYear = prompt("Вкажіть ваш рік народження:");

// Перетворюємо рядок у число та рахуємо різницю
const age = CURRENT_YEAR - Number(birthYear);
alert(`Ваш вік: ${age}`);

// 3. Периметр квадрата
const sideLength = prompt("Введіть довжину сторони квадрата:");

// Формула периметра: P = 4 * a
const perimeter = 4 * Number(sideLength);
alert(`Периметр вашого квадрата дорівнює: ${perimeter}`);

// 1. Площа кола
const radius = prompt("Введіть радіус кола:");
// Формула: S = π * r²
const area = Math.PI * Math.pow(Number(radius), 2);
alert(`Площа кола становить: ${area.toFixed(2)}`);
// toFixed(2) округлює до 2 знаків після коми

// 2. Розрахунок необхідної швидкості
const distance = prompt("Яка відстань між містами (км)?");
const time = prompt("За скільки годин ви хочете дістатися?");
// Формула: V = S / t
const speed = Number(distance) / Number(time);
alert(`Вам потрібно рухатися зі швидкістю: ${speed.toFixed(1)} км/год`);

// 3. Конвертор валют
const USD_TO_EUR = 0.95; // Курс євро як константа
const dollars = prompt("Введіть суму в доларах (USD):");
const euros = Number(dollars) * USD_TO_EUR;
alert(`Ви отримаєте: ${euros.toFixed(2)} EUR`);