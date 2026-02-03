// main.js - shared data, helpers, homepage, details, showtime, summary
const movies = [
  {
    id: "aurora",
    title: "Aurora City",
    year: 2025,
    genre: "Sci-Fi, Adventure",
    duration: "2h 12m",
    rating: "PG-13",
    poster: "../images/poster-aurora.svg",
    banner: "../images/banner-aurora.svg",
    description: "A hacker and a pilot uncover a signal that can bend reality itself across a neon-soaked mega city.",
    cast: ["Leah Kim", "Jonas Reid", "Priya Kapoor", "Diego Ramos"],
    crew: ["Director: Mia Solis", "Writer: Andre Cole", "Music: Hikari Tan"],
    categories: ["Action", "Sci-Fi"],
    slots: {
      morning: ["09:30 AM", "11:15 AM"],
      evening: ["05:00 PM", "07:30 PM"],
      night: ["09:45 PM", "11:20 PM"],
    },
  },
  {
    id: "echoes",
    title: "Echoes of Tomorrow",
    year: 2025,
    genre: "Thriller, Mystery",
    duration: "1h 58m",
    rating: "PG-13",
    poster: "../images/poster-echoes.svg",
    banner: "../images/banner-echoes.svg",
    description: "A profiler relives the same day hunting a time-leaping suspect before the city vanishes.",
    cast: ["Alma Torres", "Ryan Blake", "Chen Wei", "Sasha Moore"],
    crew: ["Director: Luca Moretti", "Writer: Zoe Quinn", "Music: Nova Drift"],
    categories: ["Thriller"],
    slots: {
      morning: ["10:00 AM", "11:45 AM"],
      evening: ["04:45 PM", "06:30 PM"],
      night: ["09:00 PM", "10:40 PM"],
    },
  },
  {
    id: "tidal",
    title: "Tidal Heart",
    year: 2024,
    genre: "Drama, Romance",
    duration: "2h 05m",
    rating: "PG",
    poster: "../images/poster-tidal.svg",
    banner: "../images/banner-tidal.svg",
    description: "Two marine architects rebuild a storm-torn coast and rediscover each other along the way.",
    cast: ["Camille Roy", "Ethan Hale", "Mara Liu", "Felix Hart"],
    crew: ["Director: Iris Bell", "Writer: Theo Walsh", "Music: Cassian Vale"],
    categories: ["Drama"],
    slots: {
      morning: ["09:15 AM", "11:30 AM"],
      evening: ["05:15 PM", "07:00 PM"],
      night: ["09:30 PM", "10:50 PM"],
    },
  },
  {
    id: "rift",
    title: "The Rift Protocol",
    year: 2025,
    genre: "Action, Tech",
    duration: "2h 20m",
    rating: "PG-13",
    poster: "../images/poster-rift.svg",
    banner: "../images/banner-rift.svg",
    description: "An ex-field agent returns to stop a rogue AI selling quantum exploits on the black market.",
    cast: ["Noah Black", "Sara Idris", "Kai Matsuda", "Tara Wells"],
    crew: ["Director: Omar Neal", "Writer: L. Sanchez", "Music: Felix Voss"],
    categories: ["Action"],
    slots: {
      morning: ["10:10 AM"],
      evening: ["05:40 PM", "07:20 PM"],
      night: ["09:55 PM"],
    },
  },
];

const pricing = { Silver: 8, Gold: 12, Platinum: 16, VIP: 22 };
const premiumSeats = ["E6", "E7", "E8", "F6", "F7", "F8", "G6", "G7", "G8"];
const bookedSeats = ["A3", "A4", "B6", "D7", "F5", "F6", "H9", "I4", "J10"];

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function load(key, fallback = null) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function toast(message, tone = "info") {
  let t = $(".toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = message;
  t.style.borderLeftColor =
    tone === "error" ? "var(--booked)" : tone === "success" ? "var(--available)" : "var(--accent)";
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2200);
}

function generateId() {
  return `MT-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}

function setActiveNav() {
  const links = $$(".nav-links a");
  links.forEach((a) => {
    if (location.pathname.endsWith(a.getAttribute("href"))) a.classList.add("active");
  });
}

function setupTheme() {
  const toggle = $("#themeToggle");
  const stored = load("theme");
  if (stored === "dark") document.body.classList.add("dark");
  toggle?.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    save("theme", document.body.classList.contains("dark") ? "dark" : "light");
  });
}

function searchAndFilterMovies(term = "", category = "All") {
  const q = term.toLowerCase();
  return movies.filter((m) => {
    const matchText =
      m.title.toLowerCase().includes(q) || m.genre.toLowerCase().includes(q) || m.description.toLowerCase().includes(q);
    const matchCategory = category === "All" || m.categories.includes(category);
    return matchText && matchCategory;
  });
}

function renderHome() {
  const grid = $("#movieGrid");
  if (!grid) return;
  const searchInput = $("#searchInput");
  const categorySelect = $("#categorySelect");

  function draw() {
    const term = searchInput?.value || "";
    const cat = categorySelect?.value || "All";
    const data = searchAndFilterMovies(term, cat);
    grid.innerHTML = data
      .map(
        (m) => `
        <article class="card">
          <img src="${m.poster}" alt="${m.title} poster">
          <div class="card-body">
            <div class="badge">${m.genre}</div>
            <h3>${m.title}</h3>
            <div class="meta">
              <span>⏱ ${m.duration}</span>
              <span>⭐ ${m.rating}</span>
            </div>
            <button class="btn" data-book="${m.id}">Book Now</button>
          </div>
        </article>
      `
      )
      .join("");
  }
  draw();
  searchInput?.addEventListener("input", draw);
  categorySelect?.addEventListener("change", draw);

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-book]");
    if (!btn) return;
    const id = btn.dataset.book;
    save("selectedMovieId", id);
    save("selectedSeats", []);
    save("selectedDate", null);
    save("selectedTime", null);
    location.href = "movie-details.html";
  });
}

function getDates(count = 10) {
  const dates = [];
  const now = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    dates.push({
      label: d.toLocaleDateString("en", { weekday: "short" }),
      day: d.getDate(),
      full: d.toISOString().split("T")[0],
      disabled: i === 0 ? false : false,
    });
  }
  return dates;
}

function renderDetails() {
  const movieId = load("selectedMovieId", movies[0].id);
  const movie = movies.find((m) => m.id === movieId) || movies[0];
  save("selectedMovieId", movie.id);

  $("#detailPoster") && ($("#detailPoster").src = movie.poster);
  $("#detailBanner") && ($("#detailBanner").style.backgroundImage = `url('${movie.banner}')`);
  $("#detailTitle") && ($("#detailTitle").textContent = movie.title);
  $("#detailGenre") &&
    ($("#detailGenre").textContent = `${movie.genre} • ${movie.year} • ${movie.duration} • ${movie.rating}`);
  $("#detailDesc") && ($("#detailDesc").textContent = movie.description);
  $("#detailCast") && ($("#detailCast").innerHTML = movie.cast.map((c) => `<span class="tag">${c}</span>`).join(""));
  $("#detailCrew") && ($("#detailCrew").innerHTML = movie.crew.map((c) => `<span class="tag">${c}</span>`).join(""));

  renderDates();
  renderSlots(movie);
}

function renderDates() {
  const dates = getDates();
  const wrap = $("#dateStrip");
  const current = load("selectedDate", dates[0].full);
  save("selectedDate", current);
  if (!wrap) return;
  wrap.innerHTML = dates
    .map(
      (d) => `
        <div class="date-pill ${d.full === current ? "active" : ""}" data-date="${d.full}">
          <strong>${d.label}</strong>
          <div>${d.day}</div>
        </div>
      `
    )
    .join("");
  wrap.addEventListener("click", (e) => {
    const pill = e.target.closest(".date-pill");
    if (!pill) return;
    $$(".date-pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    save("selectedDate", pill.dataset.date);
  });
}

function renderSlots(movie) {
  const wrap = $("#slotWrap");
  if (!wrap) return;
  const current = load("selectedTime", "");
  const goSeatsBtn = $("#goSeats");
  if (goSeatsBtn) goSeatsBtn.disabled = !current;
  const template = (label, times) =>
    times
      .map(
        (t) => `
      <button class="slot ${current === t ? "active" : ""}" data-time="${t}">
        <span>${t}</span>
        <small>${label}</small>
      </button>`
      )
      .join("");
  wrap.innerHTML = `
    ${template("Morning", movie.slots.morning)}
    ${template("Evening", movie.slots.evening)}
    ${template("Night", movie.slots.night)}
  `;
  wrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".slot");
    if (!btn) return;
    $$(".slot").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    save("selectedTime", btn.dataset.time);
    if (goSeatsBtn) goSeatsBtn.disabled = false;
    toast(`Time set to ${btn.dataset.time}`, "success");
  });
}

function populateSummary() {
  const movie = getSelectedMovie();
  const seats = load("selectedSeats", []);
  const date = load("selectedDate", "");
  const time = load("selectedTime", "");
  const total = seats.reduce((a, s) => a + Number(s.price), 0);
  save("totalAmount", total);

  $("#sumPoster") && ($("#sumPoster").src = movie.poster);
  $("#sumBanner") && ($("#sumBanner").style.backgroundImage = `url('${movie.banner}')`);
  $("#sumTitle") && ($("#sumTitle").textContent = movie.title);
  $("#sumDate") && ($("#sumDate").textContent = date || "Pick a date");
  $("#sumTime") && ($("#sumTime").textContent = time || "Pick a time");
  $("#sumSeats") && ($("#sumSeats").textContent = seats.map((s) => s.id).join(", ") || "No seats");
  $("#sumPrice") && ($("#sumPrice").textContent = `$${total.toFixed(2)}`);

  const breakdown = $("#breakdown");
  if (breakdown) {
    breakdown.innerHTML = seats
      .map((s) => `<div class="summary-row"><span>${s.id} • ${s.category}</span><strong>$${s.price}</strong></div>`)
      .join("");
  }
}

function getSelectedMovie() {
  const movieId = load("selectedMovieId", movies[0].id);
  return movies.find((m) => m.id === movieId) || movies[0];
}

function guardContinue(btnId, target) {
  const btn = document.getElementById(btnId);
  btn?.addEventListener("click", () => {
    const date = load("selectedDate", "");
    const time = load("selectedTime", "");
    if (!date || !time) return toast("Select date and time first", "error");
    if (target === "seats") {
      location.href = "seats.html";
    } else if (target === "summary") {
      const seats = load("selectedSeats", []);
      if (!seats.length) return toast("Choose seats first", "error");
      location.href = "summary.html";
    }
  });
}

function createBookingRecord(paid = false) {
  const movie = getSelectedMovie();
  const seats = load("selectedSeats", []);
  const date = load("selectedDate", "");
  const time = load("selectedTime", "");
  const total = load("totalAmount", seats.reduce((a, s) => a + Number(s.price), 0));
  const id = generateId();
  const record = {
    id,
    movieId: movie.id,
    movieTitle: movie.title,
    poster: movie.poster,
    date,
    time,
    seats,
    total,
    status: paid ? "Active" : "Pending",
    createdAt: Date.now(),
  };
  const list = load("bookings", []);
  list.unshift(record);
  save("bookings", list);
  save("ticketNumber", id);
  const locked = load("lockedSeats", []);
  locked.push(
    ...seats.map((s) => ({
      id: s.id,
      date,
      time,
    }))
  );
  save("lockedSeats", locked);
  return record;
}

function wireCancelButtons() {
  const cancel = $("#cancelBooking");
  cancel?.addEventListener("click", () => {
    clearSelection();
    toast("Booking cancelled", "error");
    setTimeout(() => (location.href = "index.html"), 300);
  });
}

function clearSelection() {
  ["selectedMovieId", "selectedSeats", "selectedDate", "selectedTime", "totalAmount", "paid", "ticketNumber"].forEach(
    (k) => localStorage.removeItem(k)
  );
}

function initMain() {
  setActiveNav();
  setupTheme();
  wireCancelButtons();
  const page = document.body.dataset.page;
  if (page === "home") renderHome();
  if (page === "details") {
    renderDetails();
    guardContinue("directSeats", "seats");
  }
  if (page === "showtime") {
    renderDetails();
    guardContinue("goSeats", "seats");
  }
  if (page === "summary") {
    populateSummary();
    $("#toPayment")?.addEventListener("click", () => (location.href = "payment.html"));
  }
}

document.addEventListener("DOMContentLoaded", initMain);

