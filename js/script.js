
// ==========================================
// MARU GIZATIE - PERSONAL WEBSITE
// JAVASCRIPT
// ==========================================
document.addEventListener("DOMContentLoaded", function () {
    // ======================================
    // 1. MOBILE NAVIGATION
    // ======================================
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    if (menuToggle && navMenu) {
        // OPEN AND CLOSE MENU
        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("active");
            menuToggle.classList.toggle("active");
        });
        // CLOSE MENU AFTER CLICKING A LINK
        navMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navMenu.classList.remove("active");
                menuToggle.classList.remove("active");
            });
        });
    }
    // ======================================
    // 2. SMOOTH SCROLLING
    // ======================================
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
    // ======================================
    // 3. ACTIVE NAVIGATION LINK
    // ======================================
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
    // ======================================
    // 4. SCROLL REVEAL ANIMATION
    // ======================================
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
    // ======================================
    // 5. CURRENT YEAR IN FOOTER
    // ======================================
    const yearElement = document.getElementById("current-year");
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
    // ======================================
    // 6. BACK TO TOP BUTTON
    // ======================================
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
    // ======================================
    // 7. CONTACT FORM VALIDATION
    // ======================================
    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");
    if (contactForm && formMessage) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            // GET FORM VALUES
            const name = contactForm.elements["name"].value.trim();
            const studentID = contactForm.elements["student_id"].value.trim();
            const gender = contactForm.elements["gender"].value;
            const age = contactForm.elements["age"].value;
            const phone = contactForm.elements["phone"].value.trim();
            const email = contactForm.elements["email"].value.trim();
            const subject = contactForm.elements["subject"].value.trim();
            const message = contactForm.elements["message"].value.trim();
            // 1. FULL NAME VALIDATION
            if (!/^[A-Za-z ]+$/.test(name)) {
                showMessage("Please enter a valid full name.", "red");
                return;
            }
            // 2. STUDENT ID VALIDATION (OPTIONAL)
            if (studentID !== "" && !/^[A-Za-z]+[0-9]+$/.test(studentID)) {
                showMessage(
                    "Student ID must contain letters followed by numbers. Example: bdu1702292",
                    "red"
                );
                return;
            }
            // 3. GENDER VALIDATION
            if (!gender) {
                showMessage("Please select your gender.", "red");
                return;
            }
            // 4. AGE VALIDATION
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
            // 5. PHONE NUMBER VALIDATION
            if (!/^(09|07)[0-9]{8}$/.test(phone)) {
                showMessage(
                    "Phone number must start with 09 or 07 and contain 10 digits.",
                    "red"
                );
                return;
            }
            // 6. EMAIL VALIDATION
            if (!/^[A-Za-z0-9._%+-]+@(gmail\.com|yahoo\.com)$/i.test(email)) {
                showMessage(
                    "Please enter a valid Gmail or Yahoo email address.",
                    "red"
                );
                return;
            }
            // 7. SUBJECT VALIDATION
            if (subject.length < 3) {
                showMessage(
                    "Subject must contain at least 3 characters.",
                    "red"
                );
                return;
            }
            // 8. MESSAGE VALIDATIon
            if (message.length < 10) {
                showMessage(
                    "Your message must contain at least 10 characters.",
                    "red"
                );
                return;
            }
            // 9. SUCCESS MESSAGE
            showMessage(
                "Your message has been validated successfully!",
                "green"
            );
            // RESET FORM
            contactForm.reset();
        });
        // ==================================
        // MESSAGE DISPLAY FUNCTION
        // ==================================
        function showMessage(text, color) {
            formMessage.textContent = text;
            formMessage.style.color = color;
        }
    }
});
