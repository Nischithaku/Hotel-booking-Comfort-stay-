
document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("active");
        });
    }

    // HOMEPAGE SEARCH FORM
    const hotelSearchForm = document.getElementById("hotelSearchForm");

    if (hotelSearchForm) {

        const checkinInput = document.getElementById("checkin");
        const checkoutInput = document.getElementById("checkout");

        // Set today's date as the minimum check-in date
        const today = new Date();
        const todayString = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, "0"),
            String(today.getDate()).padStart(2, "0")
        ].join("-");

        if (checkinInput) {
            checkinInput.min = todayString;
        }

        if (checkoutInput) {
            checkoutInput.min = todayString;
        }

        // Update checkout minimum when check-in changes
        if (checkinInput && checkoutInput) {
            checkinInput.addEventListener("change", function () {
                checkoutInput.min = checkinInput.value;

                if (
                    checkoutInput.value &&
                    checkoutInput.value <= checkinInput.value
                ) {
                    checkoutInput.value = "";
                }
            });
        }

        // Handle search submission
        hotelSearchForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const destination = document.getElementById("destination").value;
            const checkin = checkinInput.value;
            const checkout = checkoutInput.value;
            const guests = document.getElementById("guests").value;
            const rooms = document.getElementById("rooms").value;

            if (!destination || !checkin || !checkout) {
                alert("Please select your destination and travel dates.");
                return;
            }

            if (checkin < todayString) {
                alert("Check-in date cannot be in the past.");
                return;
            }

            if (checkout <= checkin) {
                alert("Check-out date must be after check-in date.");
                return;
            }

            const searchURL =
                "search-results.html?" +
                "destination=" + encodeURIComponent(destination) +
                "&checkin=" + encodeURIComponent(checkin) +
                "&checkout=" + encodeURIComponent(checkout) +
                "&guests=" + encodeURIComponent(guests) +
                "&rooms=" + encodeURIComponent(rooms);

            window.location.href = searchURL;

        });
    }

    // SCROLL REVEAL ANIMATION
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(function (element) {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });

    }

});
