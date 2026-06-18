const homeMap = L.map("homePreviewMap", {
    zoomControl: true
}).setView([28.9845, 77.7064], 12);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "Leaflet"
}).addTo(homeMap);

let equipments =
JSON.parse(localStorage.getItem("ownerEquipments")) || [];

equipments.forEach(equipment => {
    if(equipment.lat && equipment.lng){
        L.marker([equipment.lat, equipment.lng])
        .addTo(homeMap)
        .bindPopup("🚜 " + equipment.name);
    }
});

setTimeout(() => {
    homeMap.invalidateSize();
}, 300);