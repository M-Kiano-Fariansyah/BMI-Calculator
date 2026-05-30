function calculateBMI() {
    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const resultDiv = document.getElementById('result');
    const bmiValue = document.getElementById('bmiValue');
    const categoryDiv = document.getElementById('category');
    const infoDiv = document.getElementById('info');

    // Validation
    if (!height || !weight || height <= 0 || weight <= 0) {
        alert('Please enter valid height and weight values');
        resultDiv.style.display = 'none';
        return;
    }

    // Calculate BMI: BMI = weight (kg) / (height (m))^2
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);

    // Display the BMI value
    bmiValue.textContent = bmi.toFixed(1);

    // Determine category and display appropriate message
    let category = '';
    let message = '';
    let className = '';

    if (bmi < 18.5) {
        category = 'Underweight';
        message = 'You are underweight. Consider consulting a healthcare provider.';
        className = 'underweight';
    } else if (bmi < 25) {
        category = 'Normal Weight';
        message = 'You have a normal healthy weight. Keep it up!';
        className = 'normal';
    } else if (bmi < 30) {
        category = 'Overweight';
        message = 'You are overweight. Consider a healthier lifestyle.';
        className = 'overweight';
    } else {
        category = 'Obese';
        message = 'You are obese. Please consult a healthcare provider.';
        className = 'obese';
    }

    // Update display
    categoryDiv.textContent = category;
    categoryDiv.className = `bmi-category ${className}`;
    infoDiv.textContent = message;

    // Show result
    resultDiv.style.display = 'block';
}

// Allow Enter key to calculate
document.addEventListener('DOMContentLoaded', function () {
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                calculateBMI();
            }
        });
    });
});
