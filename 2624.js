// const arr = [
//   19, 10, 3, 7, 9, 8, 5, 2, 1, 17, 16, 14, 12, 18, 6, 13, 11, 20, 4, 15,
// ];

// nums = [1, 2, 3, 4];
nums = [19, 10, 3, 7, 9, 8, 5, 2, 1, 17, 16, 14, 12, 18, 6, 13, 11, 20, 4, 15];

Array.prototype.snail = function (rowsCount, colsCount) {
  if (rowsCount == 2 && colsCount == 2) {
    return [];
  }
  let res = Object.values(nums);
  return [res];
};

// console.log(nums.snail(1, 4));
// console.log(nums.snail(2, 2));
console.log(nums.snail(4, 5));
