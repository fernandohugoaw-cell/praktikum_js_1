// Ambil elemen
const btnHitung = document.getElementById("btnHitung");
const btnReset = document.getElementById("btnReset");
const outputBox = document.getElementById("hasil");

// Fungsi hitung
const hitungTotal = () => {
    const nama = document.getElementById("namaBarang").value;
    const harga = Number(document.getElementById("hargaBarang").value);
    const jumlah = Number(document.getElementById("jumlahBeli").value);

    // Validasi
    if (nama === "" || harga <= 0 || jumlah <= 0) {
        outputBox.innerHTML = "<span class='text-danger'>Mohon isi data dengan benar!</span>";
        outputBox.style.backgroundColor = "#f8d7da";
        return;
    }

    const subtotal = harga * jumlah;
    const pajak = subtotal * 0.11;

    // Diskon
    let diskon = 0;
    if (subtotal > 1000000) {
        diskon = subtotal * 0.05;
    }

    const totalBayar = subtotal + pajak - diskon;

    // Output
    outputBox.innerHTML = `
        <div class="text-success">Perhitungan Berhasil</div>
        <hr>
        Item: <strong>${nama}</strong><br>
        Subtotal: Rp ${subtotal.toLocaleString('id-ID')}<br>
        Pajak (11%): Rp ${pajak.toLocaleString('id-ID')}<br>
        Diskon: Rp ${diskon.toLocaleString('id-ID')}<br>
        <hr>
        <strong>Total Bayar: Rp ${totalBayar.toLocaleString('id-ID')}</strong>
    `;

    // Warna dinamis
    if (diskon > 0) {
        outputBox.style.backgroundColor = "#fff3cd"; // kuning
    } else {
        outputBox.style.backgroundColor = "#e9ecef"; // abu
    }

    console.log(`Transaksi ${nama} berhasil`);
};

// Fungsi reset
const resetForm = () => {
    document.getElementById("namaBarang").value = "";
    document.getElementById("hargaBarang").value = "";
    document.getElementById("jumlahBeli").value = "";

    outputBox.innerHTML = "<p>Hasil perhitungan akan muncul di sini.</p>";
    outputBox.style.backgroundColor = "#e9ecef";
};

// Event
btnHitung.addEventListener("click", hitungTotal);
btnReset.addEventListener("click", resetForm);