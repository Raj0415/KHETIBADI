const params = new URLSearchParams(window.location.search);
const item = params.get("item");

if(item === "tractor"){

    document.getElementById("title").innerText =
    "🚜 Tractor Details";

    document.getElementById("equipImage").src =
    "image/tractor.jpg";

    document.getElementById("model").innerHTML =
    "<b>Model:</b> New Holland 3630";

    document.getElementById("spec").innerHTML =
    "<b>HP:</b> 50 HP";

    document.getElementById("rent").innerHTML =
    "<b>Rent:</b> ₹500 / Hour";
}

if(item === "harvester"){

    document.getElementById("title").innerText =
    "🌾 Harvester Details";

    document.getElementById("equipImage").src =
    "image/harvester.jpg";

    document.getElementById("model").innerHTML =
    "<b>Model:</b> New Holland CR8.90";

    document.getElementById("spec").innerHTML =
    "<b>Capacity:</b> 2 Acre / Hour";

    document.getElementById("rent").innerHTML =
    "<b>Rent:</b> ₹800 / Hour";
}

if(item === "rotavator"){

    document.getElementById("title").innerText =
    "🚜 Rotavator Details";

   document.getElementById("equipImage").setAttribute("src", "image/rotavator.jpg");

    document.getElementById("model").innerHTML =
    "<b>Width:</b> 6 Feet";

    document.getElementById("spec").innerHTML =
    "<b>Power:</b> 45 HP+";

    document.getElementById("rent").innerHTML =
    "<b>Rent:</b> ₹300 / Hour";
}

if(item === "seeder"){

    document.getElementById("title").innerText =
    "🌱 Seeder Details";

    document.getElementById("equipImage").src =
    "image/seeder.jpg";

    document.getElementById("model").innerHTML =
    "<b>Rows:</b> 8 Row Seeder";

    document.getElementById("spec").innerHTML =
    "<b>Capacity:</b> 1 Acre / Hour";

    document.getElementById("rent").innerHTML =
    "<b>Rent:</b> ₹250 / Hour";
}