let daftarTransaksi =
JSON.parse(localStorage.getItem("transaksiWarnet")) || [];

let strukTerakhir = null;

tampilkanRiwayat();

function hitung() {

    const nama =
    document.getElementById("nama").value.trim();

    const paketSelect =
    document.getElementById("paket");

    const paketNama =
    paketSelect.options[paketSelect.selectedIndex].text;

    const paketHarga =
    parseInt(paketSelect.value);

    const jam =
    parseInt(document.getElementById("jam").value);

    if (nama === "") {
        alert("Masukkan nama pelanggan!");
        return;
    }

    if (isNaN(jam) || jam < 1) {
        alert("Masukkan durasi bermain!");
        return;
    }

    let total = paketHarga * jam;

    let tambahan = [];
    let biayaTambahan = 0;

    if (document.getElementById("mie").checked) {
        biayaTambahan += 7000;
        tambahan.push("Mie Instan");
    }

    if (document.getElementById("esteh").checked) {
        biayaTambahan += 3000;
        tambahan.push("Es Teh");
    }

    if (document.getElementById("kopi").checked) {
        biayaTambahan += 5000;
        tambahan.push("Kopi");
    }

    total += biayaTambahan;

    const sekarang = new Date();

    const tanggal =
    sekarang.toLocaleDateString("id-ID");

    const waktu =
    sekarang.toLocaleTimeString("id-ID");

    strukTerakhir = {
        nama,
        paketNama,
        jam,
        tambahan,
        tanggal,
        waktu,
        total
    };

    document.getElementById("hasil").innerHTML = `
        <h2>🧾 Struk Transaksi</h2>

        <p><b>Tanggal:</b> ${tanggal}</p>
        <p><b>Jam:</b> ${waktu}</p>

        <p><b>Nama:</b> ${nama}</p>

        <p><b>Paket:</b> ${paketNama}</p>

        <p><b>Durasi:</b> ${jam} Jam</p>

        <p><b>Tambahan:</b><br>
        ${
            tambahan.length > 0
            ? tambahan.join("<br>")
            : "Tidak ada"
        }
        </p>

        <hr>

        <h2>
        Total Bayar:
        Rp ${total.toLocaleString("id-ID")}
        </h2>
    `;

    daftarTransaksi.push({
        nama,
        tanggal,
        waktu,
        total
    });

    localStorage.setItem(
        "transaksiWarnet",
        JSON.stringify(daftarTransaksi)
    );

    tampilkanRiwayat();

    document.getElementById("nama").value = "";
    document.getElementById("jam").value = "";

    document.getElementById("mie").checked = false;
    document.getElementById("esteh").checked = false;
    document.getElementById("kopi").checked = false;
}

function tampilkanRiwayat() {

    let html = "";

    daftarTransaksi
    .slice()
    .reverse()
    .forEach((item, index) => {

        html += `
        <div class="transaksi">
            <b>${index + 1}. ${item.nama}</b><br>

            📅 ${item.tanggal}<br>

            🕒 ${item.waktu}<br>

            💰 Rp ${item.total.toLocaleString("id-ID")}
        </div>
        `;
    });

    document.getElementById("riwayat").innerHTML = html;
}

function hapusRiwayat() {

    const konfirmasi = confirm(
        "Yakin ingin menghapus semua riwayat transaksi?"
    );

    if (!konfirmasi) return;

    daftarTransaksi = [];

    localStorage.removeItem(
        "transaksiWarnet"
    );

    document.getElementById("riwayat").innerHTML = "";

    document.getElementById("hasil").innerHTML = "";

    strukTerakhir = null;
}

function cetakPDF() {

    if (!strukTerakhir) {

        alert(
            "Belum ada transaksi yang bisa dicetak!"
        );

        return;
    }

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("STRUK WARNET GAMING", 20, 20);

    doc.setFontSize(12);

    doc.text(
        `Tanggal : ${strukTerakhir.tanggal}`,
        20,
        40
    );

    doc.text(
        `Jam : ${strukTerakhir.waktu}`,
        20,
        50
    );

    doc.text(
        `Nama : ${strukTerakhir.nama}`,
        20,
        65
    );

    doc.text(
        `Paket : ${strukTerakhir.paketNama}`,
        20,
        75
    );

    doc.text(
        `Durasi : ${strukTerakhir.jam} Jam`,
        20,
        85
    );

    let y = 100;

    doc.text("Tambahan :", 20, y);

    y += 10;

    if (strukTerakhir.tambahan.length > 0) {

        strukTerakhir.tambahan.forEach(item => {

            doc.text(
                "- " + item,
                25,
                y
            );

            y += 10;
        });

    } else {

        doc.text(
            "Tidak ada",
            25,
            y
        );

        y += 10;
    }

    y += 10;

    doc.line(
        20,
        y,
        180,
        y
    );

    y += 15;

    doc.setFontSize(14);

    doc.text(
        `Total Bayar : Rp ${strukTerakhir.total.toLocaleString("id-ID")}`,
        20,
        y
    );

    doc.save(
        `Struk_${strukTerakhir.nama}.pdf`
    );
}