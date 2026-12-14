import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function OrderPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', comment: '', agree: false });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    if (formData.name.trim().length < 2) newErrors.name = 'Имя должно быть не короче 2 букв';
    if (!formData.email.includes('@')) newErrors.email = 'Некорректный email';
    if (formData.phone.trim().length < 10) newErrors.phone = 'Телефон должен содержать минимум 10 цифр';
    if (!formData.agree) newErrors.agree = 'Необходимо согласие';

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', comment: '', agree: false });
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <Link to="/catalog" style={{ color: '#d36b35', display: 'inline-block', marginBottom: '20px' }}>← Назад в каталог</Link>
      <h1>Оформление заявки</h1>

      {success && <p style={{ color: 'green', fontWeight: 'bold', marginBottom: '20px' }}>Заявка успешно отправлена! Мы свяжемся с вами.</p>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', background: '#fff', padding: '30px', borderRadius: '10px', border: '1px solid #ccc' }}>
        
        <div>
          <label>Имя</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} style={{ width: '100%', padding: '10px', marginTop: '5px' }} />
          {errors.name && <p style={{ color: 'red', fontSize: '14px', margin: '5px 0 0' }}>{errors.name}</p>}
        </div>

        <div>
          <label>Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} style={{ width: '100%', padding: '10px', marginTop: '5px' }} />
          {errors.email && <p style={{ color: 'red', fontSize: '14px', margin: '5px 0 0' }}>{errors.email}</p>}
        </div>

        <div>
          <label>Телефон</label>
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} style={{ width: '100%', padding: '10px', marginTop: '5px' }} />
          {errors.phone && <p style={{ color: 'red', fontSize: '14px', margin: '5px 0 0' }}>{errors.phone}</p>}
        </div>

        <div>
          <label>Комментарий</label>
          <textarea name="comment" value={formData.comment} onChange={handleChange} style={{ width: '100%', padding: '10px', marginTop: '5px', minHeight: '80px' }} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <input type="checkbox" name="agree" checked={formData.agree} onChange={handleChange} id="agree" />
          <label htmlFor="agree">Я согласен на обработку данных</label>
        </div>
        {errors.agree && <p style={{ color: 'red', fontSize: '14px', margin: '0' }}>{errors.agree}</p>}

        <button type="submit" style={{ padding: '15px', background: '#d36b35', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px' }}>
          Отправить заявку
        </button>
      </form>
    </div>
  );
}