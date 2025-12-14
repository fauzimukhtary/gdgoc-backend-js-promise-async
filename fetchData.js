/**
 * fungsi async
 */

const getDataMahasiswa = async (id) => {
  try {
    console.log("Mengambil data dari server...");

    // await-fetch
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/users/${id}`
    );

    if (!response.ok) {
      throw new Error("Mahasiswa tidak ditemukan di database kampus!");
    }

    const dataAPI = await response.json();

    // destructuring

    const { name, email, phone } = dataAPI;

    console.log("Data berhasil didapat!");

    return {
      id: id,
      namaLengkap: name,
      email: email,
      kontak: phone,
    };
  } catch (error) {
    console.log("Terjadi kesalahan: ", error.message);
  } finally {
    console.log("Request success.");
  }
};

const main = async () => {
  const sukses = await getDataMahasiswa(1);
  console.log("Hasil fetch data mahasiswa:", sukses);

  const gagal = await getDataMahasiswa(999);
  console.log("Error:", gagal);

  const lain = await getDataMahasiswa(9);
  console.log("Error:", lain);
};

main();
