function contar() {
  let ini = window.document.getElementById("txti");
  let fim = window.document.querySelector("input#txtf");
  let passos = window.document.getElementById("txtp");
  let res = window.document.getElementById("res");

  if (
    ini.value.length == 0 ||
    fim.value.length == 0 ||
    passos.value.length == 0
  ) {
    res.innerHTML = "Impossivel Contar";
    window.alert("[ERRO] Está faltando dados!");
  } else {
    res.innerHTML = "Contando: <br>";
    let i = Number(ini.value);
    let f = Number(fim.value);
    let p = Number(passos.value);

    if (p <= 0) {
      window.alert("Passo invalido! Considerando passo 1");
      p = 1;
    }

    if (i < f) {
      // CONTAGEM CRESCENTE
      for (let c = i; c <= f; c += p) {
        res.innerHTML += ` ${c} \u{1F449} `;
      }
    } else {
      // CONTAGEM REGRESSIVA
      for (let c = i; c >= f; c -= p) {
        res.innerHTML += ` ${c} \u{1F449} `;
      }
    }
    res.innerHTML += ` \u{1F3c1}`;
  }
}
