new Vue({
  el: '#app',
  data() {
    return {
      tab: 'stok',
      data: {},
      loaded: false
    };
  },
  created() {
    fetch('data/dataBahanAjar.json').then(r => r.json()).then(j => { this.data = j; this.loaded = true; }).catch(e => {
      console.error('Gagal load JSON', e);
      this.data = { upbjjList:[], paket:[], stok:[], doList:[] };
      this.loaded = true;
    });
  }
});
