var reduce = function (nums, fn, init) {
  let total = 0;
  let totalIndex = init;
  if (typeof nums === "[]") {
    return 0;
  }

  if (init === 0) {
    for (let i = 0; i < nums.length; i++) {
      total = fn(total, nums[i]);
    }
    return total;
  } else {
    for (let i = 0; i < nums.length; i++) {
      total += nums[i];
      if (total == 0) {
        return 0;
      } else {
        totalIndex = fn(totalIndex, nums[i]);
      }
    }
    return totalIndex;
  }
};

let nums = [1, 2, 8, 3, 10, 23];
// let nums = [0];
// console.log(reduce(nums, 0, 0));
// console.log(reduce(nums, 0, 100));

function sum(accum, curr) {
  return (curr + accum) % 2;
}
console.log(reduce(nums, sum, 25));
