const jaartallen = document.querySelectorAll("[data-year]");

const huidigJaar = new Date().getFullYear();

for (const jaar of jaartallen) {
    jaar.textContent = huidigJaar;
}