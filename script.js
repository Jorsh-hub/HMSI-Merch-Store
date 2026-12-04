const form = document.getElementById("orderForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const agreement = document.getElementById("agreement").checked;

    if (name === "" || phone === "") {
        alert("Nama dan nomor telepon wajib diisi!");
        return;
    }

    if (!agreement) {
        alert("Silakan setujui ketentuan pemesanan.");
        return;
    }

    alert("Form berhasil divalidasi. Terima kasih telah memesan!");
});

