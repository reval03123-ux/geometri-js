const prompt = require("prompt-sync")();

let pilih = Number(prompt("Masukkan pilihan (1. Luas, 2. Keliling): "));

if (pilih === 1) {
    let d1 = Number(prompt("Masukkan diagonal 1: "));
    let d2 = Number(prompt("Masukkan diagonal 2: "));

    let luas = d1 *d2 * 0.5;
    console.log(`Luas layang layang: ${luas}`);
}
else if (pilih === 2) {
    let s1 = Number(prompt("Masukkan sisi pendek: "));
    let s2 = Number(prompt("Masukkan sisi panjang: "));

    let keliling = 2 * (s1 + s2);
    console.log(`Keliling layang layang: ${keliling}`);
}