// Booking JavaScript for CinemaVerse

// Booking management functions
function saveBooking(bookingData) {
  const bookings = getBookings();
  const bookingId = Date.now().toString();
  const booking = {
    id: bookingId,
    ...bookingData,
    timestamp: new Date().toISOString()
  };
  bookings.push(booking);
  localStorage.setItem('bookings', JSON.stringify(bookings));
  return bookingId;
}

function getBookings() {
  const bookings = localStorage.getItem('bookings');
  return bookings ? JSON.parse(bookings) : [];
}

function getBookingById(id) {
  const bookings = getBookings();
  return bookings.find(booking => booking.id === id);
}

function cancelBooking(id) {
  const bookings = getBookings();
  const updatedBookings = bookings.map(booking =>
    booking.id === id ? { ...booking, status: 'cancelled' } : booking
  );
  localStorage.setItem('bookings', JSON.stringify(updatedBookings));
}

function deleteBooking(id) {
  const bookings = getBookings();
  const updatedBookings = bookings.filter(booking => booking.id !== id);
  localStorage.setItem('bookings', JSON.stringify(updatedBookings));
}

// Generate booking summary
function generateBookingSummary() {
  const selectedMovie = localStorage.getItem('selectedMovie');
  const selectedDate = localStorage.getItem('selectedDate');
  const selectedTime = localStorage.getItem('selectedTime');
  const selectedSeats = JSON.parse(localStorage.getItem('selectedSeats') || '[]');

  if (!selectedMovie || !selectedDate || !selectedTime || selectedSeats.length === 0) {
    alert('Missing booking information. Please go back and complete your selection.');
    window.location.href = 'index.html';
    return;
  }

  const movie = movies[selectedMovie];
  const date = new Date(selectedDate);
  const premiumSeats = selectedSeats.filter(seat => ['I', 'J'].includes(seat.charAt(0)));
  const regularSeats = selectedSeats.filter(seat => !['I', 'J'].includes(seat.charAt(0)));

  const regularPrice = regularSeats.length * 10;
  const premiumPrice = premiumSeats.length * 15;
  const totalPrice = regularPrice + premiumPrice;

  // Update summary display
  document.getElementById('summaryMovie').textContent = movie.title;
  document.getElementById('summaryDate').textContent = date.toLocaleDateString();
  document.getElementById('summaryTime').textContent = selectedTime;
  document.getElementById('summarySeats').textContent = selectedSeats.join(', ');
  document.getElementById('summaryRegular').textContent = `${regularSeats.length} x $10 = $${regularPrice.toFixed(2)}`;
  document.getElementById('summaryPremium').textContent = `${premiumSeats.length} x $15 = $${premiumPrice.toFixed(2)}`;
  document.getElementById('summaryTotal').textContent = `$${totalPrice.toFixed(2)}`;

  // Store booking data for payment
  localStorage.setItem('bookingSummary', JSON.stringify({
    movie: movie.title,
    date: date.toISOString(),
    time: selectedTime,
    seats: selectedSeats,
    regularPrice,
    premiumPrice,
    totalPrice
  }));
}

// Process payment
function processPayment() {
  const bookingSummary = JSON.parse(localStorage.getItem('bookingSummary'));
  if (!bookingSummary) {
    alert('No booking information found.');
    return;
  }

  // Simulate payment processing
  const paymentBtn = document.getElementById('payBtn');
  paymentBtn.disabled = true;
  paymentBtn.textContent = 'Processing...';

  setTimeout(() => {
    // Save booking
    const bookingId = saveBooking(bookingSummary);

    // Clear temporary data
    localStorage.removeItem('selectedMovie');
    localStorage.removeItem('selectedDate');
    localStorage.removeItem('selectedTime');
    localStorage.removeItem('selectedSeats');
    localStorage.removeItem('bookingSummary');

    // Redirect to confirmation
    window.location.href = `confirmation.html?id=${bookingId}`;
  }, 2000);
}

// Load booking details for confirmation
function loadBookingDetails() {
  const urlParams = new URLSearchParams(window.location.search);
  const bookingId = urlParams.get('id');

  if (!bookingId) {
    alert('No booking ID found.');
    window.location.href = 'index.html';
    return;
  }

  const booking = getBookingById(bookingId);
  if (!booking) {
    alert('Booking not found.');
    window.location.href = 'index.html';
    return;
  }

  // Update confirmation display
  document.getElementById('confirmMovie').textContent = booking.movie;
  document.getElementById('confirmDate').textContent = new Date(booking.date).toLocaleDateString();
  document.getElementById('confirmTime').textContent = booking.time;
  document.getElementById('confirmSeats').textContent = booking.seats.join(', ');
  document.getElementById('confirmTotal').textContent = `$${booking.totalPrice.toFixed(2)}`;
  document.getElementById('bookingId').textContent = bookingId;

  // Generate QR code (simulated)
  generateQRCode(bookingId);
}

// Generate QR code (simulated)
function generateQRCode(bookingId) {
  const qrContainer = document.getElementById('qrCode');
  qrContainer.innerHTML = `
    <div style="width: 150px; height: 150px; background: #f0f0f0; border: 2px solid #333; display: flex; align-items: center; justify-content: center; font-size: 12px; text-align: center;">
      QR Code<br>Booking ID: ${bookingId}
    </div>
  `;
}

// Load bookings for my-bookings page
function loadBookings() {
  const bookings = getBookings();
  const bookingsContainer = document.getElementById('bookingsList');

  if (bookings.length === 0) {
    bookingsContainer.innerHTML = '<p>No bookings found.</p>';
    return;
  }

  bookingsContainer.innerHTML = bookings.map(booking => `
    <div class="booking-card ${booking.status === 'cancelled' ? 'cancelled' : ''}">
      <div class="booking-header">
        <h3>${booking.movie}</h3>
        <span class="booking-id">ID: ${booking.id}</span>
      </div>
      <div class="booking-details">
        <p><strong>Date:</strong> ${new Date(booking.date).toLocaleDateString()}</p>
        <p><strong>Time:</strong> ${booking.time}</p>
        <p><strong>Seats:</strong> ${booking.seats.join(', ')}</p>
        <p><strong>Total:</strong> $${booking.totalPrice.toFixed(2)}</p>
        <p><strong>Status:</strong> ${booking.status || 'Confirmed'}</p>
      </div>
      <div class="booking-actions">
        ${booking.status !== 'cancelled' ? `<button onclick="cancelBooking('${booking.id}'); loadBookings();">Cancel</button>` : ''}
        <button onclick="deleteBooking('${booking.id}'); loadBookings();">Delete</button>
      </div>
    </div>
  `).join('');
}

// Initialize based on current page
document.addEventListener('DOMContentLoaded', function() {
  if (document.getElementById('summaryMovie')) {
    generateBookingSummary();
  } else if (document.getElementById('payBtn')) {
    document.getElementById('payBtn').addEventListener('click', processPayment);
  } else if (document.getElementById('confirmMovie')) {
    loadBookingDetails();
  } else if (document.getElementById('bookingsList')) {
    loadBookings();
  }
});