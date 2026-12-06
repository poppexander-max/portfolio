const kaart = L.map("kaart").setView([51.1276, 4.2860], 14);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
}).addTo(kaart);

L.marker([51.1276, 4.2860])
    .addTo(kaart)
    .bindPopup("Rupelmonde, Oost-Vlaanderen")
    .openPopup();