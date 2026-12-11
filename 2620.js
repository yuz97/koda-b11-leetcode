var createCounter = function (n) {
  let count = 0;
  return function () {
    let val = n + count;
    count = count + 1;
    return val;
  };
};
