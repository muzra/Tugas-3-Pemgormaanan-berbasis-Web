const ApiService = {
  async fetchData(path) {
    const res = await fetch(path);
    if (!res.ok) throw new Error('Gagal fetch ' + path);
    return res.json();
  }
};
