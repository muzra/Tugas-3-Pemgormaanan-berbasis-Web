Vue.component('ba-stock-table', {
  template: '#tpl-stock-table',
  props: ['initialData','upbjjList'],
  data() {
    return {
      items: (this.initialData && this.initialData.stok) ? JSON.parse(JSON.stringify(this.initialData.stok)) : [],
      filters: { upbjj: '', kategori: '', belowSafety: false, zeroStock: false },
      sort: { key: 'judul', dir: 'asc' },
      newItem: { kode:'', judul:'', kategori:'', upbjj:'', lokasiRak:'', harga:0, qty:0, safety:0, catatanHTML:'' },
      editing: null,
      deleting: null,
      tooltip: { show:false, html:'', top:0, left:0 }
    };
  },
  computed: {
    categoriesForSelected() {
      if (!this.filters.upbjj) return [...new Set(this.items.map(i => i.kategori))];
      return [...new Set(this.items.filter(i => i.upbjj === this.filters.upbjj).map(i => i.kategori))];
    },
    filteredAndSorted() {
      let res = this.items.slice();

      if (this.filters.upbjj) {
        res = res.filter(i => i.upbjj === this.filters.upbjj);
      }
      if (this.filters.kategori) {
        res = res.filter(i => i.kategori === this.filters.kategori);
      }
      if (this.filters.belowSafety) {
        res = res.filter(i => i.qty < i.safety);
      }
      if (this.filters.zeroStock) {
        res = res.filter(i => i.qty === 0);
      }

      const key = this.sort.key;
      const dir = this.sort.dir === 'asc' ? 1 : -1;
      res.sort((a,b) => {
        let va = a[key], vb = b[key];
        if (key === 'judul') {
          return va.localeCompare(vb) * dir;
        } else {
          return ((va || 0) - (vb || 0)) * dir;
        }
      });

      return res;
    }
  },
  methods: {
    formatCurrency(val) {
      if (typeof val !== 'number') val = Number(val) || 0;
      return 'Rp ' + val.toLocaleString('id-ID');
    },
    resetFilters() {
      this.filters = { upbjj:'', kategori:'', belowSafety:false, zeroStock:false };
    },
    addItem() {
      if (!this.newItem.kode || !this.newItem.judul) return alert('Kode & Judul wajib diisi');
      const copy = Object.assign({}, this.newItem);
      this.items.push(copy);
      this.newItem = { kode:'', judul:'', kategori:'', upbjj:'', lokasiRak:'', harga:0, qty:0, safety:0, catatanHTML:'' };
    },
    startEdit(item) {
      this.editing = Object.assign({}, item);
      this._editingOriginal = item;
    },
    saveEdit() {
      if (!this.editing) return;
      Object.assign(this._editingOriginal, this.editing);
      this.editing = null;
    },
    cancelEdit() {
      this.editing = null;
    },
    confirmDelete(item) {
      this.deleting = item;
    },
    deleteItemConfirmed() {
      const idx = this.items.indexOf(this.deleting);
      if (idx >= 0) this.items.splice(idx,1);
      this.deleting = null;
    },
    showCatatan(item, ev) {
      if (!item || !item.catatanHTML) return;
      const rectTop = ev.clientY;
      const rectLeft = ev.clientX;
      this.tooltip.html = item.catatanHTML;
      this.tooltip.show = true;
      this.tooltip.top = rectTop + 12;
      this.tooltip.left = rectLeft + 12;
    },
    hideCatatan() {
      this.tooltip.show = false;
    }
  },
  mounted() {
    // If props updated later, sync items
    this.$watch('initialData', (nv) => {
      if (nv && nv.stok) this.items = JSON.parse(JSON.stringify(nv.stok));
    });
  }
});
