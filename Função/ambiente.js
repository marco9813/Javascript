function parImpar(n) {
  if (n % 2 == 0) {
    return "Par";
  } else {
    return "ímpar";
  }
}

let res = parImpar(10);
console.log(res);
