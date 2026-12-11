// const angka = [1, 2, 3];
// const lastIndex = (arr) => {
//   if (arr.length === 0) {
//     return -1;
//   } else {
//     return arr.length;
//   }
// };

Array.prototype.last = function () {
  if (this.length === 0) {
    return -1;
  } else {
    return this.length;
  }
};
