
document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("active");
            menuToggle.classList.toggle("active");
        });
        navMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navMenu.classList.remove("active");
                menuToggle.classList.remove("active");
            });
        });
    }
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            const target = document.querySelector(
                link.getAttribute("href")
            );
            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll("#navMenu a");
    window.addEventListener("scroll", function () {
        let currentSection = "";
        sections.forEach(function (section) {
            const sectionTop = section.offsetTop - 150;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }
        });
        navLinks.forEach(function (link) {
            link.classList.remove("active");
            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }
        });
    });
    const revealElements = document.querySelectorAll(
        ".section, .about-card, .interest-card, .hobby-card, .goal-card, .gallery-item, .blog-card"
    );
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15
        });
        revealElements.forEach(function (element) {
            element.classList.add("reveal");
            observer.observe(element);
        });
    }
    const yearElement = document.getElementById("current-year");
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
    const backToTop = document.querySelector(".back-to-top");
    if (backToTop) {
        window.addEventListener("scroll", function () {
            backToTop.classList.toggle(
                "show",
                window.scrollY > 400
            );
        });
        backToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");
    if (contactForm && formMessage) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const name = contactForm.elements["name"].value.trim();
            const studentID = contactForm.elements["student_id"].value.trim();
            const gender = contactForm.elements["gender"].value;
            const age = contactForm.elements["age"].value;
            const phone = contactForm.elements["phone"].value.trim();
            const email = contactForm.elements["email"].value.trim();
            const subject = contactForm.elements["subject"].value.trim();
            const message = contactForm.elements["message"].value.trim();
            if (!/^[A-Za-z ]+$/.test(name)) {
                showMessage("Please enter a valid full name.", "red");
                return;
            }
            if (studentID !== "" && !/^[A-Za-z]+[0-9]+$/.test(studentID)) {
                showMessage(
                    "Student ID must contain letters followed by numbers. Example: bdu1702292",
                    "red"
                );
                return;
            }
            if (!gender) {
                showMessage("Please select your gender.", "red");
                return;
            }
            const userAge = Number(age);
            if (
                age === "" ||
                !Number.isInteger(userAge) ||
                userAge < 1 ||
                userAge > 100
            ) {
                showMessage(
                    "Please enter a valid age between 1 and 100.",
                    "red"
                );
                return;
            }
            if (!/^N(09|07)[0-9]{8}$/.test(phone)) {
                showMessage(
                    "Phone number must start with 09 or 07 and contain 10 digits.",
                    "red"
                );
                return;
            }
            if (!/^[A-Za-z0-9._%+-]+@(gmail\.com|yahoo\.com)$/i.test(email)) {
                showMessage(
                    "Please enter a valid Gmail or Yahoo email address.",
                    "red"
                );
                return;
            }
            if (subject.length < 3) {
                showMessage(
                    "Subject must contain at least 3 characters.",
                    "red"
                );
                return;
            }
            if (message.length < 10) {
                showMessage(
                    "Your message must contain at least 10 characters.",
                    "red"
                );
                return;
            }
            showMessage(
                "Your message has been validated successfully!",
                "green"
            );
     
            contactForm.reset();
        });
        function showMessage(text, color) {
            formMessage.textContent = text;
            formMessage.style.color = color;
        }
    }
});
