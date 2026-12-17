
// FEATURE 1: MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
    });
}


// FEATURE 2: APPOINTMENT FORM VALIDATION

const appointmentForm = document.getElementById("appointment-form");

if (appointmentForm) {
    appointmentForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (appointmentForm.checkValidity()) {

            const formMessage = document.getElementById("form-message");

            formMessage.textContent =
                "Thank you! Your appointment request has been received.";

            appointmentForm.reset();

        } else {
            appointmentForm.reportValidity();
        }

    });
}
