import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Chat from "../components/Chat";
import { generatePlan } from "../utils/ai";
import useChat from "../hooks/useChat";
import AIChat from "../components/AIChat";
import Profile from "../components/profile";
import Progress from "../components/Progress";

export default function Home() {
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [userData, setUserData] = useState({});
  const [view, setView] = useState("create");

  const { messages, addMessage, botReply, loading } = useChat();

  const nextStep = () => setStep((s) => s + 1);

  const handleData = (data) => {
    const updated = { ...userData, ...data };
    setUserData(updated);

    // guardar perfil
    localStorage.setItem("profile", JSON.stringify(updated));

    nextStep();
  };

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) navigate("/");
  }, []);

  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;

    addMessage({
      from: "bot",
      text: "👋 Soy HealthyIA, crearé tu plan personalizado.",
    });

    initialized.current = true;
  }, []);

  const handleGenerate = () => {
    botReply("⏳ Analizando tu información...");

    setTimeout(() => {
      const result = generatePlan(userData);

      const oldPlans = JSON.parse(localStorage.getItem("plans")) || [];

      const newPlan = {
        text: result,
        date: new Date().toLocaleString(),
      };

      localStorage.setItem("plans", JSON.stringify([newPlan, ...oldPlans]));

      addMessage({ from: "bot", text: result });
      nextStep();
    }, 1500);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const plans = JSON.parse(localStorage.getItem("plans") || "[]");

  const deletePlan = (index) => {
    const updated = plans.filter((_, i) => i !== index);
    localStorage.setItem("plans", JSON.stringify(updated));
    window.location.reload();
  };

  return (
    <div className="h-screen bg-gray-900 text-white flex flex-col">

      {/* NAVBAR */}
      <div className="flex justify-between items-center p-4 bg-gray-800">
        <h1 className="font-bold">HealthyIA 🥗</h1>

        <div className="flex gap-3">
          <button onClick={() => setView("create")}>Plan</button>
          <button onClick={() => setView("chat")}>Chat IA</button>
          <button onClick={() => setView("history")}>Historial</button>
          <button onClick={() => setView("profile")}>Perfil</button>

          <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded">
            Logout
          </button>
        </div>
      </div>

      <div className="flex-1 flex justify-center items-center">

        {view === "create" && (
          <Chat
            step={step}
            messages={messages}
            onNext={nextStep}
            onData={handleData}
            onGenerate={handleGenerate}
            loading={loading}
          />
        )}

        {view === "chat" && <AIChat />}

        {view === "history" && (
          <div className="w-full max-w-md space-y-3">
            {plans.map((plan, i) => (
              <div key={i} className="bg-gray-800 p-3 rounded-xl">
                <p className="text-xs text-gray-400">{plan.date}</p>
                <p className="whitespace-pre-line">{plan.text}</p>

                <button
                  onClick={() => deletePlan(i)}
                  className="text-red-400 text-sm mt-2"
                >
                  Eliminar
                </button>
              </div>
            ))}
          </div>
        )}

        {view === "profile" && (
          <div className="space-y-4">
            <Profile />
            <Progress />
          </div>
        )}

      </div>
    </div>
  );
}