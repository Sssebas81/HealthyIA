export default function Message({ from, text }) {
  const isBot = from === "bot";

  return (
    <div className={`flex ${isBot ? "justify-start" : "justify-end"}`}>
      <div
        className={`px-4 py-2 rounded-2xl max-w-[80%] whitespace-pre-line ${
          isBot
            ? "bg-gray-700 text-white"
            : "bg-green-500 text-black"
        }`}
      >
        {text}
      </div>
    </div>
  );
}