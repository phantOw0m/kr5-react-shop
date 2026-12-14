import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div style={{ padding: '20px', textAlign: 'center', marginTop: '50px' }}>
      <h1 style={{ fontSize: '72px', margin: 0 }}>404</h1>
      <p style={{ fontSize: '24px' }}>Страница не найдена</p>
      <Link to="/" style={{ color: '#d36b35', fontSize: '18px' }}>Вернуться на главную</Link>
    </div>
  );
}