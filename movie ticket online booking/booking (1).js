// booking.js - booking history, status check, cancellation
function getBookings() {
  return load("bookings", []);
}

function updateBookings(list) {
  save("bookings", list);
}

function renderBookings() {
  const wrap = document.getElementById("bookingList");
  if (!wrap) return;
  const search = document.getElementById("bookingSearch");
  const statusFilter = document.getElementById("statusFilter");
  const sortSelect = document.getElementById("sortOrder");

  function draw() {
    const term = (search?.value || "").toLowerCase();
    const status = statusFilter?.value || "All";
    let items = getBookings();
    if (status !== "All") items = items.filter((b) => b.status === status);
    if (term) items = items.filter((b) => b.movieTitle.toLowerCase().includes(term));
    const sort = sortSelect?.value || "newest";
    items.sort((a, b) => (sort === "newest" ? b.createdAt - a.createdAt : a.createdAt - b.createdAt));
    wrap.innerHTML = items.length
      ? items
          .map(
            (b) => `
        <article class="card">
          <div class="card-body">
            <div class="meta">
              <span class="badge">${b.status}</span>
              <span>${new Date(b.createdAt).toLocaleString()}</span>
            </div>
            <h3>${b.movieTitle}</h3>
            <div class="meta">
              <span>${b.date} • ${b.time}</span>
              <span>Seats: ${b.seats.map((s) => s.id).join(", ")}</span>
            </div>
            <div class="meta">
              <span>ID: ${b.id}</span>
              <strong>$${b.total.toFixed(2)}</strong>
            </div>
            <div class="list">
              <button class="pill secondary" data-view="${b.id}">View Details</button>
              <button class="pill" data-cancel="${b.id}" ${b.status === "Cancelled" ? "disabled" : ""}>Cancel Booking</button>
            </div>
          </div>
        </article>
      `
          )
          .join("")
      : `<p class="muted">No bookings yet.</p>`;
  }
  draw();

  wrap.addEventListener("click", (e) => {
    const btnCancel = e.target.closest("[data-cancel]");
    if (btnCancel) {
      const id = btnCancel.dataset.cancel;
      cancelBookingById(id, true);
      draw();
    }
  });

  search?.addEventListener("input", draw);
  statusFilter?.addEventListener("change", draw);
  sortSelect?.addEventListener("change", draw);
}

function cancelBookingById(id, notify = false) {
  const items = getBookings();
  const booking = items.find((b) => b.id === id);
  if (!booking) {
    if (notify) toast("Booking not found", "error");
    return false;
  }
  booking.status = "Cancelled";
  const locked = load("lockedSeats", []);
  const remainingLocked = locked.filter((l) => !(l.date === booking.date && l.time === booking.time && booking.seats.some((s) => s.id === l.id)));
  save("lockedSeats", remainingLocked);
  updateBookings(items);
  if (notify) toast("Booking cancelled", "success");
  return true;
}

function renderStatusChecker() {
  const form = document.getElementById("statusForm");
  const output = document.getElementById("statusResult");
  if (!form || !output) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("statusId").value.trim();
    const booking = getBookings().find((b) => b.id === id);
    if (!booking) {
      output.innerHTML = `<p class="muted">Booking not found</p>`;
      return;
    }
    output.innerHTML = `
      <div class="summary">
        <div class="summary-row"><span>Status</span><strong>${booking.status}</strong></div>
        <div class="summary-row"><span>Movie</span><strong>${booking.movieTitle}</strong></div>
        <div class="summary-row"><span>Date/Time</span><strong>${booking.date} • ${booking.time}</strong></div>
        <div class="summary-row"><span>Seats</span><strong>${booking.seats.map((s) => s.id).join(", ")}</strong></div>
        <div class="summary-row"><span>Total</span><strong>$${booking.total.toFixed(2)}</strong></div>
      </div>
    `;
  });
}

function renderCancelPage() {
  const form = document.getElementById("cancelForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("cancelId").value.trim();
    const success = cancelBookingById(id, true);
    if (success) document.getElementById("cancelId").value = "";
  });
}

function renderProfile() {
  const nameInput = document.getElementById("profileName");
  const emailInput = document.getElementById("profileEmail");
  const stats = document.getElementById("profileStats");
  const stored = load("profile", { name: "", email: "" });
  if (nameInput) nameInput.value = stored.name || "";
  if (emailInput) emailInput.value = stored.email || "";
  if (stats) {
    const bookings = getBookings();
    const cancelled = bookings.filter((b) => b.status === "Cancelled").length;
    stats.innerHTML = `
      <div class="summary-row"><span>Total</span><strong>${bookings.length}</strong></div>
      <div class="summary-row"><span>Cancelled</span><strong>${cancelled}</strong></div>
      <div class="summary-row"><span>Active</span><strong>${bookings.filter((b) => b.status === "Active").length}</strong></div>
    `;
  }
  const form = document.getElementById("profileForm");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    save("profile", { name: nameInput.value, email: emailInput.value });
    toast("Profile saved", "success");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  if (page === "my-bookings") renderBookings();
  if (page === "check-booking") renderStatusChecker();
  if (page === "cancel-booking") renderCancelPage();
  if (page === "profile") renderProfile();
  if (page === "confirm") renderConfirmationPage();
});

function renderConfirmationPage() {
  const ticketId = load("ticketNumber", "");
  const booking = getBookings().find((b) => b.id === ticketId) || getBookings()[0];
  const movie = getSelectedMovie();
  if (!booking) return;
  document.getElementById("cPoster") && (document.getElementById("cPoster").src = booking.poster || movie.poster);
  document.getElementById("cTitle") && (document.getElementById("cTitle").textContent = booking.movieTitle);
  document.getElementById("cTicket") && (document.getElementById("cTicket").textContent = booking.id);
  document.getElementById("cSeats") &&
    (document.getElementById("cSeats").textContent = booking.seats.map((s) => s.id).join(", "));
  document.getElementById("cDate") && (document.getElementById("cDate").textContent = booking.date);
  document.getElementById("cTime") && (document.getElementById("cTime").textContent = booking.time);
  document.getElementById("cPaid") && (document.getElementById("cPaid").textContent = `$${booking.total.toFixed(2)}`);
  document.getElementById("downloadBtn")?.addEventListener("click", () => toast("Download simulated", "success"));
  document.getElementById("printBtn")?.addEventListener("click", () => window.print());
}

