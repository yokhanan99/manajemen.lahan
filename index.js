const lahan = [
    ["subur", "kering", "subur", "subur"],
    ["tandus", "kering", "kering", "subur"],
    ["subur", "subur", "subur", "kering"],
    ["kering", "kering", "kering", "kering"]
];

const weatherData = {
    temperature: 28,
    humidity: 55,
    windSpeed: 12
};

function cekCuacaIdeal(weather) {
    const suhuIdeal = weather.temperature >= 20 && weather.temperature <= 30;
    const lembapIdeal = weather.humidity > 50;
    const anginIdeal = weather.windSpeed < 15;

    return suhuIdeal && lembapIdeal && anginIdeal;
}

let totalSubur = 0;
let totalDitanami = 0;

// Aturan baris: minimal 50% petak subur
for (let i = 0; i < lahan.length; i++) {
    const baris = lahan[i];
    const jumlahSuburBaris = baris.filter(petak => petak === "subur").length;
    const persentase = jumlahSuburBaris / baris.length;

    if (persentase < 0.5) {
        for (let j = 0; j < baris.length; j++) {
            baris[j] = "kering";
        }
    }
}

// Hitung total petak subur
for (let i = 0; i < lahan.length; i++) {
    for (let j = 0; j < lahan[i].length; j++) {
        if (lahan[i][j] === "subur") totalSubur++;
    }
}

// Cek cuaca dan tentukan apakah bisa menanam
let cuacaIdeal = cekCuacaIdeal(weatherData);

if (cuacaIdeal) {
    totalDitanami = totalSubur;
}

// ===============================
// OUTPUT
// ===============================
console.log("Total petak subur:", totalSubur);
console.log("Total petak yang ditanami:", totalDitanami);

if (cuacaIdeal) {
    console.log("Cuaca cocok untuk bercocok tanam, sehingga tidak ada peringatan.");
} else {
    console.log("Peringatan: Cuaca tidak cocok untuk bercocok tanam.");
}
