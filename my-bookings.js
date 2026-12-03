
/* =====================================================
   STAYEASE - MY BOOKINGS
   Booking History and Cancellation
   HTML5 + CSS3 + Vanilla JavaScript
===================================================== */


/* =====================================================
   1. GET HTML ELEMENTS
===================================================== */

const bookingsContainer = document.getElementById("bookingsContainer");
const emptyBookings = document.getElementById("emptyBookings");
const bookingsMessage = document.getElementById("bookingsMessage");
const bookingStatusFilter = document.getElementById("bookingStatusFilter");


/* =====================================================
   2. LOAD BOOKINGS FROM LOCAL STORAGE
===================================================== */

let allBookings = JSON.parse(
    localStorage.getItem("stayEaseBookings") || "[]"
);


/* =====================================================
   3. FORMAT PRICE
===================================================== */

function formatPrice(amount) {

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(Number(amount) || 0);

}


/* =====================================================
   4. FORMAT DATE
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
        month: "short",
        year: "numeric"
    });

}


/* =====================================================
   5. SAVE BOOKINGS
===================================================== */

function saveBookings() {

    localStorage.setItem(
        "stayEaseBookings",
        JSON.stringify(allBookings)
    );

}


/* =====================================================
   6. UPDATE BOOKING STATISTICS
===================================================== */

function updateBookingStatistics() {

    const total = allBookings.length;

    const confirmed = allBookings.filter(
        booking => booking.bookingStatus === "Confirmed"
    ).length;

    const cancelled = allBookings.filter(
        booking => booking.bookingStatus === "Cancelled"
    ).length;

    document.getElementById("totalBookings").textContent = total;

    document.getElementById("confirmedBookings").textContent = confirmed;

    document.getElementById("cancelledBookings").textContent = cancelled;

}


/* =====================================================
   7. DISPLAY BOOKING CARDS
===================================================== */

function displayBookings() {

    const filterValue = bookingStatusFilter.value;

    let filteredBookings = allBookings;

    if (filterValue !== "all") {

        filteredBookings = allBookings.filter(
            booking => booking.bookingStatus === filterValue
        );

    }

    bookingsContainer.innerHTML = "";

    if (filteredBookings.length === 0) {

        emptyBookings.hidden = false;

        if (allBookings.length === 0) {
            emptyBookings.querySelector("h2").textContent = "No Bookings Yet";

            emptyBookings.querySelector("p").textContent =
                "You haven't made any reservations yet. Discover beautiful stays in Madikeri and Coorg.";
        } else {
            emptyBookings.querySelector("h2").textContent = "No Matching Bookings";

            emptyBookings.querySelector("p").textContent =
                "There are no bookings available under this status.";
        }

        return;

    }

    emptyBookings.hidden = true;

    filteredBookings.slice().reverse().forEach((booking) => {

        const bookingCard = document.createElement("article");

        bookingCard.className = "my-booking-card";

        const status = booking.bookingStatus || "Confirmed";

        const statusClass = status.toLowerCase() === "cancelled"
            ? "cancelled"
            : "confirmed";

        const canCancel = status === "Confirmed";

        const hotelName = booking.hotelName || "StayEase Hotel";

        const roomName = booking.roomName || "Selected Room";

        const bookingId = booking.bookingId || "Not available";

        const hotelLocation = booking.hotelLocation || "Madikeri, Coorg";

        const hotelImage = booking.hotelImage ||
            booking.image ||
            "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=900&q=85";

        bookingCard.innerHTML = `
            <div class="my-booking-card-top">

                <div>
                    <span class="booking-id-label">BOOKING ID</span>
                    <strong>${escapeHTML(bookingId)}</strong>
                </div>

                <span class="my-booking-status ${statusClass}">
                    ${escapeHTML(status)}
                </span>

            </div>

            <div class="my-booking-card-body">

                <img
                    src="${escapeHTML(hotelImage)}"
                    alt="${escapeHTML(hotelName)}"
                    class="my-booking-image"
                >

                <div class="my-booking-info">

                    <h3>${escapeHTML(hotelName)}</h3>

                    <p>${escapeHTML(hotelLocation)}</p>

                    <p><strong>Room:</strong> ${escapeHTML(roomName)}</p>

                    <p>
                        <strong>Check-in:</strong>
                        ${escapeHTML(formatDate(booking.checkin))}
                    </p>

                    <p>
                        <strong>Check-out:</strong>
                        ${escapeHTML(formatDate(booking.checkout))}
                    </p>

                    <p>
                        <strong>Guests:</strong>
                        ${Number(booking.guests) || 1}
                    </p>

                    <p>
                        <strong>Rooms:</strong>
                        ${Number(booking.rooms) || 1}
                    </p>

                </div>

            </div>

            <div class="my-booking-card-bottom">

                <div>
                    <span>Total Amount</span>
                    <strong>${formatPrice(booking.totalPrice)}</strong>
                </div>

                <div>
                    <span>Payment Method</span>
                    <strong>${escapeHTML(booking.paymentMethod || "Not specified")}</strong>
                </div>

                <div>
                    <span>Payment Status</span>
                    <strong>${escapeHTML(booking.paymentStatus || "Pending")}</strong>
                </div>

            </div>

            <div class="my-booking-actions">

                ${
                    canCancel
                    ? `<button
                            type="button"
                            class="cancel-booking-button"
                            data-booking-id="${escapeHTML(bookingId)}">
                            Cancel Booking
                       </button>`
                    : `<span class="cancelled-message">This booking has been cancelled.</span>`
                }

            </div>
        `;

        bookingsContainer.appendChild(bookingCard);

    });

}


/* =====================================================
   8. ESCAPE HTML TEXT
===================================================== */

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function (character) {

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
   9. CANCEL BOOKING
===================================================== */

function cancelBooking(bookingId) {

    const booking = allBookings.find(
        item => String(item.bookingId) === String(bookingId)
    );

    if (!booking || booking.bookingStatus !== "Confirmed") {
        return;
    }

    const confirmed = confirm(
        "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) {
        return;
    }

    booking.bookingStatus = "Cancelled";

    booking.cancellationDate = new Date().toISOString();

    saveBookings();

    /* UPDATE LATEST BOOKING IF IT MATCHES */

    const latestOrder = JSON.parse(
        localStorage.getItem("stayEaseOrder") || "null"
    );

    if (
        latestOrder &&
        String(latestOrder.bookingId) === String(bookingId)
    ) {

        latestOrder.bookingStatus = "Cancelled";

        latestOrder.cancellationDate = booking.cancellationDate;

        localStorage.setItem(
            "stayEaseOrder",
            JSON.stringify(latestOrder)
        );

    }

    bookingsMessage.textContent =
        "Your booking has been cancelled successfully.";

    updateBookingStatistics();

    displayBookings();

}


/* =====================================================
   10. BOOKING FILTER
===================================================== */

bookingStatusFilter.addEventListener("change", function () {

    displayBookings();

});


/* =====================================================
   11. CANCEL BUTTON EVENT
===================================================== */

bookingsContainer.addEventListener("click", function (event) {

    const cancelButton = event.target.closest(
        ".cancel-booking-button"
    );

    if (!cancelButton) {
        return;
    }

    const bookingId = cancelButton.dataset.bookingId;

    cancelBooking(bookingId);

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
   13. INITIALIZE PAGE
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    updateBookingStatistics();

    displayBookings();

});
