
/* ==========================================
   DAYA N. - PERSONAL PORTFOLIO
   JavaScript using Vanilla JS only
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ----------------------------------------
    // 1. Select HTML Elements
    // ----------------------------------------

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const themeToggle = document.getElementById("themeToggle");
    const backToTop = document.getElementById("backToTop");

    const navItems = document.querySelectorAll(".nav-links a");
    const sections = document.querySelectorAll("main section[id]");
    const typingText = document.getElementById("typingText");


    // ----------------------------------------
    // 2. Responsive Hamburger Navigation
    // ----------------------------------------

    menuToggle.addEventListener("click", () => {

        // Open or close the mobile navigation
        const isOpen = navLinks.classList.toggle("open");

        // Update accessibility attributes
        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    });


    // Close menu after clicking a navigation link

    navItems.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });


    // ----------------------------------------
    // 3. Dark / Light Mode Toggle
    // ----------------------------------------

    themeToggle.addEventListener("click", () => {

        // Add or remove light theme class
        document.body.classList.toggle("light-theme");

        // Change toggle symbol
        if (document.body.classList.contains("light-theme")) {

            themeToggle.textContent = "☾";

        } else {

            themeToggle.textContent = "☼";

        }

    });


    // ----------------------------------------
    // 4. Typing Animation in Hero Section
    // ----------------------------------------

    const phrases = [
        "AI & Data Analytics",
        "creative web projects",
        "problem-solving",
        "continuous learning"
    ];

    let phraseIndex = 0;
    let letterIndex = phrases[0].length;
    let deleting = true;

    function typePhrase() {

        const currentPhrase = phrases[phraseIndex];

        // Display part of the phrase
        typingText.textContent = currentPhrase.slice(0, letterIndex);

        if (deleting) {

            letterIndex--;

            // Move to the next phrase
            if (letterIndex < 0) {

                deleting = false;

                phraseIndex = (phraseIndex + 1) % phrases.length;

                letterIndex = 0;

            }

        } else {

            letterIndex++;

            // Pause after completing a phrase
            if (letterIndex > phrases[phraseIndex].length) {

                deleting = true;

                setTimeout(typePhrase, 1100);

                return;

            }

        }

        // Control typing and deleting speed
        setTimeout(typePhrase, deleting ? 45 : 85);

    }

    // Start typing animation
    setTimeout(typePhrase, 1300);


    // ----------------------------------------
    // 5. Scroll Reveal Animation
    // ----------------------------------------

    const revealObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    // Make element visible
                    entry.target.classList.add("visible");

                    // Stop observing after reveal
                    revealObserver.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    // Observe all elements with reveal class
    document.querySelectorAll(".reveal").forEach(element => {

        revealObserver.observe(element);

    });


    // ----------------------------------------
    // 6. Active Navigation Highlighting
    // ----------------------------------------

    const sectionObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navItems.forEach(link => {

                        // Highlight the current section link
                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") ===
                            `#${entry.target.id}`
                        );

                    });

                }

            });

        },
        {
            rootMargin: "-35% 0px -55% 0px"
        }
    );

    // Observe all page sections
    sections.forEach(section => {

        sectionObserver.observe(section);

    });


    // ----------------------------------------
    // 7. Back-to-Top Button
    // ----------------------------------------

    window.addEventListener("scroll", () => {

        // Show button after scrolling down
        backToTop.classList.toggle(
            "visible",
            window.scrollY > 450
        );

    });

    // Scroll smoothly to the top
    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // ----------------------------------------
    // 8. Achievement Category Filtering
    // ----------------------------------------

    const filterButtons = document.querySelectorAll(".filter-btn");

    const achievementCards = document.querySelectorAll(
        ".achievement-card"
    );

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            // Remove active style from all buttons
            filterButtons.forEach(item => {

                item.classList.remove("active");

            });

            // Highlight selected button
            button.classList.add("active");

            // Get selected category
            const filter = button.dataset.filter;

            achievementCards.forEach(card => {

                // Show all or matching category
                if (
                    filter === "all" ||
                    card.dataset.category === filter
                ) {

                    card.hidden = false;

                } else {

                    card.hidden = true;

                }

            });

        });

    });


    // ----------------------------------------
    // 9. Placeholder Link Interaction
    // ----------------------------------------

    document.querySelectorAll(".placeholder-link").forEach(link => {

        link.addEventListener("click", event => {

            // Prevent empty placeholder links from navigating
            if (link.getAttribute("href") === "#") {

                event.preventDefault();

                alert(
                    "Replace this placeholder with your genuine project, certificate, or achievement link."
                );

            }

        });

    });


    // ----------------------------------------
    // 10. Contact Form Validation
    // ----------------------------------------

    const contactForm = document.getElementById("contactForm");

    const formMessage = document.getElementById("formMessage");

    contactForm.addEventListener("submit", event => {

        // Prevent normal form submission
        event.preventDefault();

        // Get form values
        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const subject = document.getElementById("subject").value.trim();

        const message = document.getElementById("message").value.trim();


        // Basic email validation pattern
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        // Check whether all details are valid
        if (
            name.length < 2 ||
            !emailPattern.test(email) ||
            subject.length < 2 ||
            message.length < 10
        ) {

            formMessage.textContent =
                "Please enter a valid name, email, subject, and message of at least 10 characters.";

            formMessage.className = "form-message error";

            return;

        }


        // Display success message
        formMessage.textContent =
            "Your details are valid. Your email application will open with the message prepared.";

        formMessage.className = "form-message success";


        // Prepare email subject and body
        const mailSubject = encodeURIComponent(subject);

        const mailBody = encodeURIComponent(
            `From: ${name} (${email})\n\n${message}`
        );


        // IMPORTANT:
        // Replace this address with your own email address
        window.location.href =
            `mailto:your.email@example.com?subject=${mailSubject}&body=${mailBody}`;

    });


    // ----------------------------------------
    // 11. Automatically Update Footer Year
    // ----------------------------------------

    document.getElementById("year").textContent =
        new Date().getFullYear();


});
