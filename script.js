
function calculateBMI() {
    const weight = Number(
        document.getElementById("weight").value
    );

    const height = Number(
        document.getElementById("height").value
    );

    if (
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        alert("Masukkan berat dan tinggi badan yang valid!");
        return;
    }

    // Konversi tinggi dari cm ke meter
    const heightMeter = height / 100;

    // Rumus BMI
    const bmi = weight / (heightMeter * heightMeter);

    let category = "";

    if (bmi < 18.5) {
        category = "Slim dude";
    } else if (bmi < 25) {
        category = "Regular dude";
    } else if (bmi < 30) {
        category = "Overweight dude";
    } else {
        category = "Obesity dude";
    }

    document.getElementById("result").textContent =
        bmi.toFixed(2);

    document.getElementById("category").textContent =
        category;
}

function resetCalculator() {
    document.getElementById("weight").value = "";
    document.getElementById("height").value = "";

    document.getElementById("result").textContent = "0";

    document.getElementById("category").textContent =
        "Belum ada hasil";
}
