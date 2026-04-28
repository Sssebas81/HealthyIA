import Message from "./Message";
import Forms from "./Forms";

export default function Chat({ step, messages, onNext, onData, onGenerate, loading }) {
  return (
    <div className="w-full max-w-md bg-gray-800 rounded-2xl p-4 flex flex-col h-[600px]">
      
      <div className="flex-1 overflow-y-auto space-y-2 mb-4">
        {messages.map((m, i) => (
          <Message key={i} from={m.from} text={m.text} />
        ))}

        {loading && (
          <div className="text-gray-400 text-sm animate-pulse">
            El HealthyIA está escribiendo...
          </div>
        )}
      </div>

      <Forms step={step} onNext={onNext} onData={onData} onGenerate={onGenerate} />
    </div>
  );
}