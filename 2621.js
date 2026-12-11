async function sleep(millis) {
  return new Promise((resolve, reject) => {
    let success = true;
    if (!success) {
      return reject("not success");
    }

    setTimeout(() => {
      resolve();
    }, millis);
  });
}

// sleep(200).then((data) => console.log("berhasil!"));
