let num = [5, 8, 9, 3];
num[4] = 6;
num.push(7);
//console.log(num.length);
num.sort();

console.log(num);

let pos = num.indexOf(5);
if (pos == -1) {
  console.log("Valor não encontrado");
} else {
  console.log(`Valor na posição ${pos}`);
}
