var ArrayWrapper = function (nums) {
  this.nums = nums;
};

ArrayWrapper.prototype.valueOf = function () {
  let total = 0;
  for (let i = 0; i < this.nums.length; i++) {
    total = total + this.nums[i];
  }
  return total;
};

ArrayWrapper.prototype.toString = function () {
  return `[${this.nums}]`;
};

const nums = [
  [1, 2],
  [3, 4],
];
const operation = "String";

const obj1 = new ArrayWrapper(nums[0]);
const obj2 = new ArrayWrapper(nums[1]);
if (operation === "Add") {
  console.log(obj1 + obj2);
} else if (operation === "String") {
  console.log(String(obj1));
  console.log(String(obj2));
}
