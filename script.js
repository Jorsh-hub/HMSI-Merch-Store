const form = document.getElementById("orderForm");

// URL Google Apps Script
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwFC98nEO_8ZKLimD5mnQSmgALJaGUlyyOpSWki-8sk9C2m53CXR-wDL7pz7k5ZTIVtWw/exec";
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2 MB

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const telepon = document.getElementById("telepon").value.trim();
    const alamat = document.getElementById("alamat").value.trim();
    const kodePos = document.getElementById("kodePos").value.trim();

    const ukuran = document.getElementById("ukuran").value;
    const pembayaran = document.getElementById("pembayaran").value;
    const pengambilan = document.getElementById("pengambilan").value;

    const agreement = document.getElementById("agreement").checked;
    const fileInput = document.getElementById("buktiPembayaran");
    const file = fileInput.files[0];

    if (!nama || !telepon || !ukuran || !pembayaran || !pengambilan) {
        alert("Mohon lengkapi data wajib!");
        return;
    }

    if (!agreement) {
        alert("Silakan setujui ketentuan pemesanan.");
        return;
    }

    if (!file) {
        alert("Silakan unggah bukti pembayaran.");
        return;
    }

    if (!file.type.startsWith("image/")) {
        alert("Bukti pembayaran harus berupa gambar.");
        return;
    }

    if (file.size > MAX_FILE_SIZE) {
        alert("Ukuran gambar maksimal 2 MB.");
        return;
    }

    const reader = new FileReader();

    reader.onload = async function() {
        const base64 = reader.result.split(",")[1];

        const data = new URLSearchParams();

        data.append("name", nama);
        data.append("phone", telepon);
        data.append("address", alamat);
        data.append("postalCode", kodePos);
        data.append("payment", pembayaran);
        data.append("size", ukuran);
        data.append("pickup", pengambilan);

        data.append("fileName", file.name);
        data.append("mimeType", file.type);
        data.append("fileData", base64);

        const button = form.querySelector('button[type="submit"]');

        button.disabled = true;
        button.textContent = "Mengirim Pesanan...";

        try {
            await fetch(SCRIPT_URL, {
                method: "POST",
                mode: "no-cors",
                body: data
            });

            alert(
                "Permintaan pengiriman telah dilakukan. " +
                "Silakan cek konfirmasi dari admin."
            );

            form.reset();

        } catch (error) {
            alert("Terjadi kesalahan saat mengirim pesanan.");
            console.error(error);

        } finally {
            button.disabled = false;
            button.textContent = "Pesan Sekarang";
        }
    };

    reader.onerror = function() {
        alert("Gagal membaca file gambar.");
    };

    reader.readAsDataURL(file);
});
