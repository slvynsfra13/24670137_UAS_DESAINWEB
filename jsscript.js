document.addEventListener("DOMContentLoaded", function () {

  const jam = new Date().getHours();
  let salam = "";

  if (jam >= 5 && jam <= 11) {
    salam = "Selamat Pagi";
  } else if (jam >= 12 && jam <= 14) {
    salam = "Selamat Siang";
  } else if (jam >= 15 && jam <= 17) {
    salam = "Selamat Sore";
  } else {
    salam = "Selamat Malam";
  }

  document.getElementById("greeting").innerText =
    salam + ", selamat datang di Sweet Oven!";
});
