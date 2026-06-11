const prompt = require("prompt-sync")();

let pilih = Number(prompt("Masukkan pilihan (1. volume, 2. luas permukaan): "));
if (pilih === 1) {
    let r = Number(prompt("masukkan jari jari: "));
    let t = Number(prompt("masukkan tinggi: "));
    let volume = (Math.PI *r * r * t)/3;
    console.log(`Volume kerucut: ${volume}`);
}
else if (pilih === 2) {
    let r = Number(prompt("masukkan jari jari: "));
    let s = Number(prompt("masukkan garis pelukis: "));

    let luas = Math.PI * r * (r +s);

    console.log(`Luas permukaan kerucut: ${luas}`);
}