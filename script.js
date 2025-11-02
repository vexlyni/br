// HTML'deki buton ve alanları bul
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const result = document.getElementById("result");
const resultImg = document.getElementById("resultImg");
const resultText = document.getElementById("resultText");

// Her buton için resim ve yazı tanımla
const data = {
  1: {
    img: "images/kedi.jpg.jpeg", // 1. buton resmi
    text: "ben turkiyeye geliyom merak ettigin icin sagol"
  },
  2: {
    img: "images/keda.jpg.jpeg", // 2. buton resmi
    text: "ben turkiyeye geliyom"
  }
};

// Buton 1 tıklanınca
btn1.addEventListener("click", () => {
  showResult(data[1]);
});

// Buton 2 tıklanınca
btn2.addEventListener("click", () => {
  showResult(data[2]);
});

// Sonucu gösteren fonksiyon
function showResult(choice) {
  resultImg.src = choice.img;
  resultText.textContent = choice.text;
  result.classList.remove("hidden");
}