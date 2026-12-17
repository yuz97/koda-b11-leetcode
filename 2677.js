var chunck = function (arr, size) {
  let res = 0;
  let newArr = [];
  let hasil = [];
  for (let i = 0; i < arr.length; i++) {
    res = arr[i];
    newArr.push(res);

    if (newArr.length === size) {
      hasil.push(newArr);
      newArr = [];
    }
  }

  //tetap eksekusi panjang array jika lebih besar dari 0 meskipun gak berpasangan
  if (newArr.length > 0) {
    hasil.push(newArr);
  }
  return hasil;
};

// let input = [1, 2, 3, 4, 5];
// let input = [1, 9, 6, 3, 2];
// console.log(chunck(input, 3));
