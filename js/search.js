const input = document.querySelector('.search_input');   // поле поиска
const cards = document.querySelectorAll('.card');        // все карточки
const message = document.querySelector('.catalog_empty');

function normalize(text) {
  return text.toLowerCase().replace(/ё/g, 'е').trim();
}

input.addEventListener('input', function () {
  const query = normalize(input.value);
  let found = 0;

  // 4. Проверяем каждую карточку
  cards.forEach(function (card) {
    const name = normalize(card.querySelector('.card_name').textContent);

    if (name.includes(query)) {
      card.style.display = '';        // показать (возвращаем стиль из CSS)
      found++;
    } else {
      card.style.display = 'none';    // скрыть
    }
  });

  // 5. Если ничего не нашлось, показываем сообщение
  message.hidden = found > 0;
});