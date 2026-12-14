export async function getProducts() {
  const response = await fetch('/products.json');
  if (!response.ok) throw new Error('Ошибка загрузки товаров'); //функция для массива товаров
  return await response.json();
}

export async function getProductById(id) {
  const products = await getProducts(); //функция для 1 товара по айди
  return products.find(p => p.id === id);
}

