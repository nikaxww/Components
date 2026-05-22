import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const [formData, setFormData] = useState({
    login: "",
    password: "",
    full_name: "",
    phone: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3001/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error();

      alert(" Вы зарегистрированы");
      navigate("/login");
    } catch {
      alert("Ошибка регистрации. Проверьте данные");
    } 
  };

  return (
    <div className="conteiner">
      <h2>Регистрация</h2>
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
        <input
          name="full_name"
          placeholder="Введите ФИО"
          value={formData.full_name}
          onChange={handleChange}
          required
        />
        <input
          name="phone"
          placeholder="Введите телефон"
          value={formData.phone}
          onChange={handleChange}
          required
        />
        <button type="submit" className="button-form"> Зарегистрироваться </button>
      </form>
      <Link to="/login">
        <button>Войти</button>
      </Link>
    </div>
  );
}