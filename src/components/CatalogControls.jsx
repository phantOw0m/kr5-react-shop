export default function CatalogControls({ search, setSearch, sort, setSort, category, setCategory }) {
  return (
    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
      <input 
        type="text" 
        placeholder="Поиск по названию..." 
        value={search} 
        onChange={(e) => setSearch(e.target.value)} //при каждой букве обновляется
        style={{ padding: '10px', flexGrow: 1, border: '1px solid #ccc', borderRadius: '5px' }}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }}>
        <option value="all">Все категории</option>
        <option value="burgers">Бургеры</option>
        <option value="pizza">Пицца</option> //категории
        <option value="snacks">Закуски</option>
        <option value="drinks">Напитки</option>
      </select>
      <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }}>
        <option value="default">Без сортировки</option>
        <option value="price-asc">Сначала дешевые</option> //фильтрация/сортировки
        <option value="price-desc">Сначала дорогие</option>
      </select>
    </div>
  );
}