const map = L.map("map").setView([28.9845, 77.7064], 12);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19
}).addTo(map);


// Owner Added Equipment Markers

let equipments =
JSON.parse(localStorage.getItem("ownerEquipments")) || [];

equipments.forEach(equipment => {

    if(equipment.lat && equipment.lng){

        const equipmentIcon = L.divIcon({
            html: "🚜",
            className: "map-icon",
            iconSize: [45, 45]
        });

        L.marker(
            [equipment.lat, equipment.lng],
            { icon: equipmentIcon }
        )
        .addTo(map)
        .bindPopup(`
            <b>🚜 ${equipment.name}</b><br>
            Type: ${equipment.type}<br>
            Rent: ₹${equipment.rent}/Hour<br>
            Location: ${equipment.location}<br>
            Owner: ${equipment.owner}
        `);
    }

});


// Registered Driver Markers

let drivers =
JSON.parse(localStorage.getItem("drivers")) || [];

drivers.forEach(driver => {

    if(driver.lat && driver.lng){

        const driverIcon = L.divIcon({
            html: `<img src="${driver.photo}" class="driver-map-photo">`,
            className: "",
            iconSize: [50, 50]
        });

        L.marker(
            [driver.lat, driver.lng],
            { icon: driverIcon }
        )
        .addTo(map)
        .bindPopup(`
            <b>${driver.name}</b><br>
            Driver<br>
            Fare: ₹${driver.fare}/Hour<br>
            Status: ${driver.availability}
        `);
    }
    setTimeout(function(){
        map.invalidateSize();
    }, 500);

});