
/* =====================================================
   STAYEASE - ROOM DETAILS JAVASCRIPT
   HTML5 + CSS3 + VANILLA JAVASCRIPT
===================================================== */


/* =====================================================
   1. ROOM DATA
===================================================== */

const roomTypes = [
    {
        id: "deluxe",
        name: "Deluxe Room",
        price: 5000,
        guests: 2,
        bed: "King Bed",
        description: "A comfortable and elegant room."
    },

    {
        id: "premium",
        name: "Premium Room",
        price: 7500,
        guests: 3,
        bed: "Queen Bed",
        description: "A spacious room with premium facilities."
    },

    {
        id: "suite",
        name: "Luxury Suite",
        price: 10000,
        guests: 4,
        bed: "King Bed",
        description: "An exclusive luxury accommodation."
    }
];


/* =====================================================
   2. GET URL PARAMETERS
===================================================== */

const roomParams = new URLSearchParams(window.location.search);

const hotelId = roomParams.get("id") || "";
const requestedRoom = roomParams.get("room") || "";

const checkin = roomParams.get("checkin") || "";
const checkout = roomParams.get("checkout") || "";

const guests = Number(roomParams.get("guests")) || 2;
const rooms = Number(roomParams.get("rooms")) || 1;


/* =====================================================
   3. GET SELECTED HOTEL
===================================================== */

let selectedHotel = null;

try {
    selectedHotel = JSON.parse(
        localStorage.getItem("selectedHotel")
    );
} catch (error) {
    selectedHotel = null;
}

if (
    selectedHotel &&
    hotelId &&
    selectedHotel.id !== hotelId
) {
    selectedHotel = null;
}


/* =====================================================
   4. DISPLAY HOTEL INFORMATION
===================================================== */

const hotelNameElement =
    document.getElementById("roomHotelName");

const hotelLocationElement =
    document.getElementById("roomHotelLocation");

if (selectedHotel) {

    if (hotelNameElement) {
        hotelNameElement.textContent = selectedHotel.name;
    }

    if (hotelLocationElement) {
        hotelLocationElement.textContent =
            selectedHotel.location || "Madikeri, Coorg";
    }

} else {

    if (hotelNameElement) {
        hotelNameElement.textContent = "StayEase Madikeri Collection";
    }

    if (hotelLocationElement) {
        hotelLocationElement.textContent = "Madikeri, Coorg";
    }

}


/* =====================================================
   5. FORMAT PRICE
===================================================== */

function formatRoomPrice(price) {

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(price);

}


/* =====================================================
   6. CALCULATE NUMBER OF NIGHTS
===================================================== */

function calculateNights(startDate, endDate) {

    if (!startDate || !endDate) {
        return 1;
    }

    const start = new Date(startDate + "T00:00:00");
    const end = new Date(endDate + "T00:00:00");

    const difference = end.getTime() - start.getTime();

    const nights = Math.ceil(
        difference / (1000 * 60 * 60 * 24)
    );

    return nights > 0 ? nights : 1;

}

const totalNights = calculateNights(checkin, checkout);


/* =====================================================
   7. ROOM SELECTION
===================================================== */

const roomButtons = document.querySelectorAll(
    ".select-room-btn"
);

const roomMessage = document.getElementById(
    "roomSelectionMessage"
);

roomButtons.forEach(button => {

    button.addEventListener("click", function () {

        const roomId = this.dataset.room;

        const selectedRoom = roomTypes.find(
            room => room.id === roomId
        );

        if (!selectedRoom) {
            if (roomMessage) {
                roomMessage.textContent =
                    "Unable to select this room. Please try again.";
            }
            return;
        }

        /* Check guest capacity */

        if (guests > selectedRoom.guests) {

            if (roomMessage) {
                roomMessage.textContent =
                    "This room supports up to " +
                    selectedRoom.guests +
                    " guests. Please choose another room.";
            }

            return;
        }

        /* Calculate price */

        const roomPrice = selectedRoom.price;

        const totalPrice =
            roomPrice * totalNights * rooms;

        /* Create booking selection */

        const bookingSelection = {

            hotelId: selectedHotel ? selectedHotel.id : hotelId,

            hotelName: selectedHotel
                ? selectedHotel.name
                : "StayEase Madikeri Collection",

            hotelLocation: selectedHotel
                ? selectedHotel.location
                : "Madikeri, Coorg",

            roomId: selectedRoom.id,

            roomName: selectedRoom.name,

            roomPrice: roomPrice,

            checkin: checkin,

            checkout: checkout,

            guests: guests,

            rooms: rooms,

            nights: totalNights,

            totalPrice: totalPrice,

            selectedAt: new Date().toISOString()

        };


        /* Save booking selection */

        localStorage.setItem(
            "stayEaseSelectedRoom",
            JSON.stringify(bookingSelection)
        );

        localStorage.setItem(
            "stayEaseBooking",
            JSON.stringify(bookingSelection)
        );


        /* Redirect to booking page */

        const bookingURL = new URL(
            "booking.html",
            window.location.href
        );

        bookingURL.searchParams.set(
            "room",
            selectedRoom.id
        );

        if (bookingSelection.hotelId) {
            bookingURL.searchParams.set(
                "id",
                bookingSelection.hotelId
            );
        }

        if (checkin) {
            bookingURL.searchParams.set("checkin", checkin);
        }

        if (checkout) {
            bookingURL.searchParams.set("checkout", checkout);
        }

        bookingURL.searchParams.set("guests", guests);
        bookingURL.searchParams.set("rooms", rooms);

        window.location.href = bookingURL.href;

    });

});


/* =====================================================
   8. HIGHLIGHT REQUESTED ROOM
===================================================== */

if (requestedRoom) {

    const requestedButton = document.querySelector(
        `.select-room-btn[data-room="${requestedRoom}"]`
    );

    if (requestedButton) {

        const roomCard = requestedButton.closest(
            ".room-option-card"
        );

        if (roomCard) {

            roomCard.style.borderColor = "#c5a46d";

            roomCard.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }

    }

}


/* =====================================================
   9. MOBILE NAVIGATION
===================================================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

    });

}


/* =====================================================
   10. PAGE INITIALIZATION
===================================================== */

console.log("StayEase Room Details Loaded Successfully");

console.log("Selected Hotel:", selectedHotel);

console.log("Available Rooms:", roomTypes);

console.log("Total Nights:", totalNights);
