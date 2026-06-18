const bookingList = document.getElementById("bookingList");

let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

function showBookings(){

    bookingList.innerHTML = "";

    if(bookings.length === 0){
        bookingList.innerHTML = "<p>No bookings found.</p>";
        return;
    }

    bookings.forEach((booking, index) => {

        bookingList.innerHTML += `
            <div class="booking-card">

                <h3>🚜 Equipment Booking</h3>

                <p><b>👨 Farmer:</b> ${booking.farmerName}</p>
                <p><b>📱 Mobile:</b> ${booking.mobile}</p>
                <p><b>📍 Location:</b> ${booking.location}</p>
                <p><b>🚚 Additional Equipment:</b> ${booking.additionalEquipment || "None"}</p>
                <p><b>🧑‍🔧 Driver Required:</b> ${booking.driverRequired || "No"}</p>
                <p><b>👨‍🌾 Selected Driver:</b> ${booking.selectedDriver || "Not Selected"}</p>
                <p><b>📅 Date:</b> ${booking.bookingDate}</p>
                <p><b>⏰ Hours:</b> ${booking.hours}</p>
                <p><b>📝 Instructions:</b> ${booking.instructions || "No Instructions"}</p>
                <p><b>💰 Total Amount:</b> ${booking.totalAmount || "₹0"}</p>
                <p><b>📌 Status:</b> ${booking.status}</p>

                <button onclick="window.location.href='booking.html?edit=${index}'"
                    class="edit-btn">
                   ✏️ Edit
                </button>

                <button onclick="deleteBooking(${index})" class="delete-btn">
                    🗑️ Delete
                </button>

            </div>
        `;
    });
}

function deleteBooking(index){
    bookings.splice(index, 1);
    localStorage.setItem("bookings", JSON.stringify(bookings));
    showBookings();
}

function editBooking(index){

    let booking = bookings[index];

    let newDate = prompt("Enter new booking date:", booking.bookingDate);
    let newHours = prompt("Enter new number of hours:", booking.hours);
    let newInstructions = prompt("Enter new instructions:", booking.instructions);

    if(newDate !== null && newHours !== null){
        bookings[index].bookingDate = newDate;
        bookings[index].hours = newHours;
        bookings[index].instructions = newInstructions;

        localStorage.setItem("bookings", JSON.stringify(bookings));
        showBookings();
    }
}

showBookings();