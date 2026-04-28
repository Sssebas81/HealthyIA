import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    const { email, password } = form;

    // 🔴 VALIDACIONES
    if (!email || !password) {
      alert("Todos los campos son obligatorios");
      return;
    }

    if (!email.includes("@")) {
      alert("Email inválido");
      return;
    }

    if (password.length < 5) {
      alert("La contraseña debe tener mínimo 5 caracteres");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user || user.email !== email || user.password !== password) {
      alert("Credenciales incorrectas");
      return;
    }

    navigate("/home");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="bg-gray-800 p-6 rounded-xl w-80 space-y-3">
        <h2 className="text-xl font-bold">Login</h2>

        <input name="email" placeholder="Email" onChange={handleChange}
          className="w-full p-2 rounded bg-gray-700"/>

        <input name="password" type="password" placeholder="Password"
          onChange={handleChange}
          className="w-full p-2 rounded bg-gray-700"/>

        <button onClick={handleLogin}
          className="w-full bg-green-500 p-2 rounded">
          Iniciar sesión
        </button>

        <p className="text-sm">
          ¿No tienes cuenta? <Link to="/register" className="text-green-400">Regístrate</Link>
        </p>
      </div>
    </div>
  );
}