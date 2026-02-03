// Seats JavaScript for CinemaVerse

// Seat configuration
const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
const seatsPerRow = 12;
const premiumRows = ['I', 'J']; // Last two rows are premium
const bookedSeats = ['A1', 'A2', 'B5', 'C3', 'D7', 'E10', 'F2', 'G6', 'H4', 'I8', 'J1']; // Some pre-booked seats

let selectedSeats = [];

// Generate seat layout
function generateSeats() {
  const seatWrap = document.getElementById('seatWrap');
  seatWrap.innerHTML = '';

  rows.forEach(row => {
    const rowDiv = document.createElement('div');
    rowDiv.className = 'seat-row';

    // Row label
    const label = document.createElement('div');
    label.className = 'seat-label';
    label.textContent = row;
    rowDiv.appendChild(label);

    // Seats
    for (let i = 1; i <= seatsPerRow; i++) {
      const seat = document.createElement('div');
      const seatId = `${row}${i}`;
      seat.className = 'seat';
      seat.dataset.seat = seatId;
      seat.textContent = i; // Add seat number

      // Determine seat status
      if (bookedSeats.includes(seatId)) {
        seat.classList.add('booked');
      } else {
        seat.classList.add('available');
        if (premiumRows.includes(row)) {
          seat.classList.add('premium');
        }
      }

      seat.addEventListener('click', () => toggleSeat(seat));
      rowDiv.appendChild(seat);
    }

    seatWrap.appendChild(rowDiv);
  });
}

// Toggle seat selection
function toggleSeat(seatElement) {
  if (seatElement.classList.contains('booked')) return;

  const seatId = seatElement.dataset.seat;
  if (seatElement.classList.contains('selected')) {
    seatElement.classList.remove('selected');
    seatElement.classList.add('available');
    selectedSeats = selectedSeats.filter(id => id !== seatId);
  } else {
    seatElement.classList.remove('available');
    seatElement.classList.add('selected');
    selectedSeats.push(seatId);
  }

  updateSummary();
}

// Update booking summary
function updateSummary() {
  const selectedList = document.getElementById('selectedList');
  const totalPrice = document.getElementById('totalPrice');

  selectedList.innerHTML = selectedSeats.map(seat => `<span class="tag">${seat}</span>`).join('');

  const price = selectedSeats.reduce((total, seat) => {
    const row = seat.charAt(0);
    return total + (premiumRows.includes(row) ? 15 : 10);
  }, 0);

  totalPrice.textContent = `$${price.toFixed(2)}`;
}

// Load movie info
function loadMovieInfo() {
  const selectedMovie = localStorage.getItem('selectedMovie');
  const selectedDate = localStorage.getItem('selectedDate');
  const selectedTime = localStorage.getItem('selectedTime');

  if (selectedMovie && movies[selectedMovie]) {
    const movie = movies[selectedMovie];
    document.getElementById('miniMovie').textContent = movie.title;
  }

  if (selectedDate) {
    const date = new Date(selectedDate);
    document.getElementById('miniDate').textContent = date.toLocaleDateString();
  }

  if (selectedTime) {
    document.getElementById('miniTime').textContent = selectedTime;
  }
}

// Proceed to summary
function setupProceedButton() {
  const toSummaryBtn = document.getElementById('toSummary');
  toSummaryBtn.addEventListener('click', () => {
    if (selectedSeats.length > 0) {
      localStorage.setItem('selectedSeats', JSON.stringify(selectedSeats));
      window.location.href = 'summary.html';
    } else {
      alert('Please select at least one seat.');
    }
  });
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
  generateSeats();
  loadMovieInfo();
  updateSummary();
  setupProceedButton();
});
