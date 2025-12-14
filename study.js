const greetings = (nama) => console.log(`selamat siang, ${nama}.`);

// spread operator

const dataNilai = {
  matkul: "Algoritma & Pemrograman 1",
  nilai: 90,
  status: "Lulus",
};

const dataTambahan = { semester: 1, aktif: true };

const dataMahasiswa = { ...dataNilai, ...dataTambahan };

console.log("data mahasiswa: ", dataMahasiswa);
