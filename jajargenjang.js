const prompt = require("prompt-sync")();

let pilih = Number(prompt("Masukkan pilihan (1. Luas, 2. Keliling): "));

if (pilih === 1) {
    let alas = Number(prompt("masukkan alas: "));
    let tinggi = Number(prompt("masukkan tinggi: "));
    let luas = alas * tinggi;

    console.log(`Luas jajar genjang: ${luas}`);
}

else if (pilih === 2) {
    console.log("Masukkan kedua sisi yang bersebelahan");
    let salas = Number(prompt("masukkan sisi alas: "));
    let smiring = Number(prompt("masukkan sisi miring: "));
    let keliling = 2 * (salas + smiring);

    console.log(`Keliling jajar genjang: ${keliling}`);
}