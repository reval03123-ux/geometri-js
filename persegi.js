const prompt = require("prompt-sync")();

let pilih = prompt("Masukkan pilihan (1. Luas, 2. Keliling): ");

if (pilih === "1") {
    let sisi = Number(prompt("Masukkan panjang sisi: "));
    let luas = sisi * sisi;
    console.log(`Luas persegi: ${luas}`);
}
else if (pilih === "2") {
    let sisi = Number(prompt("Masukkan panjang sisi: "));
    let keliling = 4 * sisi;
    console.log(`Keliling persegi: ${keliling}`);
}