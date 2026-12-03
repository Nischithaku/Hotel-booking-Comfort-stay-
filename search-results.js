
/* =====================================================
   STAYEASE - SEARCH RESULTS
   Dynamic Hotel Search and Filtering
   HTML5 + CSS3 + Vanilla JavaScript
===================================================== */


/* =====================================================
   1. GET SEARCH PARAMETERS
===================================================== */

const searchParams = new URLSearchParams(window.location.search);

const searchDestination = searchParams.get("destination") || "Madikeri";
const searchCheckin = searchParams.get("checkin") || "";
const searchCheckout = searchParams.get("checkout") || "";
const searchGuests = Number(searchParams.get("guests")) || 1;
const searchRooms = Number(searchParams.get("rooms")) || 1;


/* =====================================================
   2. GET HTML ELEMENTS
===================================================== */

const searchHotelGrid = document.getElementById("searchHotelGrid");
const searchHotelCount = document.getElementById("searchHotelCount");
const searchNoResults = document.getElementById("searchNoResults");

const resultCategoryFilter = document.getElementById("resultCategoryFilter");
const resultPriceFilter = document.getElementById("resultPriceFilter");
const resultRatingFilter = document.getElementById("resultRatingFilter");
const resultSort = document.getElementById("resultSort");

const clearSearchFilters = document.getElementById("clearSearchFilters");
const emptyClearFilters = document.getElementById("emptyClearFilters");


/* =====================================================
   3. FORMAT PRICE
===================================================== */

function formatSearchPrice(price) {

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(Number(price) || 0);

}


/* =====================================================
   4. FORMAT DATE
===================================================== */

function formatSearchDate(dateValue) {

    if (!dateValue) {
        return "Not selected";
    }

    const date = new Date(dateValue + "T00:00:00");

    if (isNaN(date.getTime())) {
        return "Not selected";
    }

    return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

}


/* =====================================================
   5. ESCAPE HTML
===================================================== */

function escapeSearchHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, function (character) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });

}


/* =====================================================
   6. DISPLAY SEARCH INFORMATION
===================================================== */

function displaySearchInformation() {

    document.getElementById("searchResultHeading").textContent =
        "Hotels in " + searchDestination;

    document.getElementById("resultDestination").textContent =
        searchDestination;

    document.getElementById("resultCheckin").textContent =
        formatSearchDate(searchCheckin);

    document.getElementById("resultCheckout").textContent =
        formatSearchDate(searchCheckout);

    document.getElementById("resultGuests").textContent =
        searchGuests + (searchGuests === 1 ? " Guest" : " Guests");

    document.getElementById("resultRooms").textContent =
        searchRooms + (searchRooms === 1 ? " Room" : " Rooms");

    let summary = "Explore hotels matching your search.";

    if (searchCheckin && searchCheckout) {
        summary += " Your stay is from " +
            formatSearchDate(searchCheckin) +
            " to " +
            formatSearchDate(searchCheckout) + ".";
    }

    document.getElementById("searchSummaryText").textContent = summary;

}


/* =====================================================
   7. GET HOTEL DATA FROM HOTEL.JS
===================================================== */

function getSearchHotelData() {

    if (typeof hotels !== "undefined" && Array.isArray(hotels)) {
        return hotels;
    }

    return [];

}


/* =====================================================
   8. FILTER AND SORT HOTELS
===================================================== */


function getFilteredSearchHotels() {

    let filteredHotels = [...hotels];

    // DESTINATION FILTER
    const destination = searchDestination.trim().toLowerCase();

    // All sample hotels belong to the Madikeri / Coorg collection
    if (
        destination &&
        !destination.includes("madikeri") &&
        !destination.includes("coorg")
    ) {
        filteredHotels = filteredHotels.filter(function (hotel) {
            return (
                hotel.location.toLowerCase().includes(destination) ||
                hotel.name.toLowerCase().includes(destination)
            );
        });
    }

    // CATEGORY FILTER
    const category = resultCategoryFilter.value;

    if (category && category !== "all") {
        filteredHotels = filteredHotels.filter(function (hotel) {
            return hotel.category.toLowerCase() === category.toLowerCase();
        });
    }

    // PRICE FILTER
    const maxPrice = resultPriceFilter.value;

    if (maxPrice && maxPrice !== "all") {
        filteredHotels = filteredHotels.filter(function (hotel) {
            return Number(hotel.price) <= Number(maxPrice);
        });
    }

    // RATING FILTER
    const minimumRating = Number(resultRatingFilter.value);

    if (minimumRating > 0) {
        filteredHotels = filteredHotels.filter(function (hotel) {
            return Number(hotel.rating) >= minimumRating;
        });
    }

    // SORT HOTELS
    const sortValue = resultSort.value;

    if (sortValue === "low") {
        filteredHotels.sort((a, b) => a.price - b.price);
    } else if (sortValue === "high") {
        filteredHotels.sort((a, b) => b.price - a.price);
    } else if (sortValue === "rating") {
        filteredHotels.sort((a, b) => b.rating - a.rating);
    }

    return filteredHotels;
}



/* =====================================================
   9. DISPLAY HOTEL CARDS
===================================================== */

function displaySearchHotels() {

    const filteredHotels = getFilteredSearchHotels();

    searchHotelGrid.innerHTML = "";

    searchHotelCount.textContent =
        filteredHotels.length +
        (filteredHotels.length === 1 ? " hotel found" : " hotels found");


    if (filteredHotels.length === 0) {

        searchNoResults.hidden = false;

        return;

    }

    searchNoResults.hidden = true;


    filteredHotels.forEach(function (hotel) {

        const hotelCard = document.createElement("article");

        hotelCard.className = "search-hotel-card";

        const hotelImage = hotel.image ||
            "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=900&q=85";

        hotelCard.innerHTML = `

            <div class="search-hotel-image">

                <img
                    src="${escapeSearchHTML(hotelImage)}"
                    alt="${escapeSearchHTML(hotel.name)}"
                    loading="lazy"
                >

                <span class="search-hotel-category">
                    ${escapeSearchHTML(hotel.category)}
                </span>

            </div>


            <div class="search-hotel-content">

                <div class="search-hotel-heading">

                    <h3>${escapeSearchHTML(hotel.name)}</h3>

                    <span class="search-hotel-rating">
                        ★ ${Number(hotel.rating).toFixed(1)}
                    </span>

                </div>


                <p class="search-hotel-location">
                    📍 ${escapeSearchHTML(hotel.location)}
                </p>


                <p class="search-hotel-description">
                    ${escapeSearchHTML(hotel.description)}
                </p>


                <div class="search-hotel-footer">

                    <div class="search-hotel-price">

                        <strong>
                            ${formatSearchPrice(hotel.price)}
                        </strong>

                        <span> / night</span>

                    </div>


                    <a
                        href="hotel-details.html?id=${encodeURIComponent(hotel.id)}"
                        class="primary-button">

                        View Details

                    </a>

                </div>

            </div>

        `;

        searchHotelGrid.appendChild(hotelCard);

    });

}


/* =====================================================
   10. CLEAR ALL FILTERS
===================================================== */

function resetSearchFilters() {

    resultCategoryFilter.value = "all";

    resultPriceFilter.value = "all";

    resultRatingFilter.value = "0";

    resultSort.value = "recommended";

    displaySearchHotels();

}


clearSearchFilters.addEventListener("click", resetSearchFilters);

emptyClearFilters.addEventListener("click", resetSearchFilters);


/* =====================================================
   11. FILTER EVENT LISTENERS
===================================================== */

resultCategoryFilter.addEventListener("change", displaySearchHotels);

resultPriceFilter.addEventListener("change", displaySearchHotels);

resultRatingFilter.addEventListener("change", displaySearchHotels);

resultSort.addEventListener("change", displaySearchHotels);


/* =====================================================
   12. MOBILE NAVIGATION
===================================================== */

const searchMenuToggle = document.getElementById("menuToggle");

const searchNavLinks = document.getElementById("navLinks");

if (searchMenuToggle && searchNavLinks) {

    searchMenuToggle.addEventListener("click", function () {

        searchNavLinks.classList.toggle("active");

    });

}


/* =====================================================
   13. INITIALIZE SEARCH PAGE
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    displaySearchInformation();

    displaySearchHotels();

});
