const createHelloWorld = () => {
  return function (...args) {
    if (Array.isArray(args)) {
      return "Hello World";
    }
  };
};

// const f = createHelloWorld();
// console.log(f());
const f = createHelloWorld()();
console.log(f);
