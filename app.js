const app = Vue.createApp({
  data() {
    return {
      tab: "stok",
      data: {
        stok: [],
        upbjjList: [],
        kategoriList: [],
        tracking: [],
        paket: [],
        pengirimanList: []
      },
      loading: true,
      error: null
    }
  },

  async mounted() {
    try {
      const result = await ApiService.loadData()
      this.data = result
    } catch (err) {
      console.error(err)
      this.error = "Gagal memuat database JSON"
    } finally {
      this.loading = false
    }
  },

  methods:{
    changeTab(v){
      this.tab = v
      window.scrollTo(0,0)
    }
  }
})

app.component("stock-table", StockTable)
app.component("do-tracking", DoTracking)
app.component("order-form", OrderForm)
app.component("status-badge", StatusBadge)
app.component("app-modal", AppModal)

app.mount("#app")
