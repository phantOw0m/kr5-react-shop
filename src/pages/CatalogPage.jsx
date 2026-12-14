import { useState, useEffect } from 'react';
import { getProducts } from '../api/productsApi';
import ProductCard from '../components/ProductCard';
import CatalogControls from '../components/CatalogControls';
import { Link } from 'react-router-dom';

export default function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all'); //состояния для фильтров
  const [sort, setSort] = useState('default');

  useEffect(() => { 
    getProducts()
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Не удалось загрузить товары');
        setLoading(false);
      });
  }, []);

  let filtered = products.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'all' || p.category === category;
    return matchesSearch && matchesCategory;
  });

  if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);

  if (loading) return <p style={{ padding: '20px' }}>Загрузка...</p>;
  if (error) return <p style={{ padding: '20px', color: 'red' }}>{error}</p>;

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Каталог товаров</h1>
        <Link to="/" style={{ color: '#d36b35', fontWeight: 'bold' }}>← На главную</Link>
      </div>
      
      <CatalogControls 
        search={search} setSearch={setSearch} 
        sort={sort} setSort={setSort} 
        category={category} setCategory={setCategory} 
      />

      {filtered.length === 0 ? (
        <p>Товары не найдены</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
          {filtered.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
    </div>
  );
}