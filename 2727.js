var isEmpty = function (obj) {
  if (JSON.stringify(obj) === "{}" || JSON.stringify(obj) === "[]") {
    return true;
  } else if (JSON.stringify(obj) || Array.isArray(obj)) {
    return false;
  } else {
    return false;
  }
};

const arr = { x: 5, y: 42 };
const arr2 = [null, false, 0];
const arr3 = {};

console.log(isEmpty(arr));
console.log(isEmpty(arr2));
console.log(isEmpty(arr3));
