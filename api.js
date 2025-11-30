// ==========================================
// api.js — Service untuk mengambil data JSON
// ==========================================

const ApiService = {
  async loadData() {
    try {
      const res = await fetch("./data/dataBahanAjar.json", {
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-cache"
        }
      });

      if (!res.ok) throw new Error("Gagal membaca file JSON");

      return await res.json();
    } catch (error) {
      console.error("API ERROR:", error);
      throw error;
    }
  }
};
