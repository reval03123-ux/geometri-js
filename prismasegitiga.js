const prompt = require("prompt-sync")();

let pilih = Number(prompt("pilihan (1.volume, 2.luas permukaan): "));

if (pilih === 1) {
    let alas = Number(prompt("masukkan alas: "));
    let tinggiSegitiga = Number(prompt("masukkan tinggi segitiga: "));
    let tinggiPrisma = Number(prompt("masukkan tinggi prisma: "));

    let volume = (0.5 * alas * tinggiSegitiga * tinggiPrisma);
    console.log(`Volume prisma segitiga: (${alas} x ${tinggiSegitiga} /2 x ${tinggiPrisma}) = ${volume}`);
}

else if (pilih === 2) {
    let alas = Number(prompt("masukkan alas: "));
    let tinggiSegitiga = Number(prompt("masukkan tinggi segitiga: "));
    let sisiMiring = Number(prompt("masukkan sisi miring: "));
    let tinggiPrisma = Number(prompt("masukkan tinggi prisma: "));

    let luasAlas = 0.5 * alas * tinggiSegitiga;
    let keliling = alas + tinggiSegitiga + sisiMiring;

    let luasPermukaan = (2 * luasAlas) + (keliling * tinggiPrisma);
    console.log(`Luas permukaan prisma segitiga: (${luasAlas} + ${keliling} x ${tinggiPrisma}) = ${luasPermukaan}`);
}