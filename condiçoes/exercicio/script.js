function carregar() {
  var msg = window.document.getElementById("msg");
  var img = window.document.getElementById("imagem");
  var data = new Date();
  var hora = data.getHours();
  msg.innerHTML = `Agora são ${hora} Horas`;
  if (hora >= 0 && hora < 12) {
    //BOM DIA
    img.src = "manha.png";
    document.body.style.background = "#EADCC1";
  } else if (hora <= 18) {
    //BOA TARDE
    img.src = "pexels-george-desipris-858241.png";
    document.body.style.background = "#EDA046";
  } else {
    //BOA NOITE
    img.src = "noite.png";
    document.body.style.background = "#2E679C";
  }
}
