# Components
npm create vite@latest 
npm i react-router-dom      
npm init -y 
npm install mysql2  
npm i express
npm i body-parser
npm i cors                                              
npm i nodemon                                                                    




import { connection } from "./connectDB.js";
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();

app.use(cors());

app.use(bodyParser.urlencoded());
app.use(bodyParser.json());






app.listen(3001, function () {
  console.log("web server listening on port 3001");
});

// Requests.jsx
import React, { useState, useEffect } from 'react';

const Requests = ({ user, onLogout }) => {
  const [requests, setRequests] = useState([]);

  // 🔹 Загружаем только список заявок
  useEffect(() => {
    fetch(`http://localhost:3001/requests/user/${user.id}`)
      .then(r => r.ok && r.json().then(setRequests))
      .catch(e => console.error(e));
  }, [user.id]);

  return (
    <div className="container">
      <header className="header">
        <h1>Мои заявки</h1>
        <button onClick={onLogout}>Выйти</button>
      </header>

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
                  <td style={{ border: '1px solid #ccc', padding: 8 }}>
                    {new Date(r.booking_datetime).toLocaleString('ru-RU')}
                  </td>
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


