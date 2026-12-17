
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;

        document.getElementById("formStatus").textContent =
            "Thank you " + name + "! Your form is valid.";

        contactForm.reset();
    });
}
