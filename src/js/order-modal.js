import axios from 'axios';

const openOrderButton = document.querySelector('.js-open-order');
const orderModal = document.querySelector('.js-order-modal');
const productModal = document.querySelector('.js-product-modal');
const orderCloseButton = document.querySelector('.js-order-close');
const orderForm = document.querySelector('.js-order-form');
const orderMessage = document.querySelector('.js-order-message');
const submitButton = orderForm.querySelector('button[type="submit"]');

openOrderButton.addEventListener('click', onOrderClick);
orderCloseButton.addEventListener('click', onOrderClose);
orderForm.addEventListener('submit', onSubmit);

function onOrderClick(event) {
 
  const productId = event.target.dataset.id;
  productModal.classList.remove('is-open');
  orderModal.classList.add('is-open');

  orderForm.reset();
  orderMessage.textContent = '';
  orderForm.elements.productId.value = productId;

}

function onOrderClose() {
  orderModal.classList.remove('is-open');
}


async function onSubmit(event) {
  event.preventDefault();
  const { productId, quantity } = event.currentTarget.elements;

  submitButton.disabled = true;

  try {
    const response = await axios.post('https://dummyjson.com/carts/add', {
      userId: 1,
      products: [
        {
          id: Number(productId.value),
          quantity: Number(quantity.value),
        },
      ],
    });

    orderMessage.textContent = `Замовлення оформлено. Номер: ${response.data.id}`;
   
  } catch (error) {
    orderMessage.textContent = 'Не вдалося оформити замовлення.';
    
  }finally {
     submitButton.disabled = false;
  }
}

