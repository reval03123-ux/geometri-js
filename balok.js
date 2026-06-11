const prompt = require("prompt-sync")();

let pilih = Number(prompt("Masukkan pilihan (1. volume, 2. luas permukaan): "));

if (pilih === 1) {
    let p = Number(prompt("masukkan panjang "));
    let l = Number(prompt("masukkan lebar "));
    let t = Number(prompt("masukkan tinggi "));

    let volume = p * l * t;
    console.log(`Volume balok: ${volume}`);
}
else if (pilih === 2) {
    let p = Number(prompt("masukkan panjang "));
    let l = Number(prompt("masukkan lebar "));
    let t = Number(prompt("masukkan tinggi "));

    let luas = 2 * (p * l + p * t + l * t);
    console.log(`Luas permukaan balok: ${luas}`);
}