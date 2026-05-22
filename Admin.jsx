import React, { useState, useEffect } from "react";

const Admin = ({ onLogout }) => {
  const [requests, setRequests] = useState([]);
  const [statuses, setStatuses] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/requests/admin")
      .then(r => r.ok && r.json().then(setRequests));
    fetch("http://localhost:3001/statuses")
      .then(r => r.ok && r.json().then(setStatuses));
  }, []);

  const updateStatus = async (id, statusId) => {
    const res = await fetch(`http://localhost:3001/requests/${id}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id_status: statusId })
    });
    if (res.ok) {
      setRequests(prev => prev.map(r => r.id === id ? { ...r, id_status: statusId } : r));
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Панель администратора</h1>
        <button onClick={onLogout}>Выйти</button>
      </header>

      <section className="table-section">
        <h2>Все заявки</h2>
        {requests.length === 0 ? <p>Заявок пока нет</p> : (
          <table style={{ borderCollapse: 'collapse', width: '100%' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #333' }}>
                <th style={{ border: '1px solid #ccc', padding: 8 }}>ФИО</th>
                <th style={{ border: '1px solid #ccc', padding: 8 }}>Телефон</th>
                <th style={{ border: '1px solid #ccc', padding: 8 }}>Мастер</th>
                <th style={{ border: '1px solid #ccc', padding: 8 }}>Дата</th>
                <th style={{ border: '1px solid #ccc', padding: 8 }}>Статус</th>
              </tr>
            </thead>
            <tbody>
              {requests.map(req => (
                <tr key={req.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ border: '1px solid #ccc', padding: 8 }}>{req.user_full_name}</td>
                  <td style={{ border: '1px solid #ccc', padding: 8 }}>{req.user_phone}</td>
                  <td style={{ border: '1px solid #ccc', padding: 8 }}>{req.master_name}</td>
                  <td style={{ border: '1px solid #ccc', padding: 8 }}>
                    {new Date(req.booking_datetime).toLocaleString('ru-RU')}
                  </td>
                  <td style={{ border: '1px solid #ccc', padding: 8 }}>
                    <select 
                      value={req.id_status} 
                      onChange={e => updateStatus(req.id, +e.target.value)}
                      style={{ padding: 4, minWidth: 120 }}
                    >
                      {statuses.map(s => (
                        <option key={s.id} value={s.id}>{s.name}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
};

export default Admin;