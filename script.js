// Sample listings power the search, details, and booking experience.
const hotels = [
  {
    id: "casa-oliva",
    name: "Casa Oliva",
    city: "Lisbon",
    country: "Portugal",
    type: "city",
    label: "CITY FAVORITE",
    price: 189,
    rating: 4.92,
    reviews: 128,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Boutique hotel with a blue pool and sun loungers",
    description: "A sun-washed hideaway tucked between Lisbon's tiled lanes and leafy courtyards. Start the day slowly on the rooftop, then wander wherever the afternoon takes you.",
    amenities: ["Rooftop terrace", "Breakfast", "Walkable location"]
  },
  {
    id: "slow-house",
    name: "The Slow House",
    city: "Kyoto",
    country: "Japan",
    type: "retreat",
    label: "GUEST FAVORITE",
    price: 245,
    rating: 4.98,
    reviews: 96,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Peaceful hotel pool surrounded by greenery",
    description: "A quiet, considered stay with garden views and a feeling of calm just beyond the city. Come for the soft mornings; stay for the thoughtful details.",
    amenities: ["Garden", "Tea service", "Quiet neighborhood"]
  },
  {
    id: "salt-and-sky",
    name: "Salt & Sky",
    city: "Santorini",
    country: "Greece",
    type: "coastal",
    label: "SEA VIEW",
    price: 320,
    rating: 4.89,
    reviews: 214,
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Whitewashed Santorini buildings looking out over the sea",
    description: "A bright island retreat perched above the Aegean. Spend the day exploring the caldera and end it watching the sun slip behind the blue horizon.",
    amenities: ["Sea view", "Infinity pool", "Breakfast"]
  },
  {
    id: "palm-and-tide",
    name: "Palm & Tide",
    city: "Bali",
    country: "Indonesia",
    type: "coastal",
    label: "HIDDEN GEM",
    price: 165,
    rating: 4.94,
    reviews: 173,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Tropical Bali coastline with lush green hills",
    description: "A breezy base for barefoot days, fresh fruit breakfasts, and long afternoons in the water. A little tucked away, but close to the coast.",
    amenities: ["Outdoor pool", "Garden", "Beach nearby"]
  },
  {
    id: "cedar-and-stone",
    name: "Cedar & Stone",
    city: "Vancouver",
    country: "Canada",
    type: "retreat",
    label: "NATURE NEARBY",
    price: 210,
    rating: 4.87,
    reviews: 88,
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Warm wooden cabin tucked into a forest",
    description: "A timber-and-glass escape with forest trails on the doorstep and the city within easy reach. A good place to reset, whatever the season.",
    amenities: ["Forest trails", "Fireplace", "Free parking"]
  },
  {
    id: "little-north",
    name: "Little North",
    city: "Copenhagen",
    country: "Denmark",
    type: "city",
    label: "DESIGN PICK",
    price: 198,
    rating: 4.91,
    reviews: 142,
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Elegant contemporary hotel lobby with warm lighting",
    description: "A thoughtful city stay with inviting interiors and the best of Copenhagen close by. Borrow a bike, find a bakery, and make the neighborhood yours.",
    amenities: ["Bike hire", "Cafe", "Central location"]
  }
];

const hotelGrid = document.querySelector("#hotel-grid");
const searchForm = document.querySelector("#search-form");
const destinationInput = document.querySelector("#destination");
const checkInInput = document.querySelector("#check-in");
const checkOutInput = document.querySelector("#check-out");
const searchGuests = document.querySelector("#search-guests");
const searchMessage = document.querySelector("#search-message");
const resultsSummary = document.querySelector("#results-summary");
const emptyState = document.querySelector("#empty-state");
const sortSelect = document.querySelector("#sort-hotels");
const hotelDialog = document.querySelector("#hotel-dialog");
const bookingDialog = document.querySelector("#booking-dialog");
const bookingForm = document.querySelector("#booking-form");

let activeFilter = "all";
let destinationQuery = "";
let selectedHotel = null;
let stayDates = null;

const money = (amount) => new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
}).format(amount);

function dateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function setDefaultDates() {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  checkInInput.min = dateString(today);
  checkOutInput.min = dateString(tomorrow);
  checkInInput.value = dateString(today);
  checkOutInput.value = dateString(tomorrow);
}

function nightsBetween(start, end) {
  const startDate = new Date(`${start}T00:00:00`);
  const endDate = new Date(`${end}T00:00:00`);
  return Math.round((endDate - startDate) / 86400000);
}

function getVisibleHotels() {
  const query = destinationQuery.trim().toLowerCase();
  let visible = hotels.filter((hotel) => {
    const matchesDestination = !query || `${hotel.name} ${hotel.city} ${hotel.country}`.toLowerCase().includes(query);
    const matchesType = activeFilter === "all" || hotel.type === activeFilter;
    return matchesDestination && matchesType;
  });

  if (sortSelect.value === "price-low") visible.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "price-high") visible.sort((a, b) => b.price - a.price);
  if (sortSelect.value === "rating") visible.sort((a, b) => b.rating - a.rating);
  return visible;
}

function renderHotels() {
  const visible = getVisibleHotels();
  hotelGrid.innerHTML = visible.map((hotel) => `
    <article class="hotel-card">
      <div class="hotel-photo-wrap">
        <img class="hotel-photo" src="${hotel.image}" alt="${hotel.imageAlt}" loading="lazy">
        <span class="hotel-label">${hotel.label}</span>
        <button class="favorite-button" type="button" data-favorite="${hotel.id}" aria-label="Save ${hotel.name} to favorites" aria-pressed="false">♡</button>
      </div>
      <div class="hotel-card-content">
        <div class="hotel-card-heading"><div><p class="hotel-location">${hotel.city}, ${hotel.country}</p><h3>${hotel.name}</h3></div><div class="rating"><span>★</span> ${hotel.rating.toFixed(2)}</div></div>
        <p class="hotel-blurb">${hotel.description}</p>
        <div class="hotel-card-bottom">
          <p class="hotel-price"><strong>${money(hotel.price)}</strong><span> / night</span></p>
          <div class="hotel-actions">
            <button class="details-button" type="button" data-details="${hotel.id}">View details</button>
            <button class="book-button" type="button" data-book="${hotel.id}" aria-label="Book ${hotel.name}">Book <span aria-hidden="true">→</span></button>
          </div>
        </div>
      </div>
    </article>
  `).join("");

  const hasResults = visible.length > 0;
  emptyState.hidden = hasResults;
  hotelGrid.hidden = !hasResults;
  if (destinationQuery) {
    resultsSummary.textContent = hasResults
      ? `${visible.length} handpicked ${visible.length === 1 ? "stay" : "stays"} for ${destinationQuery}.`
      : `We couldn't find a stay for "${destinationQuery}".`;
  } else {
    resultsSummary.textContent = `${visible.length} thoughtful places for your next little escape.`;
  }
}

function updateCheckoutMinimum(checkIn, checkOut, checkoutField) {
  const nextDay = new Date(`${checkIn}T00:00:00`);
  nextDay.setDate(nextDay.getDate() + 1);
  checkoutField.min = dateString(nextDay);
  if (checkOut && checkOut <= checkIn) checkoutField.value = dateString(nextDay);
}

function setSearchDates() {
  const today = dateString(new Date());
  if (checkInInput.value < today) checkInInput.value = today;
  updateCheckoutMinimum(checkInInput.value, checkOutInput.value, checkOutInput);
}

function showDetails(hotel) {
  selectedHotel = hotel;
  document.querySelector("#detail-image").src = hotel.image;
  document.querySelector("#detail-image").alt = hotel.imageAlt;
  document.querySelector("#detail-location").textContent = `${hotel.city.toUpperCase()}, ${hotel.country.toUpperCase()} · ${hotel.label}`;
  document.querySelector("#detail-name").textContent = hotel.name;
  document.querySelector("#detail-rating").textContent = hotel.rating.toFixed(2);
  document.querySelector("#detail-reviews").textContent = `(${hotel.reviews} guest reviews)`;
  document.querySelector("#detail-description").textContent = hotel.description;
  document.querySelector("#detail-amenities").innerHTML = hotel.amenities.map((amenity) => `<span>✓ ${amenity}</span>`).join("");
  document.querySelector("#detail-price").textContent = money(hotel.price);
  hotelDialog.showModal();
}

function openBooking(hotel) {
  selectedHotel = hotel;
  stayDates = {
    checkIn: checkInInput.value,
    checkOut: checkOutInput.value,
    guests: searchGuests.value
  };
  document.querySelector("#booking-hotel-name").textContent = `${hotel.name} · ${hotel.city}, ${hotel.country}`;
  document.querySelector("#booking-check-in").value = stayDates.checkIn;
  document.querySelector("#booking-check-in").min = dateString(new Date());
  document.querySelector("#booking-check-out").value = stayDates.checkOut;
  document.querySelector("#booking-guests").value = stayDates.guests;
  document.querySelector("#guest-name").value = "";
  document.querySelector("#guest-email").value = "";
  document.querySelector("#booking-error").textContent = "";
  document.querySelector("#booking-layout").hidden = false;
  document.querySelector("#booking-confirmation").hidden = true;
  updateCheckoutMinimum(stayDates.checkIn, stayDates.checkOut, document.querySelector("#booking-check-out"));
  updatePriceSummary();
  bookingDialog.showModal();
}

function updatePriceSummary() {
  const bookingCheckIn = document.querySelector("#booking-check-in");
  const bookingCheckOut = document.querySelector("#booking-check-out");
  const nights = Math.max(nightsBetween(bookingCheckIn.value, bookingCheckOut.value), 1);
  const subtotal = selectedHotel ? selectedHotel.price * nights : 0;
  const serviceFee = subtotal * 0.08;
  const taxes = subtotal * 0.10;

  document.querySelector("#night-count").textContent = String(nights);
  document.querySelector("#nightly-rate").textContent = money(selectedHotel ? selectedHotel.price : 0);
  document.querySelector("#price-subtotal").textContent = money(subtotal);
  document.querySelector("#price-service").textContent = money(serviceFee);
  document.querySelector("#price-tax").textContent = money(taxes);
  document.querySelector("#price-total").textContent = money(subtotal + serviceFee + taxes);
}

function closeDialog(dialogId) {
  const dialog = document.getElementById(dialogId);
  if (dialog && dialog.open) dialog.close();
}

// Set up navigation, default dates, and the first collection of stays.
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute("aria-label", expanded ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("is-open", !expanded);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    navLinks.classList.remove("is-open");
  });
});

setDefaultDates();
renderHotels();

checkInInput.addEventListener("change", setSearchDates);
checkOutInput.addEventListener("change", () => updateCheckoutMinimum(checkInInput.value, checkOutInput.value, checkOutInput));

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  setSearchDates();
  if (!searchForm.reportValidity()) return;
  if (nightsBetween(checkInInput.value, checkOutInput.value) < 1) {
    searchMessage.textContent = "Choose a check-out date that is at least one night after check-in.";
    return;
  }

  destinationQuery = destinationInput.value.trim();
  searchMessage.textContent = destinationQuery
    ? `Searching sample stays around ${destinationQuery}.`
    : "Showing all handpicked stays.";
  renderHotels();
  document.querySelector("#stays").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelectorAll(".filter-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    activeFilter = chip.dataset.filter;
    document.querySelectorAll(".filter-chip").forEach((item) => {
      const selected = item === chip;
      item.classList.toggle("is-selected", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    renderHotels();
  });
});

sortSelect.addEventListener("change", renderHotels);

hotelGrid.addEventListener("click", (event) => {
  const detailsButton = event.target.closest("[data-details]");
  const bookButton = event.target.closest("[data-book]");
  const favoriteButton = event.target.closest("[data-favorite]");

  if (detailsButton) {
    const hotel = hotels.find((item) => item.id === detailsButton.dataset.details);
    if (hotel) showDetails(hotel);
  }
  if (bookButton) {
    const hotel = hotels.find((item) => item.id === bookButton.dataset.book);
    if (hotel) openBooking(hotel);
  }
  if (favoriteButton) {
    const isFavorite = favoriteButton.getAttribute("aria-pressed") === "true";
    favoriteButton.setAttribute("aria-pressed", String(!isFavorite));
    favoriteButton.textContent = isFavorite ? "♡" : "♥";
    favoriteButton.classList.toggle("is-favorite", !isFavorite);
  }
});

document.querySelector("#clear-search").addEventListener("click", () => {
  destinationInput.value = "";
  destinationQuery = "";
  activeFilter = "all";
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    const selected = chip.dataset.filter === "all";
    chip.classList.toggle("is-selected", selected);
    chip.setAttribute("aria-pressed", String(selected));
  });
  searchMessage.textContent = "";
  renderHotels();
});

document.querySelector("#detail-book").addEventListener("click", () => {
  const hotel = selectedHotel;
  hotelDialog.close();
  if (hotel) openBooking(hotel);
});

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => closeDialog(button.dataset.closeDialog));
});

[hotelDialog, bookingDialog].forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

document.querySelector("#booking-check-in").addEventListener("change", (event) => {
  const checkout = document.querySelector("#booking-check-out");
  updateCheckoutMinimum(event.target.value, checkout.value, checkout);
  updatePriceSummary();
});

document.querySelector("#booking-check-out").addEventListener("change", (event) => {
  updateCheckoutMinimum(document.querySelector("#booking-check-in").value, event.target.value, event.target);
  updatePriceSummary();
});

document.querySelector("#booking-guests").addEventListener("change", updatePriceSummary);

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const bookingCheckIn = document.querySelector("#booking-check-in");
  const bookingCheckOut = document.querySelector("#booking-check-out");
  const bookingError = document.querySelector("#booking-error");
  bookingError.textContent = "";

  if (!bookingForm.reportValidity()) return;
  if (nightsBetween(bookingCheckIn.value, bookingCheckOut.value) < 1) {
    bookingError.textContent = "Check-out must be at least one night after check-in.";
    bookingCheckOut.focus();
    return;
  }

  const nights = nightsBetween(bookingCheckIn.value, bookingCheckOut.value);
  const total = document.querySelector("#price-total").textContent;
  const guestName = document.querySelector("#guest-name").value.trim();
  const firstName = guestName.split(/\s+/)[0];
  const reference = `SE-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

  document.querySelector("#confirmation-message").textContent =
    `${firstName}, your ${nights}-night demo stay at ${selectedHotel.name} is ready to review. Estimated total: ${total}.`;
  document.querySelector("#confirmation-reference").textContent = reference;
  document.querySelector("#booking-layout").hidden = true;
  document.querySelector("#booking-confirmation").hidden = false;
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  document.querySelector("#contact-feedback").textContent =
    "Thanks for your note. This demo form doesn't send or store messages.";
  event.currentTarget.reset();
});

document.querySelector("#contact-form").addEventListener("input", () => {
  document.querySelector("#contact-feedback").textContent = "";
});
