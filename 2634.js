var filter = function (arr, fn) {
  let index = 0;
  let newArray = [];
  for (let i = 0; i < arr.length; i++) {
    if (fn(arr[i], i)) {
      newArray[index] = arr[i];
      index++;
    }
  }
  return newArray;
};

// arr = [0, 10, 20, 30];
// fn = function greaterThan10(n) {
//   return n > 10;
// };

// arr = [1, 2, 3];
// fn = function firstIndex(n, i) {
//   return i === 0;
// };

arr = [-2, -1, 0, 1, 2];
fn = function plusOne(n) {
  return n + 1;
};

let res = filter(arr, fn);
console.log(res);
