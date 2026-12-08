// ===== Highlight the active page in the navigation =====
document.addEventListener("DOMContentLoaded", () => {
    const currentPage = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll("nav ul li a");

    navLinks.forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.style.color = "#a3c586";
            link.style.textDecoration = "underline";
        }
    });
});

// ===== Auto-update footer year =====
const footer = document.querySelector("footer p");
if (footer) {
    const year = new Date().getFullYear();
    footer.textContent = footer.textContent.replace(/\d{4}/, year);
}
// ===== Contact form: show message sent =====
// ===== Contact form: show message sent + flowers and hearts =====
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

function launchFlowersAndHearts() {
    const symbols = ["🌸", "🌹", "🌷", "🌼", "💖", "💕", "❤️", "💐"];

    for (let i = 0; i < 40; i++) {
        const item = document.createElement("span");
        item.className = "floating-item";
        item.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        item.style.left = Math.random() * 100 + "vw";
        item.style.fontSize = (20 + Math.random() * 28) + "px";
        item.style.animationDuration = (3 + Math.random() * 3) + "s";
        item.style.animationDelay = (Math.random() * 1.5) + "s";
        document.body.appendChild(item);

        // remove each one after it floats away
        setTimeout(() => item.remove(), 8000);
    }
}

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        formStatus.className = "";
        formStatus.textContent = "Sending...";

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: { "Accept": "application/json" }
            });

            if (response.ok) {
                formStatus.textContent = "Thank you! Your message has been sent successfully. 💌";
                formStatus.className = "success";
                contactForm.reset();
                launchFlowersAndHearts();
            } else {
                formStatus.textContent = "Oops! Something went wrong. Please try again.";
                formStatus.className = "error";
            }
        } catch (error) {
            formStatus.textContent = "Network error. Please check your connection and try again.";
            formStatus.className = "error";
        }
    });
}
// ===== Interactive map of study areas =====
const mapElement = document.getElementById("map");

if (mapElement && typeof L !== "undefined") {
    const map = L.map("map").setView([-0.3, 35.6], 8);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: "&copy; OpenStreetMap contributors"
    }).addTo(map);

    const studyAreas = [
        {
            name: "Kisumu County",
            coords: [-0.0917, 34.7680],
            info: "LULC classification using Sentinel-1 SAR in Google Earth Engine, and tree nursery site suitability analysis in ArcGIS Pro."
        },
        {
            name: "Kericho",
            coords: [-0.3689, 35.2863],
            info: "Multi-temporal land cover change analysis in ENVI (1986 to 2026) and climate trends analysis."
        },
        {
            name: "Kakamega County",
            coords: [0.2827, 34.7519],
            info: "GIS-based water resource accessibility assessment."
        },
        {
            name: "Murang'a County",
            coords: [-0.7210, 37.1526],
            info: "GIS landslide susceptibility modelling."
        },
        {
            name: "Kisii",
            coords: [-0.6817, 34.7667],
            info: "Sectoral impact assessment covering water, agriculture and biodiversity."
        }
    ];

    studyAreas.forEach(area => {
        L.marker(area.coords)
            .addTo(map)
            .bindPopup("<strong>" + area.name + "</strong><br>" + area.info);
    });
}
