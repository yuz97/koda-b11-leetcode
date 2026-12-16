const once = (fn) => {
  let res;
  return (...args) => {
    if (res === undefined) {
      res = fn(...args);
      return res;
    }
    return undefined;
  };
};

// const fn = (a, b, c) => a + b + c;
fn = (a, b, c) => a * b * c;
const onceFn = once(fn);

// console.log(onceFn(1, 2, 3));
console.log(onceFn(5, 7, 4));
