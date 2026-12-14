import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="catalog-card" style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '10px', display: 'flex', flexDirection: 'column', background: '#fff' }}>
      
      {/*в наличие/нету*/}
      <span style={{ background: product.isAvailable ? '#d36b35' : '#999', color: 'white', padding: '5px 10px', borderRadius: '5px', alignSelf: 'flex-start', fontSize: '14px' }}>
        {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
      </span>

      {/*название*/}
      <h2 style={{ marginTop: '15px', marginBottom: '10px', fontSize: '20px' }}>{product.title}</h2>
      
      {/*картинка*/}
      <img 
        src={product.image} 
        alt={product.title} 
        style={{ width: '100%', height: '150px', objectFit: 'contain', marginBottom: '10px' }} 
      />

      {/*описание*/}
      <p style={{ color: '#777', fontSize: '14px', flexGrow: 1 }}>{product.description}</p>
      
      {/*цена*/}
      <p><strong>Цена: {product.price} руб.</strong></p>
      
      {/*кнопки*/}
      <div style={{ display: 'flex', gap: '10px', marginTop: 'auto' }}>
        <Link to={`/catalog/${product.id}`} style={{ flex: 1, background: '#d36b35', color: 'white', padding: '10px', textAlign: 'center', borderRadius: '5px', textDecoration: 'none' }}>
          Подробнее
        </Link>
        <button 
          onClick={() => addToCart(product)}
          disabled={!product.isAvailable}
          style={{ flex: 1, background: product.isAvailable ? '#2c3e50' : '#999', color: 'white', border: 'none', padding: '10px', borderRadius: '5px', cursor: product.isAvailable ? 'pointer' : 'not-allowed' }}
        >
          {product.isAvailable ? 'В корзину' : 'Нет'}
        </button>
      </div>
    </article>
  );
}