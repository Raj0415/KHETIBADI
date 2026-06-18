const equipmentList = document.getElementById("equipmentList");
const bookingRequests = document.getElementById("bookingRequests");

function showEquipments(){

    let equipments =
    JSON.parse(localStorage.getItem("ownerEquipments")) || [];

    equipmentList.innerHTML = "";

    if(equipments.length === 0){
        equipmentList.innerHTML = "<p>No Equipment Added Yet</p>";
        return;
    }

    equipments.forEach((equipment, index) => {

        equipmentList.innerHTML += `
            <div class="booking-card">
                <h3>🚜 ${equipment.name}</h3>

                <p><b>Type:</b> ${equipment.type}</p>
                <p><b>Rent:</b> ₹${equipment.rent}/Hour</p>
                <p><b>Location:</b> ${equipment.location}</p>
                <p><b>Owner:</b> ${equipment.owner}</p>
                <p><b>Status:</b> ${equipment.status || "Available ✅"}</p>

                <button onclick="editEquipment(${index})" class="edit-btn">
                    ✏️ Edit
                </button>

                <button onclick="deleteEquipment(${index})" class="delete-btn">
                    🗑️ Delete
                </button>
            </div>
        `;
    });
}

function editEquipment(index){
    window.location.href = "add-equipment.html?edit=" + index;
}

function deleteEquipment(index){

    let equipments =
    JSON.parse(localStorage.getItem("ownerEquipments")) || [];

    equipments.splice(index, 1);

    localStorage.setItem(
        "ownerEquipments",
        JSON.stringify(equipments)
    );

    showEquipments();
}

function showBookingRequests(){

    let bookings =
    JSON.parse(localStorage.getItem("bookings")) || [];

    let equipments =
    JSON.parse(localStorage.getItem("ownerEquipments")) || [];

    let ownerEquipmentNames =
    equipments.map(equipment => equipment.name);

    let filteredBookings =
    bookings.filter(booking =>
        ownerEquipmentNames.includes(booking.mainEquipment)
    );

    bookingRequests.innerHTML = "";

    if(filteredBookings.length === 0){
        bookingRequests.innerHTML =
        "<p>No Booking Requests Found</p>";
        return;
    }

    filteredBookings.forEach((booking) => {

        let realIndex = bookings.indexOf(booking);

        bookingRequests.innerHTML += `
            <div class="booking-card">
                <h3>📦 Booking Request</h3>

                <p><b>👨 Farmer:</b> ${booking.farmerName}</p>
                <p><b>🚜 Equipment:</b> ${booking.mainEquipment || "Not Selected"}</p>
                <p><b>📱 Mobile:</b> ${booking.mobile}</p>
                <p><b>📍 Location:</b> ${booking.location}</p>
                <p><b>📅 Date:</b> ${booking.bookingDate}</p>
                <p><b>⏰ Hours:</b> ${booking.hours}</p>
                <p><b>💰 Amount:</b> ${booking.totalAmount || "₹0"}</p>
                <p><b>📌 Status:</b> ${booking.status}</p>

                <button onclick="approveBooking(${realIndex})" class="edit-btn">✅ Approve</button>
                <button onclick="rejectBooking(${realIndex})" class="delete-btn">❌ Reject</button>
            </div>
        `;
    });
}
function approveBooking(index){

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    let equipments = JSON.parse(localStorage.getItem("ownerEquipments")) || [];

    bookings[index].status = "Approved ✅";

    let bookedEquipmentName = bookings[index].mainEquipment;

    equipments.forEach((equipment) => {
        if(equipment.name === bookedEquipmentName){
            equipment.status = "Booked 🔴";
        }
    });

    localStorage.setItem("bookings", JSON.stringify(bookings));
    localStorage.setItem("ownerEquipments", JSON.stringify(equipments));

    showEquipments();
    showBookingRequests();
}

function rejectBooking(index){

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    let equipments = JSON.parse(localStorage.getItem("ownerEquipments")) || [];

    bookings[index].status = "Rejected ❌";

    let rejectedEquipmentName = bookings[index].mainEquipment;

    equipments.forEach((equipment) => {
        if(equipment.name === rejectedEquipmentName){
            equipment.status = "Available ✅";
        }
    });

    localStorage.setItem("bookings", JSON.stringify(bookings));
    localStorage.setItem("ownerEquipments", JSON.stringify(equipments));

    showEquipments();
    showBookingRequests();
}

showEquipments();
showBookingRequests();
function updateDashboardStats(){

    let equipments =
    JSON.parse(localStorage.getItem("ownerEquipments")) || [];

    let bookings =
    JSON.parse(localStorage.getItem("bookings")) || [];

    let approvedBookings =
    bookings.filter(booking => booking.status === "Approved ✅");

    let totalEarnings = 0;

    approvedBookings.forEach(booking => {
        let amountText = booking.totalAmount || "Total Amount: ₹0";
        let amount = parseInt(amountText.replace(/\D/g, ""));
        totalEarnings += amount;
    });

    document.getElementById("totalEquipment").innerText =
    equipments.length;

    document.getElementById("activeBookings").innerText =
    approvedBookings.length;

    document.getElementById("totalEarnings").innerText =
    "₹" + totalEarnings;
}

updateDashboardStats();