Vue.component('do-tracking', {
  template: '#tpl-do-tracking',
  props: ['initialData','upbjjList','paketList'],
  data() {
    return {
      doList: (this.initialData && this.initialData.doList) ? JSON.parse(JSON.stringify(this.initialData.doList)) : [],
      searchQuery: '',
      newDO: { nim:'', nama:'', ekspedisi:'', kodePaket:'', tanggalKirim: '' },
      trackingOpen: null,
      progressText: ''
    };
  },
  computed: {
    generatedDO() {
      const year = new Date().getFullYear();
      const seq = this.doList.length + 1;
      return `DO${year}-${String(seq).padStart(3,'0')}`;
    },
    selectedPaket() {
      return this.paketList.find(p => p.kode === this.newDO.kodePaket) || null;
    },
    visibleDOs() {
      if (!this.searchQuery) return this.doList;
      const q = this.searchQuery.toLowerCase();
      return this.doList.filter(d => (d.nomor || '').toLowerCase().includes(q) || (d.nim || '').toLowerCase().includes(q));
    }
  },
  methods: {
    doSearch() {},
    clearSearch() { this.searchQuery = ''; },
    formatCurrency(val) { if (!val) return 'Rp 0'; return 'Rp ' + Number(val).toLocaleString('id-ID'); },
    formatDateDisplay(val) {
      if (!val) return '-';
      try {
        const d = new Date(val);
        if (isNaN(d)) return val;
        return d.toLocaleDateString('id-ID', { day:'numeric', month:'long', year:'numeric' });
      } catch(e){ return val; }
    },
    addDO() {
      if (!this.newDO.nim || !this.newDO.nama || !this.newDO.kodePaket) return alert('Isi NIM, Nama, dan Paket');
      const nomor = this.generatedDO;
      const tanggal = this.newDO.tanggalKirim || new Date().toISOString().slice(0,10);
      const newObj = {
        nomor,
        nim: this.newDO.nim,
        nama: this.newDO.nama,
        ekspedisi: this.newDO.ekspedisi || '',
        kodePaket: this.newDO.kodePaket,
        tanggalKirim: tanggal,
        progress: [{ waktu: this.nowString(), keterangan: 'DO dibuat' }]
      };
      this.doList.push(newObj);
      this.newDO = { nim:'', nama:'', ekspedisi:'', kodePaket:'', tanggalKirim: '' };
    },
    nowString() {
      const d = new Date();
      const pad = n => String(n).padStart(2,'0');
      return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    },
    getPaketHarga(kode) {
      const p = this.paketList.find(x => x.kode === kode);
      return p ? p.harga : 0;
    },
    openTracking(doObj) {
      this.trackingOpen = doObj;
      this.progressText = '';
    },
    addProgress() {
      if (!this.trackingOpen) return;
      if (!this.progressText) return;
      this.trackingOpen.progress.push({ waktu: this.nowString(), keterangan: this.progressText });
      this.progressText = '';
    }
  },
  mounted() {
    this.$watch('initialData', (nv) => {
      if (nv && nv.doList) this.doList = JSON.parse(JSON.stringify(nv.doList));
    });
  }
});
