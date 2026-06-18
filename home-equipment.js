document.addEventListener("DOMContentLoaded", function(){

    const ownerCards = document.getElementById("ownerEquipmentCards");

    if(!ownerCards){
        console.log("ownerEquipmentCards not found");
        return;
    }

    let ownerEquipments =
    JSON.parse(localStorage.getItem("ownerEquipments")) || [];

    ownerCards.innerHTML = "";

    ownerEquipments.forEach((equipment, index) => {
        ownerCards.innerHTML += `
            <div class="card">
                <img src="${equipment.photo || 'image/tractor.jpg'}" alt="Equipment">

                <h3>🚜 ${equipment.name}</h3>
                <p>Type: ${equipment.type}</p>
                <p>₹${equipment.rent} / Hour</p>
                <p>${equipment.location}</p>

                <button onclick="bookOwnerEquipment('${equipment.name}')">
                    Book Now
                </button>
            </div>
        `;
    });
});
if(ownerCards.children.length > 1){
    ownerCards.classList.add("has-many");
}
else{
    ownerCards.classList.remove("has-many");
}

function bookOwnerEquipment(name){
    window.location.href =
    "booking.html?equipment=" + encodeURIComponent(name);
}

function scrollLeftCards(){
    document.getElementById("ownerEquipmentCards")
    .scrollBy({ left:-350, behavior:"smooth" });
}

function scrollRightCards(){
    document.getElementById("ownerEquipmentCards")
    .scrollBy({ left:350, behavior:"smooth" });
}