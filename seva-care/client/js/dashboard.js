async function analyzeSymptom() {
  const symptom = document.getElementById('symptom').value;
  const doctorDiv = document.getElementById('doctor');
  const foodDiv = document.getElementById('food');

  if (!symptom.trim()) {
    doctorDiv.innerHTML = '<p style="color: red;">❌ Please enter a symptom</p>';
    return;
  }

  try {
    doctorDiv.innerHTML = '⏳ Analyzing...';
    foodDiv.innerHTML = '';

    // Get AI prediction
    const ai = await fetch('http://127.0.0.1:8000/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ symptom })
    });

    if (!ai.ok) throw new Error('AI service error');

    const aiData = await ai.json();

    doctorDiv.innerHTML = `
      <h3>👨‍⚕️ Recommended Doctor: ${aiData.doctor}</h3>
      <p><strong>Risk Level:</strong> ${aiData.risk}</p>
      <p><strong>Caretaker:</strong> ${aiData.caretaker}</p>
    `;

    // Get food recommendations
    const food = await fetch('http://localhost:5000/api/food/suggest', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ symptom })
    });

    if (!food.ok) throw new Error('Food service error');

    const foodData = await food.json();

    foodDiv.innerHTML = `
      <h3>🍎 Eat:</h3>
      <p>${foodData.eat.join(', ')}</p>
      <h3>🚫 Avoid:</h3>
      <p>${foodData.avoid.join(', ')}</p>
    `;

  } catch (error) {
    console.error('Error:', error);
    doctorDiv.innerHTML = `<p style="color: red;">❌ Error: ${error.message}</p>`;
    foodDiv.innerHTML = '';
  }
}