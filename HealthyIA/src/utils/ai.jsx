export function generatePlan({ weight, height, goal }) {
  const imc = weight / ((height / 100) ** 2);

  let calories = 2000;

  if (goal === "Bajar peso") calories = 1800;
  if (goal === "Ganar masa") calories = 2600;

  return `
📊 IMC: ${imc.toFixed(1)}

🔥 Calorías diarias: ${calories}

🥗 PLAN DIARIO COMPLETO:

🍳 DESAYUNO:
- 2 huevos (100g proteína)
- 2 tostadas integrales (40g carbohidrato)
- 1 banana

🍗 ALMUERZO:
- 150g pechuga de pollo
- 100g arroz
- 50g ensalada

🥙 CENA:
- 120g pescado
- 80g papa
- verduras al vapor

💧 Hidratación: 2L agua
`;
}