let amigo = {
  nome: "josé",
  sexo: "M",
  peso: 85.2,
  engordar(p = 0) {
    console.log("engordou");
    this.peso += p;
  },
};
console.log(amigo.peso);
amigo.engordar(5);
console.log(`O ${amigo.nome} pesa ${amigo.peso}Kg`);
