
/* =====================================================
   STAYEASE - BOOKING CONFIRMATION
   Confirmation Page JavaScript
   HTML5 + CSS3 + Vanilla JavaScript
===================================================== */


/* =====================================================
   1. GET CONFIRMED BOOKING DATA
===================================================== */

const confirmedBooking = JSON.parse(
    localStorage.getItem("stayEaseOrder") || "null"
);


/* =====================================================
   2. FORMAT PRICE
===================================================== */

function formatPrice(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(Number(amount) || 0);
}


/* =====================================================
   3. FORMAT DATE
===================================================== */

function formatDate(dateValue) {
    if (!dateValue) {
        return "--";
    }

    const date = new Date(dateValue + "T00:00:00");

    if (isNaN(date.getTime())) {
        return dateValue;
    }

    return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });
}


/* =====================================================
   4. DISPLAY TEXT SAFELY
===================================================== */

function setText(id, value, fallback = "--") {
    const element = document.getElementById(id);

    if (element) {
        element.textContent =
            value !== undefined && value !== null && value !== ""
                ? value
                : fallback;
    }
}


/* =====================================================
   5. DISPLAY BOOKING INFORMATION
===================================================== */

function displayConfirmation() {

    if (!confirmedBooking) {
        setText(
            "confirmationMessage",
            "No confirmed booking was found. Please complete a booking first."
        );

        setText("confirmationBookingId", "Not available");
        setText("bookingStatus", "Not available");
        setText("confirmationPaymentStatus", "Not available");

        return;
    }

    const booking = confirmedBooking;


    /* BOOKING ID AND STATUS */

    setText(
        "confirmationBookingId",
        booking.bookingId,
        "Not available"
    );

    setText(
        "bookingStatus",
        booking.bookingStatus,
        "Confirmed"
    );


    /* CONFIRMATION DATE */

    let bookingDate = "--";

    if (booking.confirmationDate) {
        const date = new Date(booking.confirmationDate);

        if (!isNaN(date.getTime())) {
            bookingDate = date.toLocaleString("en-IN", {
                day: "2-digit",
                month: "long",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            });
        }
    }

    setText("confirmationDate", bookingDate);


    /* SUCCESS MESSAGE */

    if (booking.paymentMethod === "Cash on Arrival") {
        setText(
            "confirmationMessage",
            "Your reservation is confirmed. Payment will be made at the hotel."
        );
    } else {
        setText(
            "confirmationMessage",
            "Your demo booking has been confirmed successfully!"
        );
    }


    /* HOTEL INFORMATION */

    setText(
        "confirmationHotelName",
        booking.hotelName,
        "StayEase Madikeri Collection"
    );

    setText(
        "confirmationHotelLocation",
        booking.hotelLocation,
        "Madikeri, Coorg"
    );

    setText(
        "confirmationRoomName",
        booking.roomName,
        "Selected Room"
    );


    /* HOTEL IMAGE */

    const hotelImage = document.getElementById(
        "confirmationHotelImage"
    );

    if (hotelImage) {
        hotelImage.src =
            booking.hotelImage ||
            booking.image ||
            "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=900&q=85";

        hotelImage.alt = booking.hotelName || "StayEase Hotel";
    }


    /* CHECK-IN AND CHECK-OUT */

    setText(
        "confirmationCheckin",
        formatDate(booking.checkin)
    );

    setText(
        "confirmationCheckout",
        formatDate(booking.checkout)
    );


    /* NUMBER OF NIGHTS */

    setText(
        "confirmationNights",
        `${booking.nights || 1} Night(s)`
    );


    /* GUESTS AND ROOMS */

    setText(
        "confirmationGuests",
        `${booking.guests || 1} Guest(s)`
    );

    setText(
        "confirmationRooms",
        `${booking.rooms || 1} Room(s)`
    );


    /* PAYMENT METHOD */

    setText(
        "confirmationPaymentMethod",
        booking.paymentMethod
    );


    /* GUEST DETAILS */

    setText(
        "confirmationGuestName",
        booking.guestName
    );

    setText(
        "confirmationGuestEmail",
        booking.guestEmail
    );

    setText(
        "confirmationGuestPhone",
        booking.guestPhone
    );

    setText(
        "confirmationGuestCountry",
        booking.guestCountry
    );


    /* PRICE BREAKDOWN */

    setText(
        "confirmationSubtotal",
        formatPrice(booking.subtotal)
    );

    setText(
        "confirmationTax",
        formatPrice(booking.tax)
    );

    setText(
        "confirmationServiceFee",
        formatPrice(booking.serviceFee)
    );

    setText(
        "confirmationTotal",
        formatPrice(booking.totalPrice)
    );


    /* PAYMENT STATUS */

    setText(
        "confirmationPaymentStatus",
        booking.paymentStatus,
        "Pending"
    );


    /* SPECIAL REQUEST */

    setText(
        "confirmationSpecialRequest",
        booking.specialRequest,
        "No special requests added."
    );
}


/* =====================================================
   6. MOBILE NAVIGATION
===================================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

    });

}


/* =====================================================
   7. INITIALIZE CONFIRMATION PAGE
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    displayConfirmation();

});
