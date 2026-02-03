// seats.js - seat layout logic
function seatCategory(row) {
  if (["A", "B", "C", "D"].includes(row)) return "Silver";
  if (["E", "F", "G"].includes(row)) return "Gold";
  if (["H", "I"].includes(row)) return "Platinum";
  return "VIP";
}

function renderSeatMap() {
  const wrap = document.getElementById("seatWrap");
  if (!wrap) return;
  const selected = load("selectedSeats", []);
  const locked = load("lockedSeats", []);
  const currentDate = load("selectedDate", "");
  const currentTime = load("selectedTime", "");
  wrap.innerHTML = "";
  const rows = "ABCDEFGHIJ".split("");
  rows.forEach((row) => {
    const rowEl = document.createElement("div");
    rowEl.className = "seat-row";
    const label = document.createElement("div");
    label.className = "seat-label";
    label.textContent = row;
    rowEl.appendChild(label);
    for (let c = 1; c <= 12; c++) {
      if (c === 7) {
        const aisle = document.createElement("div");
        aisle.className = "seat-label";
        rowEl.appendChild(aisle);
      }
      const id = `${row}${c}`;
      const seatEl = document.createElement("button");
      seatEl.type = "button";
      seatEl.className = "seat available";
      seatEl.dataset.id = id;
      const category = seatCategory(row);
      seatEl.dataset.category = category;
      seatEl.dataset.price = pricing[category];
      seatEl.textContent = c;
      const isLocked = locked.some((l) => l.id === id && l.date === currentDate && l.time === currentTime);
      if (bookedSeats.includes(id) || isLocked) {
        seatEl.classList.remove("available");
        seatEl.classList.add("booked");
        seatEl.disabled = true;
      }
      if (premiumSeats.includes(id)) {
        seatEl.classList.add("premium");
      }
      if (selected.some((s) => s.id === id)) seatEl.classList.add("selected");
      seatEl.addEventListener("click", () => toggleSeat(seatEl));
      rowEl.appendChild(seatEl);
    }
    wrap.appendChild(rowEl);
  });
  updateSeatSidebar();
}

function toggleSeat(el) {
  const id = el.dataset.id;
  const category = el.dataset.category;
  const price = Number(el.dataset.price);
  let selected = load("selectedSeats", []);
  const exists = selected.find((s) => s.id === id);
  if (exists) {
    selected = selected.filter((s) => s.id !== id);
    el.classList.remove("selected");
    toast(`Seat ${id} removed`, "info");
  } else {
    selected.push({ id, category, price });
    el.classList.add("selected");
    el.animate([{ transform: "scale(0.92)" }, { transform: "scale(1)" }], { duration: 200, easing: "ease-out" });
    toast(`Seat ${id} added`, "success");
  }
  save("selectedSeats", selected);
  updateSeatSidebar();
}

function updateSeatSidebar() {
  const seats = load("selectedSeats", []);
  const list = document.getElementById("selectedList");
  const total = seats.reduce((a, s) => a + Number(s.price), 0);
  save("totalAmount", total);
  if (list) {
    list.innerHTML = seats.length
      ? seats.map((s) => `<span class="tag">${s.id} • ${s.category} ($${s.price})</span>`).join("")
      : `<span class="muted">No seats selected</span>`;
  }
  const totalEl = document.getElementById("totalPrice");
  if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
  const mini = document.getElementById("miniSeats");
  if (mini) mini.textContent = seats.map((s) => s.id).join(", ") || "—";

  const movie = getSelectedMovie();
  document.getElementById("miniMovie") && (document.getElementById("miniMovie").textContent = movie.title);
  document.getElementById("miniDate") &&
    (document.getElementById("miniDate").textContent = load("selectedDate", "Select date"));
  document.getElementById("miniTime") &&
    (document.getElementById("miniTime").textContent = load("selectedTime", "Select time"));
}

function initSeatsPage() {
  const proceed = document.getElementById("toSummary");
  proceed?.addEventListener("click", () => {
    const seats = load("selectedSeats", []);
    const date = load("selectedDate", "");
    const time = load("selectedTime", "");
    if (!date || !time) return toast("Pick date and showtime first", "error");
    if (!seats.length) return toast("Please choose at least one seat", "error");
    location.href = "summary.html";
  });
  renderSeatMap();
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.body.dataset.page === "seats") {
    initSeatsPage();
  }
});

