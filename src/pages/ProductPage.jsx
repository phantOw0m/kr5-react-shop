import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById } from '../api/productsApi';
import { useCart } from '../context/CartContext';

export default function ProductPage() {
  const { productId } = useParams(); // Получаем ID из URL
  const { addToCart } = useCart(); // Достаем функцию добавления в корзину
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProductById(productId)
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [productId]);

  if (loading) return <p style={{ padding: '20px' }}>Загрузка...</p>;
  
  // Обработка несуществующего товара
  if (!product) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h1>Товар не найден</h1>
        <Link to="/catalog" style={{ color: '#d36b35' }}>Вернуться в каталог</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <Link to="/catalog" style={{ color: '#d36b35', display: 'inline-block', marginBottom: '20px' }}>← Назад в каталог</Link>
      
      <div style={{ background: '#fff', border: '1px solid #ccc', borderRadius: '10px', padding: '30px' }}>
        <h1>{product.title}</h1>

        <img src={product.image} alt={product.title} style={{ width: '100%', maxHeight: '300px', objectFit: 'contain', margin: '20px 0' }} />
        
        <p style={{ color: product.isAvailable ? 'green' : 'red', fontWeight: 'bold' }}>
          {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
        </p>
        <p style={{ fontSize: '18px', margin: '20px 0' }}>{product.description}</p>
        <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#d36b35' }}>Цена: {product.price} руб.</p>
        
        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          <Link 
            to="/order" 
            style={{ display: 'inline-block', padding: '15px 30px', background: '#d36b35', color: '#fff', textDecoration: 'none', borderRadius: '5px', fontWeight: 'bold' }}
          >
            Оформить заявку
          </Link>
          
          <button 
            onClick={() => addToCart(product)}
            disabled={!product.isAvailable}
            style={{ 
              display: 'inline-block', 
              padding: '15px 30px', 
              background: product.isAvailable ? '#2c3e50' : '#999', 
              color: '#fff', 
              border: 'none', 
              borderRadius: '5px', 
              fontWeight: 'bold', 
              cursor: product.isAvailable ? 'pointer' : 'not-allowed' 
            }}
          >
            {product.isAvailable ? 'В корзину' : 'Нет в наличии'}
          </button>
        </div>
      </div>
    </div>
  );
}