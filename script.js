
/* ==============================
   MOBILE NAVIGATION
============================== */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("show");

    const icon = menuBtn.querySelector("i");

    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");

});


// Close menu when clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* ==============================
   TYPING ANIMATION
============================== */

const typingElement = document.getElementById("typing");

const words = [
    "Electronics Engineer.",
    "Embedded Systems Enthusiast.",
    "Web Developer.",
    "Technology Explorer.",
    "VLSI Enthusiast."
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex = (wordIndex + 1) % words.length;

        }

    }

    setTimeout(typeEffect, deleting ? 45 : 90);

}

typeEffect();


/* ==============================
   SCROLL REVEAL ANIMATION
============================== */

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


document.querySelectorAll(".reveal").forEach(element => {

    observer.observe(element);

});


/* ==============================
   FOOTER YEAR
============================== */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* ==============================
   CONTACT FORM
============================== */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {

        alert("Please fill in all the fields!");

        return;

    }

    const emailSubject = encodeURIComponent(subject);

    const emailBody = encodeURIComponent(

        "Hello Samiksha,\n\n" +

        "Name: " + name + "\n" +

        "Email: " + email + "\n\n" +

        "Message:\n" + message

    );

    const mailLink =
        `mailto:Samikshahc2@gmail.com?subject=${emailSubject}&body=${emailBody}`;

    window.location.href = mailLink;

});
