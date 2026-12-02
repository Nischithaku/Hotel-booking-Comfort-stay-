
/* =====================================================
   STAYEASE - HOTEL BOOKING WEBSITE
   Hotel Listing and Hotel Details JavaScript
===================================================== */


/* =====================================================
   1. HOTEL DATABASE
===================================================== */

const hotels = [

    {
        id: "mountain-view",

        name: "Mountain View Retreat",

        location: "Madikeri, Coorg",

        address: "Madikeri, Kodagu, Karnataka, India",

        category: "luxury",

        price: 8500,

        rating: 4.8,

        reviews: 125,

        image:
            "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1000",

        image2:
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",

        image3:
            "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800",

        image4:
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",

        image5:
            "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800",

        description:
            "Mountain View Retreat is a sample luxury stay experience in Madikeri, surrounded by beautiful landscapes and peaceful natural surroundings. Enjoy elegant accommodation, comfortable facilities and relaxing moments during your Coorg getaway."

    },


    {
        id: "forest-pearl",

        name: "Forest Pearl Resort",

        location: "Madikeri, Coorg",

        address: "Madikeri, Kodagu, Karnataka, India",

        category: "premium",

        price: 10000,

        rating: 4.9,

        reviews: 98,

        image:
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1000",

        image2:
            "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800",

        image3:
            "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800",

        image4:
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800",

        image5:
            "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800",

        description:
            "Forest Pearl Resort is a sample premium property concept designed for travellers who enjoy nature, comfort and peaceful surroundings. Experience stylish interiors and a relaxing getaway in Madikeri."

    },


    {
        id: "green-valley",

        name: "Green Valley Estate",

        location: "Madikeri, Coorg",

        address: "Madikeri, Kodagu, Karnataka, India",

        category: "nature",

        price: 7000,

        rating: 4.6,

        reviews: 85,

        image:
            "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1000",

        image2:
            "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800",

        image3:
            "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800",

        image4:
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",

        image5:
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",

        description:
            "Green Valley Estate is a sample nature retreat concept featuring peaceful surroundings, comfortable rooms and beautiful greenery. It is designed for travellers looking for a relaxing Coorg holiday."

    },


    {
        id: "coorg-comfort",

        name: "Coorg Comfort Stay",

        location: "Madikeri, Coorg",

        address: "Madikeri, Kodagu, Karnataka, India",

        category: "budget",

        price: 3500,

        rating: 4.3,

        reviews: 72,

        image:
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000",

        image2:
            "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800",

        image3:
            "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800",

        image4:
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800",

        image5:
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",

        description:
            "Coorg Comfort Stay is a sample budget accommodation concept offering simple, comfortable facilities for travellers exploring Madikeri and nearby attractions."

    },


    {
        id: "royal-hills",

        name: "Royal Hills Resort",

        location: "Madikeri, Coorg",

        address: "Madikeri, Kodagu, Karnataka, India",

        category: "luxury",

        price: 12000,

        rating: 4.9,

        reviews: 145,

        image:
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",

        image2:
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",

        image3:
            "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800",

        image4:
            "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800",

        image5:
            "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800",

        description:
            "Royal Hills Resort is a sample luxury accommodation concept with spacious interiors, elegant surroundings and a relaxing atmosphere for a memorable stay in Coorg."

    }

];


/* =====================================================
   2. COMMON HELPER FUNCTIONS
===================================================== */

function formatPrice(price) {

    return "₹" + Number(price).toLocaleString("en-IN");

}


function getHotelById(id) {

    return hotels.find(function (hotel) {

        return hotel.id === id;

    });

}


/* =====================================================
   3. MOBILE NAVIGATION
===================================================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

    });

}


/* =====================================================
   4. HOTEL LISTING PAGE
===================================================== */

const hotelGrid = document.getElementById("hotelGrid");

const hotelCount = document.getElementById("hotelCount");

const categoryFilter = document.getElementById("categoryFilter");

const priceFilter = document.getElementById("priceFilter");

const ratingFilter = document.getElementById("ratingFilter");

const sortHotels = document.getElementById("sortHotels");

const clearFilters = document.getElementById("clearFilters");

const noHotelsMessage = document.getElementById("noHotelsMessage");


/* DISPLAY HOTEL CARDS */

function displayHotels(hotelList) {

    if (!hotelGrid) return;


    hotelGrid.innerHTML = "";


    if (hotelCount) {

        hotelCount.textContent =
            hotelList.length + " hotels available in Madikeri";

    }


    if (hotelList.length === 0) {

        if (noHotelsMessage) {

            noHotelsMessage.hidden = false;

        }

        return;

    }


    if (noHotelsMessage) {

        noHotelsMessage.hidden = true;

    }


    hotelList.forEach(function (hotel) {

        const card = document.createElement("article");

        card.className = "hotel-card";


        card.innerHTML = `

            <div class="hotel-card-image">

                <img
                    src="${hotel.image}"
                    alt="${hotel.name}"
                    loading="lazy"
                >

            </div>


            <div class="hotel-card-content">

                <span class="hotel-location">
                    ${hotel.location}
                </span>


                <h3>${hotel.name}</h3>


                <p>
                    ${hotel.description}
                </p>


                <div class="hotel-rating">
                    ★★★★★ ${hotel.rating} / 5
                    <span>(${hotel.reviews} reviews)</span>
                </div>


                <div class="hotel-price">
                    ${formatPrice(hotel.price)}
                    <span>/ night</span>
                </div>


                <a
                    href="hotel-details.html?id=${encodeURIComponent(hotel.id)}"
                    class="primary-button"
                >
                    View Details
                </a>

            </div>

        `;


        hotelGrid.appendChild(card);

    });

}


/* =====================================================
   5. FILTER AND SORT HOTELS
===================================================== */

function filterAndSortHotels() {

    if (!hotelGrid) return;


    let filteredHotels = [...hotels];


    /* CATEGORY FILTER */

    if (categoryFilter && categoryFilter.value !== "all") {

        filteredHotels = filteredHotels.filter(function (hotel) {

            return hotel.category === categoryFilter.value;

        });

    }


    /* PRICE FILTER */

    if (priceFilter && priceFilter.value !== "all") {

        const maximumPrice = Number(priceFilter.value);

        filteredHotels = filteredHotels.filter(function (hotel) {

            return hotel.price < maximumPrice;

        });

    }


    /* RATING FILTER */

    if (ratingFilter && ratingFilter.value !== "0") {

        const minimumRating = Number(ratingFilter.value);

        filteredHotels = filteredHotels.filter(function (hotel) {

            return hotel.rating >= minimumRating;

        });

    }


    /* SORT HOTELS */

    if (sortHotels) {

        if (sortHotels.value === "low") {

            filteredHotels.sort(function (a, b) {

                return a.price - b.price;

            });

        }


        else if (sortHotels.value === "high") {

            filteredHotels.sort(function (a, b) {

                return b.price - a.price;

            });

        }


        else if (sortHotels.value === "rating") {

            filteredHotels.sort(function (a, b) {

                return b.rating - a.rating;

            });

        }

    }


    displayHotels(filteredHotels);

}


/* FILTER EVENTS */

if (categoryFilter) {

    categoryFilter.addEventListener("change", filterAndSortHotels);

}


if (priceFilter) {

    priceFilter.addEventListener("change", filterAndSortHotels);

}


if (ratingFilter) {

    ratingFilter.addEventListener("change", filterAndSortHotels);

}


if (sortHotels) {

    sortHotels.addEventListener("change", filterAndSortHotels);

}


/* CLEAR FILTERS */

if (clearFilters) {

    clearFilters.addEventListener("click", function () {

        categoryFilter.value = "all";

        priceFilter.value = "all";

        ratingFilter.value = "0";

        sortHotels.value = "recommended";


        displayHotels(hotels);

    });

}


/* INITIAL HOTEL DISPLAY */

if (hotelGrid) {

    displayHotels(hotels);

}


/* =====================================================
   6. HOTEL SEARCH FORM
===================================================== */

const hotelSearchForm = document.getElementById("hotelSearchForm");


if (hotelSearchForm) {

    const checkin = document.getElementById("checkin");

    const checkout = document.getElementById("checkout");


    /* SET MINIMUM CHECK-IN DATE */

    if (checkin) {

        const today = new Date();

        const todayString = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, "0"),
            String(today.getDate()).padStart(2, "0")
        ].join("-");

        checkin.min = todayString;

        checkout.min = todayString;


        checkin.addEventListener("change", function () {

            checkout.min = checkin.value;

            if (
                checkout.value &&
                checkout.value <= checkin.value
            ) {

                checkout.value = "";

            }

        });

    }


    hotelSearchForm.addEventListener("submit", function (event) {

        event.preventDefault();


        if (!checkin.value || !checkout.value) {

            alert("Please select your check-in and check-out dates.");

            return;

        }


        if (checkout.value <= checkin.value) {

            alert("Check-out date must be after check-in date.");

            return;

        }


        const destination =
            document.getElementById("destination").value;

        const guests =
            document.getElementById("guests").value;

        const rooms =
            document.getElementById("rooms").value;


        const searchParams = new URLSearchParams({

            destination: destination,

            checkin: checkin.value,

            checkout: checkout.value,

            guests: guests,

            rooms: rooms

        });


        window.location.href =
            "search-results.html?" + searchParams.toString();

    });

}


/* =====================================================
   7. HOTEL DETAILS PAGE
===================================================== */

const hotelName = document.getElementById("hotelName");

const hotelNameBanner =
    document.getElementById("hotelNameBanner");

const hotelLocation =
    document.getElementById("hotelLocation");

const hotelLocationBanner =
    document.getElementById("hotelLocationBanner");

const hotelRating =
    document.getElementById("hotelRating");

const hotelDescription =
    document.getElementById("hotelDescription");

const hotelAddress =
    document.getElementById("hotelAddress");

const hotelPrice =
    document.getElementById("hotelPrice");


/* GET HOTEL ID FROM URL */

const currentURL = new URLSearchParams(window.location.search);

const selectedHotelId = currentURL.get("id");


/* LOAD HOTEL DETAILS */

function loadHotelDetails() {

    if (!hotelName) return;


    const hotel = getHotelById(selectedHotelId);


    if (!hotel) {

        hotelName.textContent = "Hotel Not Found";

        if (hotelNameBanner) {

            hotelNameBanner.textContent = "Hotel Not Found";

        }

        if (hotelDescription) {

            hotelDescription.textContent =
                "Sorry, the requested hotel could not be found. Please explore our hotel collection.";

        }

        if (hotelPrice) {

            hotelPrice.textContent = "Unavailable";

        }

        return;

    }


    /* HOTEL NAME */

    hotelName.textContent = hotel.name;


    if (hotelNameBanner) {

        hotelNameBanner.textContent = hotel.name;

    }


    /* LOCATION */

    if (hotelLocation) {

        hotelLocation.textContent = hotel.location;

    }


    if (hotelLocationBanner) {

        hotelLocationBanner.textContent = hotel.location;

    }


    /* RATING */

    if (hotelRating) {

        hotelRating.textContent =
            "★★★★★ " + hotel.rating + " / 5 (" +
            hotel.reviews + " reviews)";

    }


    /* DESCRIPTION */

    if (hotelDescription) {

        hotelDescription.textContent = hotel.description;

    }


    /* ADDRESS */

    if (hotelAddress) {

        hotelAddress.textContent = hotel.address;

    }


    /* PRICE */

    if (hotelPrice) {

        hotelPrice.textContent = formatPrice(hotel.price);

    }


    /* IMAGE GALLERY */

    const galleryImages = [

        ["mainHotelImage", hotel.image],

        ["hotelImageTwo", hotel.image2],

        ["hotelImageThree", hotel.image3],

        ["hotelImageFour", hotel.image4],

        ["hotelImageFive", hotel.image5]

    ];


    galleryImages.forEach(function (item) {

        const imageElement = document.getElementById(item[0]);

        if (imageElement) {

            imageElement.src = item[1];

            imageElement.alt = hotel.name;

        }

    });


    /* SAVE CURRENT HOTEL */

    localStorage.setItem("selectedHotel", hotel.id);

}


loadHotelDetails();


/* =====================================================
   8. HOTEL DETAILS DATE VALIDATION
===================================================== */

const detailCheckin =
    document.getElementById("detailCheckin");

const detailCheckout =
    document.getElementById("detailCheckout");


function getTodayDate() {

    const today = new Date();

    return [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

}


if (detailCheckin && detailCheckout) {

    detailCheckin.min = getTodayDate();

    detailCheckout.min = getTodayDate();


    detailCheckin.addEventListener("change", function () {

        detailCheckout.min = detailCheckin.value;

        if (
            detailCheckout.value &&
            detailCheckout.value <= detailCheckin.value
        ) {

            detailCheckout.value = "";

        }

    });

}


/* =====================================================
   9. VIEW AVAILABLE ROOMS BUTTON
===================================================== */

const viewAvailableRooms =
    document.getElementById("viewAvailableRooms");


if (viewAvailableRooms) {

    viewAvailableRooms.addEventListener("click", function () {

        const message =
            document.getElementById("hotelDetailsMessage");


        const checkinDate = detailCheckin.value;

        const checkoutDate = detailCheckout.value;

        const guests =
            document.getElementById("detailGuests").value;

        const rooms =
            document.getElementById("detailRooms").value;


        if (!selectedHotelId || !getHotelById(selectedHotelId)) {

            if (message) {

                message.textContent =
                    "Please select a valid hotel first.";

            }

            return;

        }


        if (!checkinDate || !checkoutDate) {

            if (message) {

                message.textContent =
                    "Please select both check-in and check-out dates.";

            }

            return;

        }


        if (checkoutDate <= checkinDate) {

            if (message) {

                message.textContent =
                    "Check-out must be after check-in.";

            }

            return;

        }


        const params = new URLSearchParams({

            id: selectedHotelId,

            checkin: checkinDate,

            checkout: checkoutDate,

            guests: guests,

            rooms: rooms

        });


        window.location.href =
            "room-details.html?" + params.toString();

    });

}


/* =====================================================
   10. SCROLL REVEAL ANIMATION
===================================================== */

const revealElements =
    document.querySelectorAll(".reveal");


if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealElements.forEach(function (element) {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(function (element) {

        element.classList.add("visible");

    });

}


/* =====================================================
   END OF HOTEL JAVASCRIPT
===================================================== */
