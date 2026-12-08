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
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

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
                formStatus.textContent = "Thank you! Your message has been sent successfully.";
                formStatus.className = "success";
                contactForm.reset();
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
