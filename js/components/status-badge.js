Vue.component('status-badge', {
  template: '#tpl-status-badge',
  props: ['qty','safety'],
  computed: {
    status() {
      if (Number(this.qty) === 0) return 'kosong';
      if (Number(this.qty) < Number(this.safety)) return 'menipis';
      return 'aman';
    },
    label() {
      if (this.status === 'kosong') return 'Kosong';
      if (this.status === 'menipis') return 'Menipis';
      return 'Aman';
    },
    statusClass() {
      return {
        'badge-aman': this.status === 'aman',
        'badge-menipis': this.status === 'menipis',
        'badge-kosong': this.status === 'kosong'
      };
    }
  }
});
