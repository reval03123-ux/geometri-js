const prompt = require("prompt-sync")();

let pilih = Number(prompt("Masukkan pilihan (1. volume, 2. luas permukaan): "));

if (pilih === 1) {
    let r = Number(prompt("Masukkan jari-jari: "));
    let volume = (4 * Math.PI * r * r * r) / 3;
    console.log(`Volume bola: ${volume}`);
}
else if (pilih === 2) {
    let r = Number(prompt("Masukkan jari-jari: "));
    let luas = 4 * Math.PI * r * r;

    console.log(`Luas permukaan bola: ${luas}`);
}