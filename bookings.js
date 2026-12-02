
/* =====================================================
   STAYEASE - BOOKING PAGE JAVASCRIPT
   HTML5 + CSS3 + VANILLA JAVASCRIPT
===================================================== */


/* =====================================================
   1. GET SELECTED ROOM DETAILS
===================================================== */

let bookingData = null;

try {
    bookingData = JSON.parse(
        localStorage.getItem("stayEaseSelectedRoom")
    );
} catch (error) {
    bookingData = null;
}

if (!bookingData) {
    try {
        bookingData = JSON.parse(
            localStorage.getItem("stayEaseBooking")
        );
    } catch (error) {
        bookingData = null;
    }
}


/* =====================================================
   2. GET HTML ELEMENTS
===================================================== */

const bookingForm = document.getElementById("bookingForm");

const bookingError = document.getElementById("bookingError");

const checkinInput = document.getElementById("bookingCheckin");

const checkoutInput = document.getElementById("bookingCheckout");

const guestsInput = document.getElementById("bookingGuests");

const roomsInput = document.getElementById("bookingRooms");


/* =====================================================
   3. PRICE SETTINGS
===================================================== */

const TAX_PERCENTAGE = 5;

const SERVICE_FEE = 300;


/* =====================================================
   4. FORMAT PRICE
===================================================== */

function formatPrice(amount) {

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(amount);

}


/* =====================================================
   5. FORMAT DATE
===================================================== */

function formatDate(dateValue) {

    if (!dateValue) {
        return "-";
    }

    const date = new Date(dateValue + "T00:00:00");

    return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

}


/* =====================================================
   6. CALCULATE NIGHTS
===================================================== */

function getBookingNights(startDate, endDate) {

    if (!startDate || !endDate) {
        return 0;
    }

    const start = new Date(startDate + "T00:00:00");

    const end = new Date(endDate + "T00:00:00");

    const difference = end.getTime() - start.getTime();

    return Math.round(
        difference / (1000 * 60 * 60 * 24)
    );

}


/* =====================================================
   7. DISPLAY BOOKING SUMMARY
===================================================== */

function updateBookingSummary() {

    if (!bookingData) {
        return;
    }

    const checkin = checkinInput.value;

    const checkout = checkoutInput.value;

    const guests = Number(guestsInput.value);

    const rooms = Number(roomsInput.value);

    const nights = getBookingNights(checkin, checkout);

    const roomPrice = Number(bookingData.roomPrice) || 0;

    const subtotal = roomPrice * nights * rooms;

    const tax = subtotal * TAX_PERCENTAGE / 100;

    const serviceFee = SERVICE_FEE;

    const total = subtotal + tax + serviceFee;


    document.getElementById("summaryHotelName").textContent =
        bookingData.hotelName || "StayEase Madikeri Collection";

    document.getElementById("summaryHotelLocation").textContent =
        bookingData.hotelLocation || "Madikeri, Coorg";

    document.getElementById("summaryRoomName").textContent =
        bookingData.roomName || "-";

    document.getElementById("summaryCheckin").textContent =
        formatDate(checkin);

    document.getElementById("summaryCheckout").textContent =
        formatDate(checkout);

    document.getElementById("summaryGuests").textContent =
        guests;

    document.getElementById("summaryRooms").textContent =
        rooms;

    document.getElementById("summaryNights").textContent =
        nights > 0 ? nights : "-";

    document.getElementById("summaryRoomPrice").textContent =
        formatPrice(subtotal);

    document.getElementById("summaryTax").textContent =
        formatPrice(tax);

    document.getElementById("summaryServiceFee").textContent =
        formatPrice(serviceFee);

    document.getElementById("summaryTotal").textContent =
        formatPrice(total);


    return {
        nights,
        subtotal,
        tax,
        serviceFee,
        total
    };

}


/* =====================================================
   8. INITIALIZE BOOKING FORM
===================================================== */

function initializeBookingForm() {

    if (!bookingData) {

        if (bookingError) {
            bookingError.textContent =
                "Please select a hotel room before continuing. Return to the room details page.";
        }

        if (bookingForm) {
            bookingForm.querySelector(
                'button[type="submit"]'
            ).disabled = true;
        }

        return;
    }

    const today = new Date();

    const todayString =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    checkinInput.min = todayString;

    const params = new URLSearchParams(
        window.location.search
    );

    const urlCheckin = params.get("checkin");

    const urlCheckout = params.get("checkout");

    const urlGuests = params.get("guests");

    const urlRooms = params.get("rooms");

    checkinInput.value =
        urlCheckin || bookingData.checkin || "";

    checkoutInput.value =
        urlCheckout || bookingData.checkout || "";

    guestsInput.value =
        urlGuests || bookingData.guests || 2;

    roomsInput.value =
        urlRooms || bookingData.rooms || 1;

    updateCheckoutMinimum();

    updateBookingSummary();

}


/* =====================================================
   9. CHECKOUT DATE VALIDATION
===================================================== */

function updateCheckoutMinimum() {

    if (!checkinInput.value) {
        checkoutInput.min = "";
        return;
    }

    const checkinDate = new Date(
        checkinInput.value + "T00:00:00"
    );

    checkinDate.setDate(checkinDate.getDate() + 1);

    const minimumCheckout =
        checkinDate.getFullYear() + "-" +
        String(checkinDate.getMonth() + 1).padStart(2, "0") + "-" +
        String(checkinDate.getDate()).padStart(2, "0");

    checkoutInput.min = minimumCheckout;

    if (
        checkoutInput.value &&
        checkoutInput.value <= checkinInput.value
    ) {
        checkoutInput.value = "";
    }

}


/* =====================================================
   10. UPDATE SUMMARY WHEN DETAILS CHANGE
===================================================== */

checkinInput.addEventListener("change", function () {

    updateCheckoutMinimum();

    updateBookingSummary();

});

checkoutInput.addEventListener("change", updateBookingSummary);

guestsInput.addEventListener("change", updateBookingSummary);

roomsInput.addEventListener("change", updateBookingSummary);


/* =====================================================
   11. BOOKING FORM SUBMISSION
===================================================== */

bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    bookingError.textContent = "";


    if (!bookingData) {

        bookingError.textContent =
            "No room selected. Please select a room first.";

        return;
    }


    const guestName =
        document.getElementById("guestName").value.trim();

    const guestEmail =
        document.getElementById("guestEmail").value.trim();

    const guestPhone =
        document.getElementById("guestPhone").value.trim();

    const guestCountry =
        document.getElementById("guestCountry").value;

    const specialRequest =
        document.getElementById("specialRequest").value.trim();

    const checkin = checkinInput.value;

    const checkout = checkoutInput.value;

    const guests = Number(guestsInput.value);

    const rooms = Number(roomsInput.value);


    /* Validate dates */

    const nights = getBookingNights(checkin, checkout);

    if (nights <= 0) {

        bookingError.textContent =
            "Please select a valid check-in and check-out date.";

        return;
    }


    /* Validate guest name */

    if (guestName.length < 3) {

        bookingError.textContent =
            "Please enter your full name.";

        return;
    }


    /* Validate email */

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail)) {

        bookingError.textContent =
            "Please enter a valid email address.";

        return;
    }


    /* Validate mobile number */

    if (!/^[6-9][0-9]{9}$/.test(guestPhone)) {

        bookingError.textContent =
            "Please enter a valid 10-digit Indian mobile number.";

        return;
    }


    /* Validate room capacity */

    const roomCapacity = {
        deluxe: 2,
        premium: 3,
        suite: 4
    };

    const capacity =
        (roomCapacity[bookingData.roomId] || 2) * rooms;

    if (guests > capacity) {

        bookingError.textContent =
            "The selected room capacity is not enough for your guests. Please choose more rooms or another room type.";

        return;
    }


    /* Calculate final price */

    const priceDetails = updateBookingSummary();

    if (!priceDetails || priceDetails.subtotal <= 0) {

        bookingError.textContent =
            "Unable to calculate the booking amount. Please select your room again.";

        return;
    }


    /* Create complete booking object */

    const completedBooking = {

        ...bookingData,

        guestName: guestName,

        guestEmail: guestEmail,

        guestPhone: guestPhone,

        guestCountry: guestCountry,

        specialRequest: specialRequest,

        checkin: checkin,

        checkout: checkout,

        guests: guests,

        rooms: rooms,

        nights: priceDetails.nights,

        subtotal: priceDetails.subtotal,

        tax: priceDetails.tax,

        serviceFee: priceDetails.serviceFee,

        totalPrice: priceDetails.total,

        bookingStatus: "Pending Payment",

        bookingDate: new Date().toISOString()

    };


    /* Save booking information */

    localStorage.setItem(
        "stayEaseBooking",
        JSON.stringify(completedBooking)
    );


    /* Redirect to payment page */

    window.location.href = "payment.html";

});


/* =====================================================
   12. MOBILE NAVIGATION
===================================================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

    });

}


/* =====================================================
   13. START BOOKING PAGE
===================================================== */

initializeBookingForm();

console.log("StayEase Booking Page Loaded");
