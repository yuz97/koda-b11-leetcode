var compose = function (functions) {
  return function (x) {
    for (let i = functions.length - 1; i >= 0; i--) {
      x = functions[i](x);
    }
    return x;
  };
};

//dari kanan ke kiri
const functions = [(x) => x + 1, (x) => x * x, (x) => 2 * x];
const functions2 = [(x) => 10 * x, (x) => 10 * x, (x) => 10 * x];
const function3 = [];

console.log(compose(functions)(4));
console.log(compose(functions2)(1));
console.log(compose(function3)(42));
