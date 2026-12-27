import { getProducts } from './products-api.js';
import { renderProducts } from './render-products.js';

const filters = document.querySelector('.js-filters');
const filterInputs = document.querySelectorAll('.js-filters input');
const message = document.querySelector('.js-message');

// Додайте обробник події change на filters.

async function onFilterChange(event) {
  // Отримайте вибрану категорію.
  // Заблокуйте радіокнопки.
  // Отримайте товари й викличте renderProducts().
  // Покажіть помилку в message.
  // У finally знову активуйте радіокнопки.
}
