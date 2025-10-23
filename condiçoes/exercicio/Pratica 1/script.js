function carregar() {
  let msg = document.getElementById("msg");
  let foto = document.querySelector("img#imagem");
  let data = new Date();
  let hora = data.getHours();
  msg.innerHTML = `Agora são Exatamente ${hora} Horas`;
  if (hora >= 5 && hora < 12) {
    foto.src = "manha.png";
    document.body.style.background = "#D5C8A5";
  } else if (hora <= 18) {
    foto.src = "pexels-george-desipris-858241.png";
    document.body.style.background = "#ED9D46";
  } else {
    foto.src = "noite.png";
    document.body.style.background = "#27637F";
  }
}
