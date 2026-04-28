import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = () => {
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

    // 💾 GUARDAR USUARIO
    localStorage.setItem("user", JSON.stringify(form));

    alert("Registro exitoso");
    navigate("/");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="bg-gray-800 p-6 rounded-xl w-80 space-y-3">
        <h2 className="text-xl font-bold">Registro</h2>

        <input name="email" placeholder="Email" onChange={handleChange}
          className="w-full p-2 rounded bg-gray-700"/>

        <input name="password" type="password" placeholder="Password"
          onChange={handleChange}
          className="w-full p-2 rounded bg-gray-700"/>

        <button onClick={handleRegister}
          className="w-full bg-blue-500 p-2 rounded">
          Registrarse
        </button>

        <p className="text-sm">
          ¿Ya tienes cuenta? <Link to="/" className="text-green-400">Login</Link>
        </p>
      </div>
    </div>
  );
}