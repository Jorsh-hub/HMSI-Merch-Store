const form = document.getElementById("orderForm");

// Masukkan URL Google Apps Script milikmu
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwFC98nEO_8ZKLimD5mnQSmgALJaGUlyyOpSWki-8sk9C2m53CXR-wDL7pz7k5ZTIVtWw/exec";

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    // Mengambil data dari HTML
    const nama = document.getElementById("nama").value.trim();
    const telepon = document.getElementById("telepon").value.trim();
    const ukuran = document.getElementById("ukuran").value;
    const pembayaran = document.getElementById("pembayaran").value;
    const pengambilan = document.getElementById("pengambilan").value;
    const agreement = document.getElementById("agreement").checked;

    // Validasi
    if (!nama || !telepon || !ukuran || !pembayaran || !pengambilan) {
        alert("Mohon lengkapi semua data pemesanan!");
        return;
    }

    if (!agreement) {
        alert("Silakan setujui ketentuan pemesanan.");
        return;
    }

    // Menyiapkan data untuk Google Sheets
    const data = new URLSearchParams();

    data.append("name", nama);
    data.append("phone", telepon);
    data.append("address", "");
    data.append("postalCode", "");
    data.append("payment", pembayaran);
    data.append("size", ukuran);
    data.append("pickup", pengambilan);

    try {
        await fetch(SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            body: data
        });

        alert("Permintaan pesanan telah dikirim. Silakan tunggu konfirmasi admin.");

        form.reset();

    } catch (error) {
        alert("Terjadi kesalahan saat mengirim pesanan.");
        console.error(error);
    }
});
