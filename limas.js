const prompt = require("prompt-sync")();

let pilih = Number(prompt("Masukkan pilihan (1. volume, 2. luas permukaan): "));

if (pilih === 1) {
    let s = Number(prompt("Masukkan sisi alas: "));
    let t = Number(prompt("Masukkan tinggi limas: "));

    let volume = (s * s * t)/3;
    console.log(`Volume limas adalah: ${volume}`);
}
else if (pilih === 2) {
    let s = Number(prompt("Masukkan sisi alas: "));
    let ts = Number(prompt("Masukkan tinggi sisi tegak: "));

    let luas = (s * s) + (4 * (0.5 * s * ts));
    console.log(`Luas permukaan limas adalah: ${luas}`);
}