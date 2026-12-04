const form = document.getElementById("orderForm");

// Google Apps Script Web App
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwFC98nEO_8ZKLimD5mnQSmgALJaGUlyyOpSWki-8sk9C2m53CXR-wDL7pz7k5ZTIVtWw/exec";

const MAX_FILE_SIZE = 2 * 1024 * 1024;

// ELEMENTS
const pembayaranSelect = document.getElementById("pembayaran");
const qrisSection = document.getElementById("qrisSection");
const transferSection = document.getElementById("transferSection");
const fileInput = document.getElementById("buktiPembayaran");
const fileNameDisplay = document.getElementById("fileName");
const copyButton = document.getElementById("copyAccount");

// PAYMENT DISPLAY
function updatePaymentDisplay() {
    const payment = pembayaranSelect.value;

    qrisSection.hidden = payment !== "QRIS";
    transferSection.hidden = payment !== "Transfer SeaBank";
}

pembayaranSelect.addEventListener("change", updatePaymentDisplay);

// COPY BANK ACCOUNT
copyButton.addEventListener("click", async function() {
    const accountNumber = "901052733550";

    try {
        await navigator.clipboard.writeText(accountNumber);

        copyButton.textContent = "Tersalin!";

        setTimeout(() => {
            copyButton.textContent = "Salin";
        }, 2000);

    } catch (error) {
        alert("Gagal menyalin nomor rekening. Silakan salin manual: " + accountNumber);
    }
});

// FILE NAME DISPLAY
fileInput.addEventListener("change", function() {
    const file = fileInput.files[0];

    if (!file) {
        fileNameDisplay.textContent =
            "JPG, PNG atau gambar lainnya • Maks. 2 MB";
        return;
    }

    fileNameDisplay.textContent = file.name;
});

// FORM SUBMISSION
form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const telepon = document.getElementById("telepon").value.trim();
    const alamat = document.getElementById("alamat").value.trim();
    const kodePos = document.getElementById("kodePos").value.trim();

    const ukuran = document.getElementById("ukuran").value;
    const pembayaran = pembayaranSelect.value;
    const pengambilan = document.getElementById("pengambilan").value;

    const agreement = document.getElementById("agreement").checked;
    const file = fileInput.files[0];

    // VALIDATION
    if (!nama || !telepon || !ukuran || !pembayaran || !pengambilan) {
        alert("Mohon lengkapi seluruh data wajib!");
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

    // READ IMAGE
    const reader = new FileReader();

    const button = form.querySelector('button[type="submit"]');

    reader.onload = async function() {
        const base64 = reader.result.split(",")[1];

        const data = new URLSearchParams();

        // DATA ORDER
        data.append("name", nama);
        data.append("phone", telepon);
        data.append("address", alamat);
        data.append("postalCode", kodePos);
        data.append("payment", pembayaran);
        data.append("size", ukuran);
        data.append("pickup", pengambilan);

        // PAYMENT PROOF
        data.append("fileName", file.name);
        data.append("mimeType", file.type);
        data.append("fileData", base64);

        button.disabled = true;
        button.innerHTML = "<span>Mengirim Pesanan...</span>";

        try {
            await fetch(SCRIPT_URL, {
                method: "POST",
                mode: "no-cors",
                body: data
            });

            alert(
                "Permintaan pengiriman telah dilakukan. " +
                "Silakan cek konfirmasi pesanan dari admin."
            );

            form.reset();
            updatePaymentDisplay();

            fileNameDisplay.textContent =
                "JPG, PNG atau gambar lainnya • Maks. 2 MB";

        } catch (error) {
            console.error("Order Error:", error);

            alert(
                "Terjadi kesalahan saat mengirim pesanan. " +
                "Silakan coba kembali."
            );

        } finally {
            button.disabled = false;
            button.innerHTML =
                "<span>Pesan Sekarang</span><span>↗</span>";
        }
    };

    reader.onerror = function() {
        alert("Gagal membaca file gambar.");

        button.disabled = false;
        button.innerHTML =
            "<span>Pesan Sekarang</span><span>↗</span>";
    };

    reader.readAsDataURL(file);
});

// INITIAL DISPLAY
updatePaymentDisplay();
