// ===============================
// SMOOTH NAVIGATION
// ===============================

const navigationLinks = document.querySelectorAll("nav a");

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const targetId = link.getAttribute("href");

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            targetSection.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// ===============================
// LEARN MORE BUTTON
// ===============================

const learnButton = document.querySelector(".learn-button");

learnButton.addEventListener("click", function(event) {

    event.preventDefault();

    const aboutSection = document.querySelector("#about");

    aboutSection.scrollIntoView({
        behavior: "smooth"
    });

});


// ===============================
// SIMPLE SCROLL ANIMATION
// ===============================

const sections = document.querySelectorAll("main section");

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.2
});


sections.forEach(function(section) {

    observer.observe(section);

});


// ===============================
// IMAGE ANIMATION
// ===============================

const images = document.querySelectorAll("img");

images.forEach(function(image) {

    image.addEventListener("mouseenter", function() {

        image.style.transform = "scale(1.05)";
        image.style.transition = "transform 0.3s ease";

    });

    image.addEventListener("mouseleave", function() {

        image.style.transform = "scale(1)";

    });

});

// ===============================
// BACK TO TOP BUTTON
// ===============================

const backToTopButton = document.getElementById("backToTop");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {

        backToTopButton.style.display = "block";

    } else {

        backToTopButton.style.display = "none";

    }

});


backToTopButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ===============================
// ACTIVE NAVIGATION
// ===============================

const pageSections = document.querySelectorAll("section");
const menuLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", function () {

    let currentSection = "";

    pageSections.forEach(function (section) {

        const sectionTop = section.offsetTop - 180;
        const sectionBottom = section.offsetTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    // When at the very top, select Home
    if (window.scrollY < 100) {
        currentSection = "home";
    }

    menuLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});