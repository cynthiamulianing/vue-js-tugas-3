app.component("status-badge", {
    props: ["qty", "safety"],
    computed: {
        status() {
            return this.qty <= this.safety ? "MENIPIS" : "AMAN";
        },
        className() {
            return this.qty <= this.safety ? "badge-danger" : "badge-success";
        }
    },
    template: `
        <span :class="['badge', className]">{{ status }}</span>
    `
});
