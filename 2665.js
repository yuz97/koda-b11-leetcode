var createCounter = function (init) {
  let current = init;
  return {
    increment: () => {
      return (current = current + 1);
    },
    reset: () => {
      return (current = init);
    },
    decrement: () => {
      return (current = current - 1);
    },
  };
  return res;
};

const count = createCounter(0);
const res = count.increment();
const res2 = count.increment();
const res4 = count.reset();
const res3 = count.decrement();
const res5 = count.reset();
// console.log(res, res4, res3);
console.log(res, res2, res3, res4, res5);
