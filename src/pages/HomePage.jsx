import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginTop: '50px' }}>
      <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>Добро пожаловать в Food & Joy</h1>
      <p style={{ fontSize: '20px', color: '#777', marginBottom: '40px' }}>
        Вкусная еда с доставкой по Москве за 30 минут. Свежие ингредиенты, быстрая доставка.
      </p>
      <Link 
        to="/catalog" 
        style={{ display: 'inline-block', padding: '20px 40px', background: '#d36b35', color: '#fff', textDecoration: 'none', borderRadius: '10px', fontSize: '20px', fontWeight: 'bold' }}
      >
        Перейти в каталог
      </Link>
    </div>
  );
}