import { Link } from 'react-router-dom';

export default function Header({ cartCount }) { //из app.jsx передача числа
  return (
    <header style={{ background: '#d36b35', padding: '15px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Link to="/" style={{ color: 'white', fontSize: '24px', fontWeight: 'bold', textDecoration: 'none' }}>
        Food & Joy
      </Link>
      <nav style={{ display: 'flex', gap: '20px' }}>
        <Link to="/catalog" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>Каталог</Link>
        <Link to="/order" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>Заказать</Link>
        <Link to="/cart" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>
          Корзина ({cartCount})
        </Link>
      </nav>
    </header>
  );
}