const driverContainer = document.getElementById("driverContainer");

let drivers = JSON.parse(localStorage.getItem("drivers")) || [];

if(drivers.length === 0){

    driverContainer.innerHTML = "<h3>No Drivers Available</h3>";

}
else{

    drivers.forEach(driver => {

        driverContainer.innerHTML += `

        <div class="driver-card">

            <div class="driver-photo">
                <img src="${driver.photo}">
            </div>

            <div class="driver-info">

                <h3>${driver.name}</h3>

                <p><b>Age:</b> ${driver.age} Years</p>

                <p><b>Mobile:</b> ${driver.mobile}</p>

                <p><b>Address:</b> ${driver.address}</p>

                <p><b>Experience:</b> ${driver.experience} Years</p>

                <p><b>Status:</b> ${driver.availability}</p>

                <p><b>Fare:</b> ₹${driver.fare} / Hour</p>

                <button>Hire Now</button>
                <button>Chat</button>

            </div>

        </div>

        `;
    });
}