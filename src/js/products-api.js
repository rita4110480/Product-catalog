import axios from 'axios';

export const BASE_URL = 'https://dummyjson.com';

export async function getProducts(category = 'all') {
  let endpoint = `${BASE_URL}/products`;

  if (category !== 'all') {
    endpoint = `${BASE_URL}/products/category/${category}`;
  }


  const response = await axios.get(endpoint, {
    params: {
      limit: 12,
    },
  });
 
  return response.data.products;
}

getProducts();

