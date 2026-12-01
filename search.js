

document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. GET SEARCH DETAILS FROM URL
    // ==========================================

    const params = new URLSearchParams(window.location.search);

    const destination = params.get("destination") || "";
    const checkIn = params.get("checkIn") || "";
    const checkOut = params.get("checkOut") || "";
    const guests = params.get("guests") || "2";


    // ==========================================
    // 2. GET HTML ELEMENTS
    // ==========================================

    const destinationInput =
        document.getElementById("resultDestination");

    const checkInInput =
        document.getElementById("resultCheckIn");

    const checkOutInput =
        document.getElementById("resultCheckOut");

    const guestsInput =
        document.getElementById("resultGuests");

    const resultsSummary =
        document.getElementById("resultsSummary");

    const hotelCount =
        document.getElementById("hotelCount");

    const hotelList =
        document.getElementById("resultsHotelList");

    const noResults =
        document.getElementById("noResults");


    // ==========================================
    // 3. SET MINIMUM DATES
    // ==========================================

    const today = new Date();
    const todayString = today.toISOString().split("T")[0];

    if (checkInInput && checkOutInput) {

        checkInInput.min = todayString;
        checkOutInput.min = todayString;

        checkInInput.addEventListener("change", function () {

            checkOutInput.min = checkInInput.value;

            if (
                checkOutInput.value &&
                checkOutInput.value <= checkInInput.value
            ) {
                checkOutInput.value = "";
            }
        });
    }


    // ==========================================
    // 4. DISPLAY SEARCH DETAILS
    // ==========================================

    if (destinationInput) {
        destinationInput.value = destination;
    }

    if (checkInInput) {
        checkInInput.value = checkIn;
    }

    if (checkOutInput) {
        checkOutInput.value = checkOut;
    }

    if (guestsInput) {
        guestsInput.value = guests;
    }

    if (resultsSummary) {

        if (destination) {

            resultsSummary.textContent =
                "Showing hotel results for " + destination +
                " | " + guests +
                (guests === "1" ? " Guest" : " Guests");

        } else {

            resultsSummary.textContent =
                "Explore our available luxury hotels.";

        }
    }


    // ==========================================
    // 5. FILTER HOTELS BY DESTINATION
    // ==========================================

    const hotelCards =
        document.querySelectorAll(".result-hotel-card");

    let visibleHotels = 0;

    const searchDestination =
        destination.trim().toLowerCase();

    hotelCards.forEach(function (card) {

        const hotelDestination =
            (card.getAttribute("data-destination") || "").toLowerCase();

        let isMatch = false;

        if (!searchDestination) {

            isMatch = true;

        } else {

            const searchWords =
                searchDestination.split(/[\s,]+/).filter(Boolean);

            isMatch = searchWords.some(function (word) {

                return hotelDestination.includes(word);

            });

        }

        if (isMatch) {

            card.style.display = "";

            visibleHotels++;

        } else {

            card.style.display = "none";

        }

    });


    // ==========================================
    // 6. UPDATE HOTEL COUNT
    // ==========================================

    if (hotelCount) {

        hotelCount.textContent =
            visibleHotels +
            (visibleHotels === 1 ? " hotel found" : " hotels found");

    }


    // ==========================================
    // 7. SHOW NO RESULTS MESSAGE
    // ==========================================

    if (visibleHotels === 0) {

        if (hotelList) {
            hotelList.style.display = "none";
        }

        if (noResults) {
            noResults.style.display = "block";
        }

    } else {

        if (hotelList) {
            hotelList.style.display = "grid";
        }

        if (noResults) {
            noResults.style.display = "none";
        }

    }


    // ==========================================
    // 8. SEARCH AGAIN FROM RESULTS PAGE
    // ==========================================

    const resultsSearchForm =
        document.getElementById("resultsSearchForm");

    if (resultsSearchForm) {

        resultsSearchForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const newDestination =
                destinationInput.value.trim();

            const newCheckIn =
                checkInInput.value;

            const newCheckOut =
                checkOutInput.value;

            const newGuests =
                guestsInput.value;

            if (
                !newDestination ||
                !newCheckIn ||
                !newCheckOut ||
                !newGuests
            ) {

                alert("Please fill in all search details.");
                return;

            }

            if (newCheckIn < todayString) {

                alert("Please select today or a future check-in date.");
                return;

            }

            if (newCheckOut <= newCheckIn) {

                alert("Check-out date must be after check-in date.");
                return;

            }

            const searchURL =
                "search-results.html" +
                "?destination=" + encodeURIComponent(newDestination) +
                "&checkIn=" + encodeURIComponent(newCheckIn) +
                "&checkOut=" + encodeURIComponent(newCheckOut) +
                "&guests=" + encodeURIComponent(newGuests);

            window.location.href = searchURL;

        });

    }

});
