function verificar() {
  let data = new Date();
  let ano = data.getFullYear();
  let fano = document.getElementById("fano");
  let res = document.querySelector("div#res");
  if (fano.value.length == 0 || Number(fano.value) > ano) {
    window.alert("[ERRO] Verifique os dados e tente novamente!");
  } else {
    let sex = document.getElementsByName("radsex");
    let idade = ano - Number(fano.value);
    let genero = "";
    let img = document.createElement("img");
    img.setAttribute("id", "foto");
    if (sex[0].checked) {
      genero = "HOMEM";
      if (idade >= 0 && idade < 10) {
        //CRIANÇA
        img.setAttribute("src", "bebehomem.png");
      } else if (idade < 21) {
        //JOVEM
        img.setAttribute("src", "jovemhomem.png");
      } else if (idade < 50) {
        //ADULTO
        img.setAttribute("src", "adultohomem.png");
      } else {
        //IDOSO
        img.setAttribute("src", "idosohomem.png");
      }
    } else if (sex[1].checked) {
      genero = "MULHER";
      if (idade >= 0 && idade < 10) {
        //CRIANÇA
        img.setAttribute("src", "bebemulher.png");
      } else if (idade < 21) {
        //JOVEM
        img.setAttribute("src", "jovemmulher.png");
      } else if (idade < 50) {
        //ADULTO
        img.setAttribute("src", "adultomulher.png");
      } else {
        //IDOSO
        img.setAttribute("src", "idosamulher.png");
      }
    }
    res.style.textAlign = "center";
    res.innerHTML = `Detectamos ${genero} com a idade de ${idade} anos`;
    res.appendChild(img);
  }
}
