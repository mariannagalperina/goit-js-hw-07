function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const changeColorBtn = document.querySelector('.change-color');
const colorSpan = document.querySelector('.color');
// Отслеживаем нажатие кнопки
changeColorBtn.addEventListener('click', () => {
  // Получаем случайный цвет
  const color = getRandomHexColor();
  // Изменяем цвет фона страницы
  document.body.style.backgroundColor = color;
  // Выводим название цвета в span
  colorSpan.textContent = color;
});
