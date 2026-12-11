var checkIfInstanceOf = function (obj, classFunction) {
  if (
    obj === null ||
    obj === undefined ||
    typeof classFunction !== "function"
  ) {
    return false;
  } else if (typeof obj === "number") {
    return classFunction === Number || classFunction === Object;
  } else if (typeof obj === "string") {
    return classFunction === String || classFunction === Object;
  } else if (typeof obj === "bigint") {
    return classFunction === BigInt || classFunction === Object;
  } else if (typeof obj === "boolean") {
    return classFunction === Boolean || classFunction === Object;
  } else if (typeof obj === "symbol") {
    return classFunction === Symbol || classFunction === Object;
  } else if (
    typeof obj === "object" ||
    typeof obj === "function" ||
    typeof obj === "undefined"
  ) {
    return obj instanceof classFunction;
  } else {
    return false;
  }
};

console.log(checkIfInstanceOf(5, Number));
class Animal {}
class Dog extends Animal {}
checkIfInstanceOf(new Dog(), Animal);
