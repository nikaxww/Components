import React, { useState, useEffect } from 'react';

const Requests = ({ user, onLogout }) => {
  const [requests, setRequests] = useState([]);
  const [masters, setMasters] = useState([]);
  const [form, setForm] = useState({ id_master: '', booking_date: '', booking_time: '' });

  useEffect(() => {
    fetch(`http://localhost:3001/requests/user/${user.id}`)
      .then(r => r.ok && r.json().then(setRequests))
      .catch(e => console.error(e));
    fetch('http://localhost:3001/masters')
      .then(r => r.ok && r.json().then(setMasters))
      .catch(e => console.error(e));
  }, [user.id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { id_master, booking_date, booking_time } = form;
    if (!id_master || !booking_date || !booking_time) return alert('Заполните все поля');

    try {
      const res = await fetch('http://localhost:3001/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id_user: user.id, id_master, booking_datetime: `${booking_date}T${booking_time}:00` })
      });
      if (res.ok) {
        setForm({ id_master: '', booking_date: '', booking_time: '' });
        fetch(`http://localhost:3001/requests/user/${user.id}`)
          .then(r => r.ok && r.json().then(setRequests));
      } else {
        alert('Ошибка при создании заявки');
      }
    } catch (e) {
      console.error(e);
      alert('Ошибка соединения');
    }
  };

  const timeSlots = Array.from({ length: 11 }, (_, i) => 
    `${String(8 + i).padStart(2, '0')}:00`
  );
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="container">
      <header className="header">
        <h1>Мои заявки</h1>
        <button onClick={onLogout}>Выйти</button>
      </header>

      <section className="form-section">
        <h2>Новая заявка</h2>
        <form onSubmit={handleSubmit}>
          <select name="id_master" value={form.id_master} onChange={e => setForm({ ...form, id_master: e.target.value })} required>
            <option value="">Выберите мастера</option>
            {masters.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
          <input type="date" name="booking_date" value={form.booking_date} 
            onChange={e => setForm({ ...form, booking_date: e.target.value })} min={today} required />
          <select name="booking_time" value={form.booking_time} onChange={e => setForm({ ...form, booking_time: e.target.value })} required>
            <option value="">Выберите время</option>
            {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <button type="submit">Создать заявку</button>
        </form>
      </section>

      <section className="table-section">
        <h2>Список заявок</h2>
        {requests.length === 0 ? (
          <p>Заявок пока нет</p>
        ) : (
          <table style={{ borderCollapse: 'collapse', width: '100%' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #333' }}>
                <th style={{ border: '1px solid #ccc', padding: 8 }}>Мастер</th>
                <th style={{ border: '1px solid #ccc', padding: 8 }}>Дата и время</th>
                <th style={{ border: '1px solid #ccc', padding: 8 }}>Статус</th>
              </tr>
            </thead>
            <tbody>
              {requests.map(r => (
                <tr key={r.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ border: '1px solid #ccc', padding: 8 }}>{r.master_name}</td>
                  <td style={{ border: '1px solid #ccc', padding: 8 }}>{new Date(r.booking_datetime).toLocaleString('ru-RU')}</td>
                  <td style={{ border: '1px solid #ccc', padding: 8 }}>{r.status_name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
};

export default Requests;