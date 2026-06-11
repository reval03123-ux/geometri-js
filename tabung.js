const prompt = require("prompt-sync")();

let pilih = Number(prompt("Pilihan (1. volume, 2. luas permukaan): "));

if (pilih === 1) {
    let r = Number(prompt("masukkan jari jari: "));
    let t = Number(prompt("masukkan tinggi: "));

    let volume = Math.PI * r * r * t;
    console.log(`Volume tabung adalah: ${volume}`);
}
else if (pilih === 2) {
    let r = Number(prompt("masukkan jari jari: "));
    let t = Number(prompt("masukkan tinggi: "));
    let luas = 2 * Math.PI *r * (r + t);
    console.log(`Luas permukaan tabung adalah: ${luas}`);   
}