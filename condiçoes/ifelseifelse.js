var idade = 15;

if (idade < 16) {
  console.log("Não vota");
} else if (idade < 18 || idade > 67) {
  console.log("Voto Opcional");
} else {
  console.log("Voto Obrigatorio");
}

var agora = new Date();
var hora = agora.getHours();
console.log(`Agora são exatamente ${hora} Horas`);

if (hora < 12) {
  console.log("Bom Dia!");
} else if (hora <= 18) {
  console.log("Boa Tarde!");
} else {
  console.log("Boa Noite!");
}
