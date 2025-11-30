const AppModal = {
  props: ["show"],
  emits: ["close"],

  template: `
  <div v-if="show" class="modal-overlay" @click="$emit('close')">
    <div class="modal-box" @click.stop>
      <slot></slot>
      <button class="btn-close" @click="$emit('close')">Tutup</button>
    </div>
  </div>
  `
}
