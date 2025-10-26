document.addEventListener("DOMContentLoaded", () => {
  const calcBtn = document.getElementById("calcBtn");
  const genderSelect = document.getElementById("gender");
  const weightInput = document.getElementById("weight");
  const heightInput = document.getElementById("height");
  const resultDiv = document.getElementById("result");

  calcBtn.addEventListener("click", () => {
    const gender = genderSelect.value;
    const weight = parseFloat(weightInput.value);
    const height = parseFloat(heightInput.value);

    if (!weight || !height) {
      resultDiv.textContent = "Please enter both weight and height.";
      resultDiv.style.color = "#e74c3c";
      return;
    }

    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    let message = `Your BMI is ${bmi.toFixed(2)} `;

    if (bmi < 18.5) message += "(Underweight)";
    else if (bmi < 24.9) message += "(Normal weight)";
    else if (bmi < 29.9) message += "(Overweight)";
    else message += "(Obese)";

    // Optional: Slight variation or message per gender
    if (gender === "female" && bmi >= 24 && bmi <= 25.5) {
      message += " — within a healthy range for women.";
    }

    resultDiv.textContent = message;
    resultDiv.style.color = "#333";
    weightInput.value ="";
    heightInput.value = "";

    
  });
});
