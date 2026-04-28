export default function Profile() {
  const user = JSON.parse(localStorage.getItem("profile")) || {};

  return (
    <div className="bg-gray-800 p-4 rounded-xl">
      <p>Email: {user.email}</p>
      <p>Peso: {user.weight}</p>
      <p>Altura: {user.height}</p>
      <p>Objetivo: {user.goal}</p>
      <p>Duración: {user.duration}</p>
    </div>
  );
}