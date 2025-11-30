// === Variabel Global ===
let dataGlobal = null;
let trackingCache = {}; // hasil gabungan json + localStorage

// === Load Data JSON di awal ===
async function loadData() {
    const res = await fetch("data/dataBahanAjar.json");
    dataGlobal = await res.json();

    // merge dengan localstorage jika ada
    const localData = JSON.parse(localStorage.getItem("trackingCache")) || {};
    trackingCache = parseTracking(dataGlobal.tracking);

    // override
    Object.keys(localData).forEach(k => {
        trackingCache[k] = localData[k];
    });
}

// JSON → key DO ke objek
function parseTracking(list) {
    let map = {};
    list.forEach(obj => {
        const key = Object.keys(obj)[0];
        map[key] = obj[key];
    });
    return map;
}

// render tracking saat cari
function renderTracking(doNumber) {
    const container = document.getElementById("trackingResult");
    container.innerHTML = "";

    if (!trackingCache[doNumber]) {
        container.innerHTML = `<p style="color:red;">Data tidak ditemukan</p>`;
        return;
    }

    const data = trackingCache[doNumber];

    container.innerHTML = `
        <div class="card">
            <h3>📦 ${doNumber}</h3>
            <p><strong>NIM:</strong> ${data.nim}</p>
            <p><strong>Nama:</strong> ${data.nama}</p>
            <p><strong>Status:</strong> ${data.status}</p>
            <p><strong>Ekspedisi:</strong> ${data.ekspedisi}</p>
            <p><strong>Tanggal Kirim:</strong> ${data.tanggalKirim}</p>
            <p><strong>Paket:</strong> ${data.paket}</p>
            <p><strong>Total:</strong> Rp ${data.total.toLocaleString()}</p>

            <h4>Riwayat Perjalanan</h4>
            <ul id="progressList"></ul>

            <h4>Tambah Progres</h4>
            <div style="display:flex; gap:8px;">
                <input id="progressText" type="text" placeholder="Keterangan progres">
                <button onclick="addProgress('${doNumber}')">Tambah</button>
            </div>
        </div>
    `;

    renderProgress(doNumber);
}

// menampilkan list timeline
function renderProgress(doNumber) {
    const ul = document.getElementById("progressList");
    ul.innerHTML = "";

    trackingCache[doNumber].perjalanan.forEach(p => {
        const li = document.createElement("li");
        li.innerHTML = `<strong>${p.waktu}</strong> — ${p.keterangan}`;
        ul.appendChild(li);
    });
}

// tambah progres
function addProgress(doNumber) {
    const txt = document.getElementById("progressText");
    if (!txt.value.trim()) {
        alert("Isi keterangan progres dulu");
        return;
    }

    const newRecord = {
        waktu: new Date().toISOString().replace("T", " ").slice(0,19),
        keterangan: txt.value
    };

    trackingCache[doNumber].perjalanan.push(newRecord);
    saveLocal();
    renderProgress(doNumber);
    txt.value = "";
}

// Simpan ke localStorage
function saveLocal() {
    localStorage.setItem("trackingCache", JSON.stringify(trackingCache));
}

// tombol cari
async function searchDO() {
    const input = document.getElementById("searchDO").value.trim();
    if (!input) return;

    if (!dataGlobal) await loadData();
    renderTracking(input);
}

// auto load page
window.addEventListener("DOMContentLoaded", loadData);
