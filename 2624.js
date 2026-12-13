Array.prototype.snail = function (rowsCount, colsCount) {
  if (rowsCount * colsCount !== this.length) {
    return [];
  }

  let hasil = [];
  for (let r = 0; r < rowsCount; r++) {
    hasil.push([]);
  }

  let baris = 0;
  let kolom = 0;
  let arahKeBawah = true;

  for (let i = 0; i < this.length; i++) {
    hasil[baris][kolom] = this[i];

    if (arahKeBawah) {
      baris++;
      if (baris === rowsCount) {
        baris = rowsCount - 1;
        kolom++;
        arahKeBawah = false;
      }
    } else {
      baris--;
      if (baris < 0) {
        baris = 0;
        kolom++;
        arahKeBawah = true;
      }
    }
  }

  return hasil;
};
