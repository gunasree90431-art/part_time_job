// Sample job data
const jobs = [
    {
        title: "Data Entry Operator",
        location: "Chennai",
        salary: "₹8,000 - ₹12,000/month",
        type: "Part-Time",
        lat: 13.0827,
        lng: 80.2707
    },
    {
        title: "Office Assistant",
        location: "Coimbatore",
        salary: "₹7,000 - ₹10,000/month",
        type: "Part-Time",
        lat: 11.0168,
        lng: 76.9558
    },
    {
        title: "Computer Operator",
        location: "Madurai",
        salary: "₹8,000 - ₹11,000/month",
        type: "Part-Time",
        lat: 9.9252,
        lng: 78.1198
    },
    {
        title: "Customer Support",
        location: "Trichy",
        salary: "₹9,000 - ₹13,000/month",
        type: "Part-Time",
        lat: 10.7905,
        lng: 78.7047
    },
    {
        title: "Shop Assistant",
        location: "Salem",
        salary: "₹6,000 - ₹9,000/month",
        type: "Part-Time",
        lat: 11.6643,
        lng: 78.1460
    },
    {
        title: "Computer Assistant",
        location: "Chengalpattu",
        salary: "₹7,000 - ₹10,000/month",
        type: "Part-Time",
        lat: 12.6819,
        lng: 79.9888
    },
    {
        title: "Receptionist",
        location: "Vellore",
        salary: "₹8,000 - ₹12,000/month",
        type: "Part-Time",
        lat: 12.9165,
        lng: 79.1325
    }
];

// Check Leaflet
if (typeof L === "undefined") {
    alert("Map library not loaded. Check your internet connection.");
    throw new Error("Leaflet library is missing.");
}

// Create map focused on Tamil Nadu
const map = L.map("map").setView(
    [11.1271, 78.6569],
    7
);

// Add OpenStreetMap tiles
L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19
    }
).addTo(map);

// Store job markers
const markers = [];

// Display jobs on map
function showJobs(jobData) {

    markers.forEach(marker => map.removeLayer(marker));
    markers.length = 0;

    jobData.forEach(job => {

        const marker = L.marker([job.lat, job.lng])
            .addTo(map);

        marker.bindPopup(`
            <b>${job.title}</b><br>
            📍 ${job.location}<br>
            💰 ${job.salary}<br>
            ${job.type}
        `);

        markers.push(marker);
    });
}

// Display job cards
function displayJobs(jobData) {

    const jobList = document.getElementById("jobList");

    jobList.innerHTML = "";

    if (jobData.length === 0) {
        jobList.innerHTML = "<p>No matching jobs found.</p>";
        return;
    }

    jobData.forEach((job, index) => {

        const card = document.createElement("div");
        card.className = "job-card";

        card.innerHTML = `
            <h3>${job.title}</h3>
            <p>📍 Location: ${job.location}</p>
            <p>💰 Salary: ${job.salary}</p>
            <p>🕒 ${job.type}</p>
            <button class="view-job">View on Map</button>
        `;

        card.querySelector(".view-job").addEventListener("click", () => {
            map.setView([job.lat, job.lng], 13);
            markers[index].openPopup();
        });

        jobList.appendChild(card);
    });
}

// Initial display
showJobs(jobs);
displayJobs(jobs);

// Search jobs by title or location
function searchJobs() {

    const searchValue = document
        .getElementById("searchInput")
        .value
        .toLowerCase()
        .trim();

    const filteredJobs = jobs.filter(job =>
        job.title.toLowerCase().includes(searchValue) ||
        job.location.toLowerCase().includes(searchValue)
    );

    displayJobs(filteredJobs);
    showJobs(filteredJobs);
}

document.getElementById("searchBtn")
    .addEventListener("click", searchJobs);

document.getElementById("searchInput")
    .addEventListener("keydown", event => {
        if (event.key === "Enter") {
            searchJobs();
        }
    });

// Get current GPS location
document.getElementById("locationBtn")
    .addEventListener("click", () => {

        if (!navigator.geolocation) {
            alert("GPS is not supported by this browser.");
            return;
        }

        navigator.geolocation.getCurrentPosition(

            position => {

                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                map.setView([latitude, longitude], 13);

                L.marker([latitude, longitude])
                    .addTo(map)
                    .bindPopup("You are here!")
                    .openPopup();
            },

            error => {
                alert(
                    "Unable to get your location. Allow location permission and try again."
                );
            }
        );
    });

// Fix map size after page loads
setTimeout(() => {
    map.invalidateSize();
}, 500);