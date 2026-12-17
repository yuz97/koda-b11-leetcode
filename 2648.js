const memo = {}; // Untuk menyimpan hasil yang sudah pernah dihitung

function fibonacci(n) {
  // jika angka bernilai negatif
  if (n < 0) {
    console.log("Fibonacci bernilai kosong");
    return null; //balikin null
  }

  if (n < 2) {
    return n; //0,1+1 = 2,
  }

  if (memo[n] !== undefined) {
    return memo[n];
  }

  //Teknik ini disebut Rekursi (Recursion), yaitu kondisi di mana sebuah fungsi memanggil dirinya sendiri untuk memecah masalah besar menjadi bagian yang lebih keci
  memo[n] = fibonacci(n - 1) + fibonacci(n - 2);
  return memo[n];
}

// function* adalah generator  function jika ada tanda bintang dan kata yield hanya boleh dipasangkan dengan ini
var fibGenerator = function* () {
  let index = 0;

  while (true) {
    yield fibonacci(index++);
  }
};

let generate = fibGenerator();

console.log(generate.next().value);
console.log(generate.next().value);
console.log(generate.next().value);
console.log(generate.next().value);
console.log(generate.next().value);
console.log(generate.next().value);

// Tanpa memo: Menghitung fibonacci(40) memanggil fungsi hingga ratusan juta kali karena menghitung ulang cabang yang sama.
//  Dengan memo: fibonacci(40) cukup memanggil fungsi sekitar 40 kali saja karena setiap hasil langsung dicatat di objek memo, sehingga langsung lolos semua test case.
