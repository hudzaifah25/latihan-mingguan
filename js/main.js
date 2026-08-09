const produk = {
  nama: "Kopi Susu Aren",
  hargaSatuan: 20000,
  kategori: "Minuman",
};

let jumlahBeli = 3;

const TARIF_PAJAK = 0.11;

let subtotal = produk.hargaSatuan * jumlahBeli;
let pajak = subtotal * TARIF_PAJAK;
let totalAkhir = subtotal + pajak;

console.log("=== DETAIL TRANSAKSI ===");
console.log("Nama Produk  :", produk.nama);
console.log("Kategori     :", produk.kategori);
console.log("Harga Satuan : Rp " + produk.hargaSatuan);
console.log("Jumlah Beli  :", jumlahBeli);
console.log("Subtotal     : Rp " + subtotal);
console.log("Pajak (11%)  : Rp " + pajak);
console.log("Total Akhir  : Rp " + totalAkhir);

jumlahBeli = 5;
console.log("\nJumlah Beli Diperbarui menjadi:", jumlahBeli);

console.log("Tipe data totalAkhir:", typeof totalAkhir);

plaintext;
38;
5012;

// sisaStok (stokBarang - barangTerjual): Operator - hanya berfungsi untuk operasi pengurangan matematika. JavaScript secara otomatis melakukan implicit type coercion (konversi tipe data otomatis) dengan mengoperasikan string "50" menjadi angka 50, lalu menguranginya dengan 12 sehingga menghasilkan 38.

// totalDenganTambahan (stokBarang + barangTerjual): Operator + memiliki dua fungsi (overloading): penjumlahan matematika dan penggabungan string (string concatenation). Jika salah satu operan bertipe string ("50"), JavaScript mengutamakan penggabungan teks dan mengonversi angka 12 menjadi string "12", sehingga menghasilkan "5012".

let stokBarang = "50";
let barangTerjual = 12;

let sisaStok = stokBarang - barangTerjual;

let totalDenganTambahan = Number(stokBarang) + barangTerjual;

console.log(sisaStok);
console.log(totalDenganTambahan);
