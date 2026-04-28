export default function InputField({ name, placeholder, onChange }) {
  return (
    <input
      name={name}
      placeholder={placeholder}
      onChange={onChange}
      className="w-full p-3 rounded-xl bg-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
    />
  );
}