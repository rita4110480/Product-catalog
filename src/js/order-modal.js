import axios from 'axios';

const openOrderButton = document.querySelector('.js-open-order');
const orderModal = document.querySelector('.js-order-modal');
const productModal = document.querySelector('.js-product-modal');
const orderCloseButton = document.querySelector('.js-order-close');
const orderForm = document.querySelector('.js-order-form');
const orderMessage = document.querySelector('.js-order-message');
const submitButton = orderForm.querySelector('button[type="submit"]');

// Додайте обробники відкриття, закриття та submit форми.

function onOrderClick(event) {
  // Отримайте id товару з кнопки.
  // Закрийте модалку деталей і відкрийте форму.
  // Очистьте форму, повідомлення та запишіть id у приховане поле.
}

async function onSubmit(event) {
  // Скасуйте стандартне відправлення форми.
  // Отримайте productId і quantity з elements.
  // Заблокуйте submitButton.
  // Надішліть POST-запит і покажіть номер замовлення.
  // Обробіть помилку та розблокуйте кнопку у finally.
}

