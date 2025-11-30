// order-form.js
const OrderForm = {
  // 1️⃣ Data / state
  data() {
    return {
      orders: [],
      editIndex: null,
      form: {
        id: "",
        nama: "",
        qty: null,
        pemesan: "",
        tanggal: "",
        catatan: ""
      }
    };
  },

  // 2️⃣ Lifecycle
  mounted() {
    const saved = localStorage.getItem("orders");
    if (saved) this.orders = JSON.parse(saved);
  },

  // 3️⃣ Methods
  methods: {
    resetForm() {
      this.form = {
        id: "",
        nama: "",
        qty: null,
        pemesan: "",
        tanggal: "",
        catatan: ""
      };
      this.editIndex = null;
    },

    saveOrder() {
      if (!this.form.nama || !this.form.qty || !this.form.pemesan || !this.form.tanggal) {
        alert("Isi semua field wajib!");
        return;
      }

      if (this.editIndex === null) {
        // Tambah baru
        this.form.id = "ORD-" + Date.now();
        this.orders.push({ ...this.form });
      } else {
        // Update
        this.orders[this.editIndex] = { ...this.form };
      }

      localStorage.setItem("orders", JSON.stringify(this.orders));
      this.resetForm();
    },

    editOrder(i) {
      this.editIndex = i;
      this.form = { ...this.orders[i] };
    },

    deleteOrder(i) {
      if (confirm("Yakin ingin menghapus order ini?")) {
        this.orders.splice(i, 1);
        localStorage.setItem("orders", JSON.stringify(this.orders));
        this.resetForm();
      }
    },

    cancelEdit() {
      this.resetForm();
    }
  },

  // 4️⃣ Template di akhir
  template: `
  <div class="order-container">

    <!-- TITLE -->
    <h2 style="margin-bottom:10px;">📦 Form Order Bahan Ajar</h2>
    <hr/>

    <!-- FORM -->
    <form @submit.prevent="saveOrder" class="order-form">

      <div class="row">
        <label>Nama Item:</label>
        <input v-model="form.nama" type="text" placeholder="Contoh: Modul Pemrograman" required/>
      </div>

      <div class="row">
        <label>Jumlah:</label>
        <input v-model.number="form.qty" type="number" min="1" placeholder="0" required/>
      </div>

      <div class="row">
        <label>Pemesan / Unit:</label>
        <input v-model="form.pemesan" type="text" placeholder="UPBJJ / Fakultas / Instansi" required/>
      </div>

      <div class="row">
        <label>Tanggal:</label>
        <input v-model="form.tanggal" type="date" required/>
      </div>

      <div class="row">
        <label>Catatan:</label>
        <textarea v-model="form.catatan" placeholder="Keterangan tambahan"></textarea>
      </div>

      <div class="btn-group">
        <button type="submit" class="btn-save">
          {{ editIndex === null ? 'Simpan Order' : 'Update Order' }}
        </button>

        <button v-if="editIndex !== null" type="button" @click="cancelEdit" class="btn-cancel">
          Cancel
        </button>
      </div>

    </form>

    <!-- TABEL DATA ORDER -->
    <h3 style="margin-top:40px;">📑 Data Order Tersimpan</h3>

    <table class="order-table" v-if="orders.length > 0">
      <thead>
        <tr>
          <th>No</th>
          <th>Item</th>
          <th>Qty</th>
          <th>Pemesan</th>
          <th>Tanggal</th>
          <th>Catatan</th>
          <th>Aksi</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(item, i) in orders" :key="item.id">
          <td>{{ i + 1 }}</td>
          <td>{{ item.nama }}</td>
          <td>{{ item.qty }}</td>
          <td>{{ item.pemesan }}</td>
          <td>{{ item.tanggal }}</td>
          <td>{{ item.catatan }}</td>
          <td>
            <button @click="editOrder(i)" class="btn-edit">Edit</button>
            <button @click="deleteOrder(i)" class="btn-del">Hapus</button>
          </td>
        </tr>
      </tbody>
    </table>

    <div v-else style="margin-top:20px;">
      <i>Belum ada order tersimpan...</i>
    </div>

  </div>
  `
};
