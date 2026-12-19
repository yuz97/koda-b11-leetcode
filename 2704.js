var expect = function (val) {
  const toBe = (number) => {
    if (val !== number || val === null) {
      throw new Error("Not Equal");
    }

    return true;
  };

  const notToBe = (number) => {
    if (val !== number) {
      return true;
    } else {
      throw new Error("Equal");
    }
  };
  return { toBe, notToBe };
};

// const res = expect(5).toBe(5);
const res = expect({}).toBe({});
// const res = expect(5).toBe(null);
// const res = expect(5).notToBe(null);
// const res = expect(5).notToBe(5);
console.log(res);
