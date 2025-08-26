// Tahun otomatis
document.getElementById("year").textContent = new Date().getFullYear();

// Toggle menu mobile
const menuBtn = document.querySelector(".menu-toggle");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  nav.classList.toggle("show");
});

// Form kontak sederhana
const form = document.getElementById("form-kontak");
form.addEventListener("submit", e => {
  e.preventDefault();
  alert("Pesan terkirim! (contoh demo, sambungkan ke backend/email)");
  form.reset();
});
