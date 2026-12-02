
/* =====================================================
   STAYEASE - PAYMENT JAVASCRIPT
   HTML5 + CSS3 + VANILLA JAVASCRIPT
===================================================== */


/* =====================================================
   1. GET BOOKING INFORMATION
===================================================== */

let bookingData = null;

try {
    bookingData = JSON.parse(
        localStorage.getItem("stayEaseBooking")
    );
} catch (error) {
    bookingData = null;
}


/* =====================================================
   2. GET HTML ELEMENTS
===================================================== */

const paymentForm = document.getElementById("paymentForm");

const paymentError = document.getElementById("paymentError");

const upiFields = document.getElementById("upiFields");

const cardFields = document.getElementById("cardFields");

const payNowButton = document.getElementById("payNowButton");


/* =====================================================
   3. FORMAT PRICE
===================================================== */

function formatPaymentPrice(amount) {

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(amount);

}


/* =====================================================
   4. FORMAT DATE
===================================================== */

function formatPaymentDate(dateValue) {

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
   5. DISPLAY PAYMENT SUMMARY
===================================================== */

function displayPaymentSummary() {

    if (!bookingData) {
        return;
    }

    document.getElementById("paymentHotelName").textContent =
        bookingData.hotelName || "StayEase Madikeri Collection";

    document.getElementById("paymentHotelLocation").textContent =
        bookingData.hotelLocation || "Madikeri, Coorg";

    document.getElementById("paymentRoomName").textContent =
        bookingData.roomName || "-";

    document.getElementById("paymentCheckin").textContent =
        formatPaymentDate(bookingData.checkin);

    document.getElementById("paymentCheckout").textContent =
        formatPaymentDate(bookingData.checkout);

    document.getElementById("paymentGuests").textContent =
        (bookingData.guests || 2) + " Guests";

    document.getElementById("paymentNights").textContent =
        (bookingData.nights || 1) + " Nights";


    const subtotal = Number(bookingData.subtotal) || 0;

    const tax = Number(bookingData.tax) || 0;

    const serviceFee = Number(bookingData.serviceFee) || 0;

    const total = Number(bookingData.totalPrice) || 0;


    document.getElementById("paymentSubtotal").textContent =
        formatPaymentPrice(subtotal);

    document.getElementById("paymentTax").textContent =
        formatPaymentPrice(tax);

    document.getElementById("paymentServiceFee").textContent =
        formatPaymentPrice(serviceFee);

    document.getElementById("paymentTotal").textContent =
        formatPaymentPrice(total);

}


/* =====================================================
   6. PAYMENT METHOD SWITCHING
===================================================== */

const paymentMethods = document.querySelectorAll(
    'input[name="paymentMethod"]'
);


function updatePaymentFields() {

    const selectedMethod = document.querySelector(
        'input[name="paymentMethod"]:checked'
    );

    if (!selectedMethod) {
        return;
    }

    const method = selectedMethod.value;

    upiFields.hidden = method !== "UPI";

    cardFields.hidden = method !== "Card";

    if (method === "Cash on Arrival") {

        payNowButton.textContent = "Confirm Reservation";

    } else {

        payNowButton.textContent = "Confirm Demo Payment";

    }

    paymentError.textContent = "";

}


paymentMethods.forEach(method => {

    method.addEventListener("change", updatePaymentFields);

});


/* =====================================================
   7. CARD NUMBER FORMATTING
===================================================== */

const cardNumberInput = document.getElementById("cardNumber");

if (cardNumberInput) {

    cardNumberInput.addEventListener("input", function () {

        let number = this.value.replace(/\D/g, "").slice(0, 16);

        this.value = number.replace(/(\d{4})(?=\d)/g, "$1 ");

    });

}


/* =====================================================
   8. CARD EXPIRY FORMATTING
===================================================== */

const cardExpiryInput = document.getElementById("cardExpiry");

if (cardExpiryInput) {

    cardExpiryInput.addEventListener("input", function () {

        let value = this.value.replace(/\D/g, "").slice(0, 4);

        if (value.length >= 3) {

            value = value.slice(0, 2) + "/" + value.slice(2);

        }

        this.value = value;

    });

}


/* =====================================================
   9. VALIDATE UPI
===================================================== */

function validateUPI() {

    const upiId = document.getElementById("upiId").value.trim();

    const upiPattern =
        /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+$/;

    if (!upiPattern.test(upiId)) {

        paymentError.textContent =
            "Please enter a valid demo UPI ID, such as example@upi.";

        return false;

    }

    return true;

}


/* =====================================================
   10. VALIDATE CARD
===================================================== */

function validateCard() {

    const cardName =
        document.getElementById("cardName").value.trim();

    const cardNumber =
        document.getElementById("cardNumber").value.replace(/\s/g, "");

    const expiry =
        document.getElementById("cardExpiry").value.trim();

    const cvv =
        document.getElementById("cardCVV").value.trim();


    if (cardName.length < 3) {

        paymentError.textContent =
            "Please enter the cardholder name.";

        return false;

    }


    if (!/^\d{16}$/.test(cardNumber)) {

        paymentError.textContent =
            "Please enter a valid 16-digit demo card number.";

        return false;

    }


    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {

        paymentError.textContent =
            "Please enter the expiry date in MM/YY format.";

        return false;

    }


    const parts = expiry.split("/");

    const month = Number(parts[0]);

    const year = 2000 + Number(parts[1]);

    const expiryDate = new Date(year, month, 1);

    const currentMonth = new Date();

    currentMonth.setDate(1);

    currentMonth.setHours(0, 0, 0, 0);

    if (expiryDate <= currentMonth) {

        paymentError.textContent =
            "This demo card expiry date has passed.";

        return false;

    }


    if (!/^\d{3,4}$/.test(cvv)) {

        paymentError.textContent =
            "Please enter a valid 3 or 4 digit demo CVV.";

        return false;

    }

    return true;

}


/* =====================================================
   11. CREATE BOOKING ID
===================================================== */

function generateBookingId() {

    return "SE" +
        Date.now().toString().slice(-8);

}


/* =====================================================
   12. SAVE CONFIRMED BOOKING
===================================================== */

function saveConfirmedBooking(method) {

    const bookingId = generateBookingId();

    const confirmedBooking = {

        ...bookingData,

        bookingId: bookingId,

        paymentMethod: method,

        paymentStatus:
            method === "Cash on Arrival"
                ? "Pay at Hotel"
                : "Demo Payment Successful",

        bookingStatus: "Confirmed",

        confirmationDate: new Date().toISOString()

    };


    /* Save current booking */

    localStorage.setItem(
        "stayEaseOrder",
        JSON.stringify(confirmedBooking)
    );


    /* Save booking history */

    let bookings = [];

    try {

        bookings = JSON.parse(
            localStorage.getItem("stayEaseBookings")
        ) || [];

        if (!Array.isArray(bookings)) {
            bookings = [];
        }

    } catch (error) {

        bookings = [];

    }


    bookings.push(confirmedBooking);

    localStorage.setItem(
        "stayEaseBookings",
        JSON.stringify(bookings)
    );


    /* Redirect to confirmation */

    window.location.href = "confirmation.html";

}


/* =====================================================
   13. PAYMENT FORM SUBMISSION
===================================================== */

paymentForm.addEventListener("submit", function (event) {

    event.preventDefault();

    paymentError.textContent = "";


    if (!bookingData) {

        paymentError.textContent =
            "Booking information not found. Please complete your booking first.";

        return;

    }


    if (
        !bookingData.totalPrice ||
        Number(bookingData.totalPrice) <= 0
    ) {

        paymentError.textContent =
            "Invalid booking amount. Please return to the booking page.";

        return;

    }


    const selectedMethod = document.querySelector(
        'input[name="paymentMethod"]:checked'
    );

    if (!selectedMethod) {

        paymentError.textContent =
            "Please select a payment method.";

        return;

    }


    const method = selectedMethod.value;


    /* Validate selected payment method */

    if (method === "UPI" && !validateUPI()) {
        return;
    }


    if (method === "Card" && !validateCard()) {
        return;
    }


    if (
        method !== "UPI" &&
        method !== "Card" &&
        method !== "Cash on Arrival"
    ) {

        paymentError.textContent =
            "Please select a valid payment method.";

        return;

    }


    /*
       DEMO PAYMENT ONLY.
       No real money is transferred.
       No payment gateway is connected.
    */

    saveConfirmedBooking(method);

});


/* =====================================================
   14. MOBILE NAVIGATION
===================================================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

    });

}


/* =====================================================
   15. INITIALIZE PAYMENT PAGE
===================================================== */

if (!bookingData) {

    paymentError.textContent =
        "No booking found. Please complete your hotel booking first.";

    payNowButton.disabled = true;

} else {

    displayPaymentSummary();

    updatePaymentFields();

}


console.log("StayEase Payment Page Loaded");
