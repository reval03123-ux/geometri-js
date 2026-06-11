const prompt = require("prompt-sync")();

let pilih = Number(prompt("Masukkan pilihan (1. Luas, 2. Keliling): "));

if (pilih === 1) {
    let sisi1 = Number(prompt("masukkan sisi 1: "));
    let sisi2 = Number(prompt("masukkan sisi 2: "));
    let tinggi = Number(prompt("masukkan tinggi: "));
    let luas = (sisi1 + sisi2) * tinggi * 0.5;
    console.log(`luas trapesium adalah: ${luas}`);
}
else if (pilih === 2) {
    let sisi1 = Number(prompt("masukkan sisi 1: "));
    let sisi2 = Number(prompt("masukkan sisi 2: "));
    let sisi3 = Number(prompt("masukkan sisi 3: "));
    let sisi4 = Number(prompt("masukkan sisi 4: "));
    let keliling = sisi1 + sisi2 + sisi3 + sisi4;
    console.log(`keliling trapesium adalah: ${keliling}`);
}