export default {
    props: ["data", "upbjjList", "kategoriList"],
    emits: ["update"],
    data() {
        return {
            selectedUpbjj: "",
            selectedKategori: "",
            sortBy: "",
            isSafety: false,

            showForm: false,
            mode: "add",
            editIndex: null,
            form: {
                kode: "",
                judul: "",
                kategori: "",
                upbjj: "",
                lokasiRak: "",
                harga: 0,
                qty: 0,
                safety: 0,
                catatanHTML: ""
            }
        };
    },

    computed: {
        kategoriListFiltered() {
            if (!this.selectedUpbjj) return this.kategoriList;
            return [...new Set(this.data
                .filter(x => x.upbjj === this.selectedUpbjj)
                .map(x => x.kategori)
            )];
        },

        filteredData() {
            let hasil = [...this.data];

            if (this.selectedUpbjj)
                hasil = hasil.filter(x => x.upbjj === this.selectedUpbjj);

            if (this.selectedKategori)
                hasil = hasil.filter(x => x.kategori === this.selectedKategori);

            if (this.isSafety)
                hasil = hasil.filter(x => x.qty <= x.safety);

            if (this.sortBy)
                hasil.sort((a, b) => a[this.sortBy] > b[this.sortBy] ? 1 : -1);

            return hasil;
        }
    },

    methods: {
        /* RESET */
        resetFilter() {
            this.selectedUpbjj = "";
            this.selectedKategori = "";
            this.sortBy = "";
            this.isSafety = false;
        },

        /* STATUS */
        statusText(x) {
            if (x.qty === 0) return "Kosong";
            if (x.qty <= x.safety) return "Menipis";
            return "Aman";
        },
        statusClass(x) {
            if (x.qty === 0) return "kosong";
            if (x.qty <= x.safety) return "menipis";
            return "aman";
        },

        /* FORM OPEN */
        addNew() {
            this.mode = "add";
            this.editIndex = null;
            this.form = {
                kode: "",
                judul: "",
                kategori: "",
                upbjj: "",
                lokasiRak: "",
                harga: 0,
                qty: 0,
                safety: 0,
                catatanHTML: ""
            };
            this.showForm = true;
        },

        editItem(item) {
            this.mode = "edit";
            this.editIndex = this.data.findIndex(v => v.kode === item.kode);
            this.form = structuredClone(item);
            this.showForm = true;
        },

        /* SAVE */
        saveItem() {
  if (!this.form.kode || !this.form.judul) {
    Swal.fire("Lengkapi Data!", "Kode dan Judul wajib.", "warning");
    return;
  }

  const clone = structuredClone(this.form);
  if (this.mode === "add") {
    this.data.push(clone);
  } else {
    this.data.splice(this.editIndex, 1, clone);
  }

  // FIX STORAGE
  localStorage.setItem("stokData", JSON.stringify(this.data));
  this.$emit("update", this.data);
  this.showForm = false;
},

        /* DELETE */
        deleteItem(item) {
  const idx = this.data.findIndex(v => v.kode === item.kode);
  if (idx === -1) return;

  Swal.fire({
    icon: "warning",
    title: "Hapus data?",
    text: `${item.kode} — ${item.judul}`,
    showCancelButton: true
  }).then(res => {
    if (res.isConfirmed) {
      this.data.splice(idx, 1);

      // FIX STORAGE
      localStorage.setItem("stokData", JSON.stringify(this.data));
      this.$emit("update", this.data);
    }
  });
}
    },

    mounted() {
        // load dari local storage
        const lc = localStorage.getItem("stokBA");
        if (lc) {
            try {
                const parse = JSON.parse(lc);
                if (Array.isArray(parse)) {
                    this.$emit("update", parse);
                }
            } catch (e) {
                console.error("Error parsing stokBA from localStorage:", e);
            }
        }
    },

    template: `
    <div>
        <h2>Informasi Stok Bahan Ajar</h2>

        <div style="text-align:right;margin-bottom:10px;">
            <button class="btn-primary" @click="addNew">+ Tambah Buku</button>
        </div>

        <!-- Filter -->
        <div class="filter-container">
            <select v-model="selectedUpbjj">
                <option value="">Pilih UPBJJ</option>
                <option v-for="u in upbjjList" :key="u">{{u}}</option>
            </select>

            <select v-model="selectedKategori">
                <option value="">Semua Kategori</option>
                <option v-for="k in kategoriListFiltered" :key="k">{{k}}</option>
            </select>

            <select v-model="sortBy">
                <option value="">Sortir</option>
                <option value="judul">Judul</option>
                <option value="qty">Jumlah</option>
                <option value="harga">Harga</option>
            </select>

            <label>
                <input type="checkbox" v-model="isSafety"> Stok Menipis/Kosong
            </label>

            <button class="btn-primary" @click="resetFilter">Reset</button>
        </div>

        <!-- Table -->
        <table>
            <thead>
                <tr>
                    <th>Kode</th>
                    <th>Judul</th>
                    <th>Kategori</th>
                    <th>UPBJJ</th>
                    <th>Lokasi Rak</th>
                    <th>Harga</th>
                    <th>Qty</th>
                    <th>Safety</th>
                    <th>Status</th>
                    <th>Catatan</th>
                    <th>Aksi</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="item in filteredData" :key="item.kode">
                    <td>{{item.kode}}</td>
                    <td>{{item.judul}}</td>
                    <td>{{item.kategori}}</td>
                    <td>{{item.upbjj}}</td>
                    <td>{{item.lokasiRak}}</td>
                    <td>{{item.harga}}</td>
                    <td>{{item.qty}}</td>
                    <td>{{item.safety}}</td>

                    <td :class="statusClass(item)">{{statusText(item)}}</td>
                    <td v-html="item.catatanHTML"></td>

                    <td>
                        <button class="edit" @click="editItem(item)">Edit</button>
                        <button class="delete" @click="deleteItem(item)">Hapus</button>
                    </td>
                </tr>
            </tbody>
        </table>

        <!-- Form Modal -->
        <div v-if="showForm" class="modal-bg">
            <div class="modal-box">
                <h3>{{mode==='add'?'Tambah Buku':'Edit Buku'}}</h3>

                <label>Kode</label>
                <input v-model="form.kode">

                <label>Judul</label>
                <input v-model="form.judul">

                <label>Kategori</label>
                <select v-model="form.kategori">
                    <option v-for="k in kategoriList" :value="k">{{k}}</option>
                </select>

                <label>UPBJJ</label>
                <select v-model="form.upbjj">
                    <option v-for="u in upbjjList" :value="u">{{u}}</option>
                </select>

                <label>Lokasi Rak</label>
                <input v-model="form.lokasiRak">

                <label>Harga</label>
                <input type="number" v-model.number="form.harga">

                <label>Qty</label>
                <input type="number" v-model.number="form.qty">

                <label>Safety</label>
                <input type="number" v-model.number="form.safety">

                <label>Catatan HTML</label>
                <textarea v-model="form.catatanHTML"></textarea>

                <div style="text-align:right;">
                    <button class="btn-primary" @click="saveItem">Simpan</button>
                    <button class="delete" @click="showForm=false">Batal</button>
                </div>
            </div>
        </div>
    </div>
    `
}
