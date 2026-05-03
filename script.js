// Register
function register() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    users.push({name, email, password});
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registered Successfully!");
    window.location.href = "login.html";
}

// Login
function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(u => u.email === email && u.password === password);

    if (user) {
        localStorage.setItem("currentUser", user.name);
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid login!");
    }
}

// Logout
function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}

// Add Property
function addProperty() {
    let title = document.getElementById("title").value;
    let location = document.getElementById("location").value;
    let price = document.getElementById("price").value;
    let beds = document.getElementById("beds").value;
    let type = document.getElementById("type").value;
    let desc = document.getElementById("desc").value;

    let properties = JSON.parse(localStorage.getItem("properties")) || [];

    properties.push({title, location, price, beds, type, desc});
    localStorage.setItem("properties", JSON.stringify(properties));

    alert("Property Added!");
    window.location.href = "index.html";
}

// Show Properties
function showProperties() {

    // Default properties (auto-loaded)
    let defaultProperties = [
        {
            title: "2BHK Apartment",
            location: "Bangalore",
            price: "15000",
            beds: "2",
            type: "Apartment",
            desc: "Spacious 2BHK near IT park"
        },
        {
            title: "Luxury Villa",
            location: "Hyderabad",
            price: "45000",
            beds: "4",
            type: "Villa",
            desc: "Premium villa with garden"
        },
        {
            title: "1BHK Flat",
            location: "Chennai",
            price: "9000",
            beds: "1",
            type: "Flat",
            desc: "Affordable flat for students"
        }
    ];

    let userProperties = JSON.parse(localStorage.getItem("properties")) || [];

    // Combine both
    let properties = [...defaultProperties, ...userProperties];

    let container = document.getElementById("list");
    container.innerHTML = "";

    properties.forEach(p => {
        container.innerHTML += `
            <div class="card">
                <h2>${p.title}</h2>
                <p>📍 ${p.location}</p>
                <p>🛏️ ${p.beds || "N/A"} Bedrooms</p>
                <p>🏢 ${p.type || "Property"}</p>
                <p>${p.desc || ""}</p>
                <h3>₹${p.price}</h3>
            </div>
        `;
    });
}

// Show username
function showUser() {
    let user = localStorage.getItem("currentUser");
    if(user){
        document.getElementById("username").innerText = user;
    }
}
function showDashboardProperties() {

    let defaultProperties = [
        {
            title: "2BHK Apartment",
            location: "Bangalore",
            price: "15000",
            beds: "2",
            type: "Apartment",
            desc: "Spacious 2BHK near IT park"
        },
        {
            title: "Luxury Villa",
            location: "Hyderabad",
            price: "45000",
            beds: "4",
            type: "Villa",
            desc: "Premium villa with garden"
        }
    ];

    let userProperties = JSON.parse(localStorage.getItem("properties")) || [];

    let properties = [...defaultProperties, ...userProperties];

    let container = document.getElementById("dashboardList");
    container.innerHTML = "";

    properties.forEach(p => {
        container.innerHTML += `
            <div class="card">
                <h2>${p.title}</h2>
                <p>📍 ${p.location}</p>
                <p>🛏️ ${p.beds || "N/A"} Bedrooms</p>
                <p>🏢 ${p.type || "Property"}</p>
                <h3>₹${p.price}</h3>
            </div>
        `;
    });
}