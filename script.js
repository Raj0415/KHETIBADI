function saveBooking(){

    const urlParams = new URLSearchParams(window.location.search);
    const editIndex = urlParams.get("edit");

    const booking = {
        farmerName: document.getElementById("farmerName").value,
        mobile: document.getElementById("mobile").value,
        location: document.getElementById("location").value,
        mainEquipment: document.getElementById("mainEquipment").value,
        additionalEquipment: document.getElementById("additionalEquipment").value,
        bookingDate: document.getElementById("bookingDate").value,
        hours: document.getElementById("hours").value,
        driverRequired: document.getElementById("driverRequired").value,
    
        selectedDriver: document.getElementById("selectedDriver")
            ? document.getElementById("selectedDriver").value
            : "",
    
        instructions: document.getElementById("instructions").value,
    
        totalAmount: document.getElementById("totalAmount")
            ? document.getElementById("totalAmount").innerText
            : "₹0",
    
        status: "Pending"
    };

    if(
        booking.farmerName === "" ||
        booking.mobile === "" ||
        booking.location === "" ||
        booking.mainEquipment === "" ||
        booking.bookingDate === "" ||
        booking.hours === "" ||
        booking.driverRequired === ""
    ){
        document.getElementById("message").innerText =
        "Please fill all required fields!";
        return;
    }

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    if(editIndex !== null){
        bookings[editIndex] = booking;
        document.getElementById("message").innerText =
        "Booking Updated Successfully!";
    }
    else{
        bookings.push(booking);
        document.getElementById("message").innerText =
        "Booking Saved Successfully!";
    }

    localStorage.setItem("bookings", JSON.stringify(bookings));
}


function saveEquipment(){

    const file = document.getElementById("equipmentPhoto").files[0];

    const name = document.getElementById("equipmentName").value.trim();
    const type = document.getElementById("equipmentType").value.trim();
    const rent = document.getElementById("rentPerHour").value.trim();
    const location = document.getElementById("equipmentLocation").value.trim();
    const owner = document.getElementById("ownerName").value.trim();

    if(name === "" || type === "" || rent === "" || location === "" || owner === "" || !file){
        document.getElementById("message").innerText =
        "Please fill all fields and upload photo!";
        return;
    }

    document.getElementById("message").innerText =
    "Getting current location...";

    navigator.geolocation.getCurrentPosition(function(position){

        const equipment = {
            name: name,
            type: type,
            rent: rent,
            location: location,
            owner: owner,
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            status: "Available ✅",
            photo: ""
        };

        const reader = new FileReader();

        reader.onload = function(){
            equipment.photo = reader.result;

            let equipments =
            JSON.parse(localStorage.getItem("ownerEquipments")) || [];

            equipments.push(equipment);

            localStorage.setItem(
                "ownerEquipments",
                JSON.stringify(equipments)
            );

            document.getElementById("message").innerText =
            "Equipment Saved Successfully!";
        };

        reader.readAsDataURL(file);

    }, function(){
        document.getElementById("message").innerText =
        "Location permission required to save equipment!";
    });
}


function saveDriver(){

    const file = document.getElementById("driverPhoto").files[0];

    const name = document.getElementById("driverName").value.trim();
    const age = document.getElementById("driverAge").value.trim();
    const mobile = document.getElementById("driverMobile").value.trim();
    const address = document.getElementById("driverAddress").value.trim();
    const experience = document.getElementById("driverExperience").value.trim();
    const fare = document.getElementById("driverFare").value.trim();
    const availability = document.getElementById("driverAvailability").value;

    if(name === "" || age === "" || mobile === "" || address === "" || experience === "" || fare === "" || availability === "" || !file){
        document.getElementById("message").innerText =
        "Please fill all fields and upload photo!";
        return;
    }

    document.getElementById("message").innerText =
    "Getting current location...";

    navigator.geolocation.getCurrentPosition(function(position){

        const driver = {
            name: name,
            age: age,
            mobile: mobile,
            address: address,
            experience: experience,
            fare: fare,
            availability: availability,
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            photo: ""
        };

        const reader = new FileReader();

        reader.onload = function(){
            driver.photo = reader.result;

            let drivers =
            JSON.parse(localStorage.getItem("drivers")) || [];

            drivers.push(driver);

            localStorage.setItem("drivers", JSON.stringify(drivers));

            document.getElementById("message").innerText =
            "Driver Profile Saved Successfully!";
        };

        reader.readAsDataURL(file);

    }, function(){
        document.getElementById("message").innerText =
        "Location permission required to save driver!";
    });
}


function calculateAmount(){

    const hours = Number(document.getElementById("hours").value);
    const mainEquipment = document.getElementById("mainEquipment").value;

    let equipments =
    JSON.parse(localStorage.getItem("ownerEquipments")) || [];

    let selectedEquipment =
    equipments.find(equipment => equipment.name === mainEquipment);

    let ratePerHour = selectedEquipment
        ? Number(selectedEquipment.rent)
        : 500;

    let total = hours * ratePerHour;

    document.getElementById("totalAmount").innerText =
    "₹" + total;
}


function toggleDriverSelect(){

    const driverRequired = document.getElementById("driverRequired");
    const driverBox = document.getElementById("driverSelectBox");
    const selectedDriver = document.getElementById("selectedDriver");

    if(!driverRequired || !driverBox) return;

    if(driverRequired.value === "Yes"){
        driverBox.style.display = "block";
    }
    else{
        driverBox.style.display = "none";

        if(selectedDriver){
            selectedDriver.value = "";
        }
    }
}


function loadDrivers(){

    const selectedDriver = document.getElementById("selectedDriver");

    if(!selectedDriver) return;

    selectedDriver.innerHTML =
    `<option value="">Select Driver</option>`;

    let drivers =
    JSON.parse(localStorage.getItem("drivers")) || [];

    drivers.forEach(driver => {
        selectedDriver.innerHTML += `
            <option value="${driver.name}">
                ${driver.name}
            </option>
        `;
    });
}


function loadMainEquipments(){

    const mainEquipment = document.getElementById("mainEquipment");

    if(!mainEquipment) return;

    const urlParams = new URLSearchParams(window.location.search);
    const equipmentName = urlParams.get("equipment");

    if(equipmentName){

        mainEquipment.innerHTML = `
            <option value="${equipmentName}">
                🚜 ${equipmentName}
            </option>
        `;

        mainEquipment.value = equipmentName;
        mainEquipment.disabled = true;
    }
    else{

        mainEquipment.innerHTML =
        `<option value="">Select Equipment</option>`;

        let equipments =
        JSON.parse(localStorage.getItem("ownerEquipments")) || [];

        equipments.forEach((equipment) => {
            mainEquipment.innerHTML += `
                <option value="${equipment.name}">
                    🚜 ${equipment.name}
                </option>
            `;
        });
    }
}


function loadEditBooking(){

    const urlParams = new URLSearchParams(window.location.search);
    const editIndex = urlParams.get("edit");

    if(editIndex === null || !document.getElementById("farmerName")) return;

    let bookings =
    JSON.parse(localStorage.getItem("bookings")) || [];

    let booking = bookings[editIndex];

    if(!booking) return;

    document.getElementById("farmerName").value = booking.farmerName;
    document.getElementById("mobile").value = booking.mobile;
    document.getElementById("location").value = booking.location;
    document.getElementById("mainEquipment").value = booking.mainEquipment;
    document.getElementById("additionalEquipment").value = booking.additionalEquipment;
    document.getElementById("bookingDate").value = booking.bookingDate;
    document.getElementById("hours").value = booking.hours;
    document.getElementById("driverRequired").value = booking.driverRequired;
    document.getElementById("instructions").value = booking.instructions;

    if(document.getElementById("totalAmount")){
        document.getElementById("totalAmount").innerText =
        booking.totalAmount || "Total Amount: ₹0";
    }

    document.querySelector("button").innerText =
    "Update Booking";

    toggleDriverSelect();
}


loadMainEquipments();
loadDrivers();
loadEditBooking();