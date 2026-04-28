import { useState } from "react";

export default function AIChat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input) return;

    setMessages([...messages,
      { from: "user", text: input },
      { from: "bot", text: "💡 Mantén dieta balanceada." }
    ]);

    setInput("");
  };

  return (
    <div className="w-full max-w-md bg-gray-800 p-4 flex flex-col h-[600px]">
      <div className="flex-1 overflow-y-auto">
        {messages.map((m, i) => <p key={i}>{m.text}</p>)}
      </div>

      <div className="flex gap-2">
        <input value={input} onChange={(e)=>setInput(e.target.value)} className="flex-1 p-2 bg-gray-700"/>
        <button onClick={sendMessage}>Enviar</button>
      </div>
    </div>
  );
}