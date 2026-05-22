import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login({ onLogin }) {
  const [formData, setFormData] = useState({ login: "", password: "" });
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3001/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data?.id) {
        alert("Вы успешно вошли!");
        onLogin?.(data);
      } else {
        alert(" Проверьте логин и пароль");
      }
    } catch {
      alert("Ошибка соединения с сервером");
    } 
  };

  return (
    <div className="conteiner">
      <h2>Авторизация</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="login"
          placeholder="Введите логин"
          value={formData.login}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Введите пароль"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <button type="submit" className="button-form"> Войти </button>
      </form>
      <Link to="/register">
        <button>Создать аккаунт</button>
      </Link>
    </div>
  );
}