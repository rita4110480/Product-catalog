import { getProducts } from './products-api.js';

const productsList = document.querySelector('.js-products');
const message = document.querySelector('.js-message');

export function renderProducts(products) {
  if (products.length === 0) {
    productsList.innerHTML = '';
    message.textContent = 'Товарів не знайдено';
    return;
  }

  const markup = products.map(({ id, title, category, price, thumbnail }) => {
    return `
      <li class="product-card">
        <img src="${thumbnail}" alt="${title}" />
        <h2>${title}</h2>
        <p>Категорія: ${category}</p>
        <p>Ціна: $${price}</p>
        <button class="js-details" type="button" data-id="${id}">
          Детальніше
        </button>
      </li>
    `;
  }).join('');

  productsList.innerHTML = markup;

}



async function loadInitialProducts() {
  try {
    const products = await getProducts();
    renderProducts(products);
  } catch(error) {
    console.error(error);
  }

}
loadInitialProducts();


