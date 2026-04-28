export default function Progress() {
  const progress = 40;

  return (
    <div>
      <div className="bg-gray-700 h-4 rounded">
        <div className="bg-green-500 h-4 rounded" style={{ width: `${progress}%` }} />
      </div>
      <p>{progress}%</p>
    </div>
  );
}