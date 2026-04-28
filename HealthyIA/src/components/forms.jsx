import { useState } from "react";

export default function Forms({ step, onNext, onData, onGenerate }) {
  const [form, setForm] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const getIMC = () => {
    if (!form.weight || !form.height) return null;
    return (form.weight / ((form.height / 100) ** 2)).toFixed(1);
  };

  const getRecommendation = () => {
    const imc = getIMC();
    if (!imc) return "";
    if (imc < 18.5) return "Ganar masa 💪";
    if (imc > 25) return "Bajar peso 🔥";
    return "Mantener ⚖️";
  };

  if (step === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <h1 className="text-2xl font-bold">Hola 👋 soy HealthyIA</h1>
        <p className="text-gray-300">Te ayudaré a crear un plan alimenticio</p>
        <button onClick={onNext} className="bg-green-500 px-6 py-3 mt-4 rounded">
          Empezar
        </button>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="space-y-3">
        <input name="weight" placeholder="Peso" onChange={handleChange} className="w-full p-2 bg-gray-700 rounded"/>
        <input name="height" placeholder="Altura" onChange={handleChange} className="w-full p-2 bg-gray-700 rounded"/>
        <button onClick={() => onData(form)} className="bg-green-500 p-2 rounded">
          Continuar
        </button>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="space-y-3 text-center">
        <p>IMC: {getIMC()}</p>
        <p className="text-green-400">Recomendación: {getRecommendation()}</p>

        <input name="duration" placeholder="Semanas" onChange={handleChange} className="w-full p-2 bg-gray-700 rounded"/>

        <select name="goal" onChange={handleChange} className="w-full p-2 bg-gray-700 rounded">
          <option value="">Selecciona objetivo</option>
          <option value="Bajar peso">Bajar peso</option>
          <option value="Ganar masa">Ganar masa</option>
          <option value="Mantener">Mantener</option>
        </select>

        <button onClick={() => onData(form)} className="bg-green-500 p-2 rounded">
          Continuar
        </button>
      </div>
    );
  }

  if (step === 3) {
    return (
      <button onClick={onGenerate} className="bg-blue-500 p-2 rounded">
        Generar plan
      </button>
    );
  }

  return null;
}