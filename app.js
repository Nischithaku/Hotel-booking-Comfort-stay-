
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. DATE VALIDATION
    // =====================================

    const checkIn = document.getElementById("checkIn");
    const checkOut = document.getElementById("checkOut");

    const today = new Date();
    const todayString = today.toISOString().split("T")[0];

    if (checkIn && checkOut) {

        checkIn.setAttribute("min", todayString);
        checkOut.setAttribute("min", todayString);

        checkIn.addEventListener("change", function () {

            const selectedCheckIn = checkIn.value;

            if (selectedCheckIn) {

                checkOut.min = selectedCheckIn;

                if (
                    checkOut.value &&
                    checkOut.value <= selectedCheckIn
                ) {
                    checkOut.value = "";
                }
            }
        });
    }


    // =====================================
    // 2. HOTEL SEARCH FORM
    // =====================================

    const hotelSearchForm =
        document.getElementById("hotelSearchForm");

    if (hotelSearchForm) {

        hotelSearchForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const destination =
                document.getElementById("destination").value.trim();

            const checkInDate =
                document.getElementById("checkIn").value;

            const checkOutDate =
                document.getElementById("checkOut").value;

            const guests =
                document.getElementById("guests").value;

            if (!destination || !checkInDate || !checkOutDate || !guests) {
                alert("Please fill in all search details.");
                return;
            }

            if (checkInDate < todayString) {
                alert("Please select today or a future check-in date.");
                return;
            }

            if (checkOutDate <= checkInDate) {
                alert("Check-out date must be after check-in date.");
                return;
            }

            const searchURL =
                "search-results.html" +
                "?destination=" + encodeURIComponent(destination) +
                "&checkIn=" + encodeURIComponent(checkInDate) +
                "&checkOut=" + encodeURIComponent(checkOutDate) +
                "&guests=" + encodeURIComponent(guests);

            window.location.href = searchURL;

        });
    }


    // =====================================
    // 3. MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            navMenu.classList.toggle("active");

            const menuIcon = menuToggle.querySelector("i");

            if (menuIcon) {
                menuIcon.classList.toggle("fa-bars");
                menuIcon.classList.toggle("fa-times");
            }
        });

        navMenu.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navMenu.classList.remove("active");

                const menuIcon = menuToggle.querySelector("i");

                if (menuIcon) {
                    menuIcon.classList.add("fa-bars");
                    menuIcon.classList.remove("fa-times");
                }
            });
        });
    }


    // =====================================
    // 4. FAVORITE BUTTONS
    // =====================================

    const favoriteButtons =
        document.querySelectorAll(".favorite-btn");

    favoriteButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            button.classList.toggle("active");

            const icon = button.querySelector("i");

            if (icon) {
                icon.classList.toggle("far");
                icon.classList.toggle("fas");
            }

        });
    });


    // =====================================
    // 5. NEWSLETTER FORM
    // =====================================

    const newsletterForm =
        document.getElementById("newsletterForm");

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const emailInput =
                document.getElementById("newsletterEmail");

            if (!emailInput) return;

            const email = emailInput.value.trim();

            if (!email) {
                alert("Please enter your email address.");
                return;
            }

            alert("Thank you for subscribing to StayEase!");

            newsletterForm.reset();

        });
    }

});
