import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { cart, removeFromCart, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h1>Ваша корзина пуста</h1>
        <Link to="/catalog" style={{ color: '#d36b35', fontSize: '20px' }}>Перейти в каталог</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Корзина</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
        {cart.map(item => (
          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff', padding: '20px', border: '1px solid #ccc', borderRadius: '10px' }}>
            <div>
              <h3 style={{ margin: '0 0 10px 0' }}>{item.title}</h3>
              <p style={{ margin: 0, color: '#777' }}>{item.price} руб. × {item.quantity} шт.</p>
            </div>
            <button 
              onClick={() => removeFromCart(item.id)}
              style={{ background: '#d32f2f', color: '#fff', border: 'none', padding: '10px 15px', borderRadius: '5px', cursor: 'pointer' }}
            >
              Удалить
            </button>
          </div>
        ))}
      </div>
      <div style={{ marginTop: '30px', textAlign: 'right' }}>
        <h2>Итого: {cartTotal} руб.</h2>
        <Link to="/order" style={{ display: 'inline-block', padding: '15px 30px', background: '#d36b35', color: '#fff', textDecoration: 'none', borderRadius: '5px', fontWeight: 'bold', marginTop: '10px' }}>
          Оформить заказ
        </Link>
      </div>
    </div>
  );
}