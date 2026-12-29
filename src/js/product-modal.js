import axios from 'axios';
import { BASE_URL } from './products-api';

const productsList = document.querySelector('.js-products');
const productModal = document.querySelector('.js-product-modal');
const productDetails = document.querySelector('.js-product-details');
const productCloseButton = document.querySelector('.js-product-close');
const openOrderButton = document.querySelector('.js-open-order');

productsList.addEventListener('click', onProductsClick);

productCloseButton.addEventListener('click', () => {
  productModal.classList.remove('is-open');
})

async function onProductsClick(event) {
  const button = event.target.closest('.js-details');

  if (!button) {
    return;
  }

  const productId = Number(button.dataset.id);

  productDetails.textContent = 'Завантаження...';
  openOrderButton.hidden = true;
  productModal.classList.add('is-open');

  try {
    const response = await axios.get(`${BASE_URL}/products/${productId}`);

    const {
      id,
      title,
      description,
      rating,
      stock,
      price,
      thumbnail,
    } = response.data;

    const markup = `
        <article class="product-details">
    <img src="${thumbnail}" alt="${title}" />
    <h2>${title}</h2>
    <p>${description}</p>
    <p>Рейтинг: ${rating}</p>
    <p>Залишок: ${stock}</p>
    <p>Ціна: $${price}</p>
  </article>
`;
  
    productDetails.innerHTML = markup;
    openOrderButton.dataset.id = id;
    openOrderButton.hidden = false;

  } catch (error) {
    console.error('Не вдалося завантажити інформацію про товар.', error);
  }

  productCloseButton.addEventListener('click', () => {
    productModal.classList.remove('is-open');

  });
}

