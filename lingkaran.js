const prompt = require("prompt-sync")();

let pilih = Number(prompt("Masukkan pilihan (1. keliling, 2. Luas): "));

if (pilih === 1) {
    let opsi = Number(prompt("Apa yang ingin diketahui? (1. diameter, 2. jari-jari): "));
    if (opsi === 1) {
        let d = Number(prompt("Masukkan diameter: "));
        let keliling = Math.PI * d;
        console.log(`Keliling lingkaran adalah: ${keliling}`);
    }
    else if (opsi === 2) {
        let j = Number(prompt("masukkan jari jari: "));
        let keliling = 2 * Math.PI * j;

        console.log(`Keliling lingkaran: ${keliling}`);
    } else {
        console.log("Pilihan tidak valid");
    }
} 

else if (pilih === 2) {
    let opsi = Number(prompt("Apa yang ingin diketahui? (1. diameter, 2. jari-jari): "));
    if (opsi === 1) {
        let d = Number(prompt("Masukkan diameter: "));
        let luas = 0.25 * Math.PI * d * d;
        console.log(`Luas lingkaran adalah: ${luas}`);
    }
    else if (opsi === 2) {
        let j = Number(prompt("masukkan jari jari: "));
        let luas = Math.PI * j * j;
        console.log(`Luas lingkaran: ${luas}`);
    } else {
        console.log("Pilihan tidak valid");
    }
} else {
    console.log("Pilihan tidak valid");
}