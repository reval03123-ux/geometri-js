const prompt = require("prompt-sync")();

let pilih = Number(prompt("Masukkan Pilihan (1. luas, 2. keliling): "));

if (pilih === 1) {
    let d1 = Number(prompt("Masukkan diagonal 1: "));
    let d2 = Number(prompt("Masukkan diagonal 2: "));

    let luas = d1 *d2 * 0.5;
    console.log(`Luas belah ketupat: ${luas}`);

}
else if (pilih === 2) {
    let sisi = Number(prompt("Masukkan panjang ke-empat sisi: "));
    let keliling = 4 * sisi;
    console.log(`Keliling belah ketupat: ${keliling}`);
}