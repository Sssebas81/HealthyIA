export default function Chips({ options, onSelect }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onSelect(opt)}
          className="px-3 py-1 bg-gray-700 rounded-full hover:bg-green-500"
        >
          {opt}
        </button>
      ))}
    </div>
  );
}