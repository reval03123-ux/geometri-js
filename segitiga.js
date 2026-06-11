const prompt = require("prompt-sync")();

let pilih = Number(prompt("pilihan (1.keliling, 2.luas): "));

if (pilih === 1) {
    let sisi = Number(prompt("masukkan sisi: "));
    let keliling = sisi * 3;
    console.log(`keliling segitiga adalah: ${keliling}`);
}

else if (pilih === 2) {
    let alas = Number(prompt("masukkan alas: "));
    let tinggi = Number(prompt("masukkan tinggi: "));
    let luas = alas * tinggi * 0.5;
    console.log(`luas segitiga adalah: ${luas}`);
}
else {
    console.log("pilihan tidak valid");
}