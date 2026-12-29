import { getProducts } from './products-api.js';
import { renderProducts } from './render-products.js';

const filters = document.querySelector('.js-filters');
const filterInputs = document.querySelectorAll('.js-filters input');
const message = document.querySelector('.js-message');


filters.addEventListener('change', onFilterChange);

async function onFilterChange(event) {
  const category = event.target.value;
  message.textContent = '';

  filterInputs.forEach(input => {
    input.disabled = true;
  });

  try {
    const products = await getProducts(category);
    renderProducts(products);
  } catch (error) {
    message.textContent = 'Не вдалося завантажити товари.';
  } finally {
    filterInputs.forEach(input => {
      input.disabled = false;
    });
  }

}
