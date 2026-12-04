
const form = document.getElementById("orderForm");

// Masukkan URL Web App milikmu di sini
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwFC98nEO_8ZKLimD5mnQSmgALJaGUlyyOpSWki-8sk9C2m53CXR-wDL7pz7k5ZTIVtWw/exec";

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const agreement = document.getElementById("agreement").checked;

    if (!name || !phone) {
        alert("Nama dan nomor telepon wajib diisi!");
        return;
    }

    if (!agreement) {
        alert("Silakan setujui ketentuan pemesanan.");
        return;
    }

    const data = new URLSearchParams();

    data.append("name", name);
    data.append("phone", phone);
    data.append("address", document.getElementById("address").value);
    data.append("postalCode", document.getElementById("postalCode").value);
    data.append("payment", document.getElementById("payment").value);
    data.append("size", document.getElementById("size").value);
    data.append("pickup", document.getElementById("pickup").value);

    try {
        await fetch(SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            body: data
        });

        alert("Permintaan pesanan telah dikirim. Tunggu konfirmasi admin.");
        form.reset();

    } catch (error) {
        alert("Gagal mengirim pesanan. Silakan coba lagi.");
        console.error(error);
    }
});
