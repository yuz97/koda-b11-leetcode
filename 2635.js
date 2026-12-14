var map = function (arr, fn) {
  let res = 0;
  let newArray = [];
  for (let i = 0; i < arr.length; i++) {
    res = fn(arr[i], i);
    newArray.push(res);
  }
  return newArray;
};

const arr = [10, 20, 30];
// const fn = function plusone(n) {
//   return n + 1;
// };

// const fn = function plusI(n, i) {
//   return n + i;
// };

const fn = function constant() {
  return 42;
};

console.log(map(arr, fn));
