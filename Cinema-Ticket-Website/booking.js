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
  const sumTitle = document.getElementById('sumTitle');
  const sumPoster = document.getElementById('sumPoster');
  const sumBanner = document.getElementById('sumBanner');
  const sumDate = document.getElementById('sumDate');
  const sumTime = document.getElementById('sumTime');
  const sumSeats = document.getElementById('sumSeats');
  const sumPrice = document.getElementById('sumPrice');
  const breakdown = document.getElementById('breakdown');

  if (sumTitle) sumTitle.textContent = movie.title;
  if (sumPoster) sumPoster.src = movie.poster;
  if (sumBanner) sumBanner.style.backgroundImage = `url('${movie.banner}')`;
  if (sumDate) sumDate.textContent = date.toLocaleDateString();
  if (sumTime) sumTime.textContent = selectedTime;
  if (sumSeats) sumSeats.textContent = selectedSeats.join(', ');

  // Price breakdown
  if (breakdown) {
    breakdown.innerHTML = '';
    if (regularSeats.length > 0) {
      breakdown.innerHTML += `<div class="summary-row"><span>Standard (${regularSeats.length})</span><strong>$${regularPrice.toFixed(2)}</strong></div>`;
    }
    if (premiumSeats.length > 0) {
      breakdown.innerHTML += `<div class="summary-row"><span>Premium (${premiumSeats.length})</span><strong>$${premiumPrice.toFixed(2)}</strong></div>`;
    }
  }

  if (sumPrice) sumPrice.textContent = `$${totalPrice.toFixed(2)}`;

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

  // Set up proceed to payment button
  const toPaymentBtn = document.getElementById('toPayment');
  if (toPaymentBtn) {
    toPaymentBtn.addEventListener('click', () => {
      window.location.href = 'payment.html';
    });
  }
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
  const isCheckout = urlParams.get('checkout') === 'true';

  if (!bookingId) {
    alert('No booking ID found.');
    window.location.href = 'index.html';
    return;
  }

  let booking;
  if (isCheckout) {
    // Load from checkout data
    const checkoutData = localStorage.getItem('checkoutBooking');
    if (checkoutData) {
      booking = JSON.parse(checkoutData);
    } else {
      alert('Checkout data not found.');
      window.location.href = 'my-bookings.html';
      return;
    }
  } else {
    // Load from regular bookings
    booking = getBookingById(bookingId);
  }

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

  // Update page title and button text for checkout mode
  if (isCheckout) {
    document.querySelector('h1').textContent = 'Checkout Confirmation';
    const backBtn = document.querySelector('.btn.secondary');
    if (backBtn) {
      backBtn.textContent = 'Back to My Bookings';
      backBtn.href = 'my-bookings.html';
    }
  }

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
function loadBookings(searchTerm = '', statusFilter = 'All', sortOrder = 'newest') {
  const bookings = getBookings();
  const bookingsContainer = document.getElementById('bookingsList');

  // Update booking statistics
  updateBookingStats(bookings);

  if (bookings.length === 0) {
    bookingsContainer.innerHTML = '<div class="empty-state"><p>No bookings found.</p><p>Book your first movie ticket to see it here!</p><a href="index.html" class="btn" style="margin-top: 16px;">Start Booking</a></div>';
    return;
  }

  // Filter bookings
  let filteredBookings = bookings.filter(booking => {
    const matchesSearch = !searchTerm || booking.movie.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' ||
      (statusFilter === 'Active' && (!booking.status || booking.status === 'Confirmed')) ||
      (statusFilter === 'Cancelled' && booking.status === 'cancelled');
    return matchesSearch && matchesStatus;
  });

  // Sort bookings
  filteredBookings.sort((a, b) => {
    const dateA = new Date(a.timestamp || a.date);
    const dateB = new Date(b.timestamp || b.date);
    return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
  });

  if (filteredBookings.length === 0) {
    bookingsContainer.innerHTML = '<div class="empty-state"><p>No bookings match your search criteria.</p></div>';
    return;
  }

  bookingsContainer.innerHTML = filteredBookings.map(booking => `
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
        <p><strong>Booked on:</strong> ${new Date(booking.timestamp || booking.date).toLocaleDateString()}</p>
      </div>
      <div class="booking-actions">
        ${booking.status !== 'cancelled' ? `<button onclick="cancelBookingAction('${booking.id}')" class="btn secondary">Cancel</button>` : `<button onclick="reactivateBooking('${booking.id}')" class="btn">Re-activate</button>`}
        ${isUpcomingBooking(booking) ? `<button onclick="proceedToCheckout('${booking.id}')" class="btn">Proceed to Checkout</button>` : ''}
        <button onclick="downloadTicket('${booking.id}')" class="btn outline">Download Ticket</button>
        <button onclick="bookAgain('${booking.id}')" class="btn outline">Book Again</button>
        <button onclick="deleteBookingAction('${booking.id}')" class="btn outline">Delete</button>
      </div>
    </div>
  `).join('');
}

// Update booking statistics
function updateBookingStats(bookings) {
  const statsContainer = document.getElementById('bookingStats');
  if (!statsContainer) return;

  const totalBookings = bookings.length;
  const activeBookings = bookings.filter(b => !b.status || b.status === 'Confirmed').length;
  const cancelledBookings = bookings.filter(b => b.status === 'cancelled').length;
  const totalSpent = bookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0);

  statsContainer.innerHTML = `
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-number">${totalBookings}</div>
        <div class="stat-label">Total Bookings</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">${activeBookings}</div>
        <div class="stat-label">Active</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">${cancelledBookings}</div>
        <div class="stat-label">Cancelled</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">$${totalSpent.toFixed(2)}</div>
        <div class="stat-label">Total Spent</div>
      </div>
    </div>
  `;
}

// Cancel booking with confirmation
function cancelBookingAction(id) {
  if (confirm('Are you sure you want to cancel this booking? This action cannot be undone.')) {
    cancelBooking(id);
    loadBookings();
  }
}

// Delete booking with confirmation
function deleteBookingAction(id) {
  if (confirm('Are you sure you want to permanently delete this booking? This action cannot be undone.')) {
    deleteBooking(id);
    loadBookings();
  }
}

// Book again - redirect to movie details
function bookAgain(id) {
  const booking = getBookingById(id);
  if (booking) {
    // Find the movie key from the movie title
    const movieKey = Object.keys(movies).find(key => movies[key].title === booking.movie);
    if (movieKey) {
      localStorage.setItem('selectedMovie', movieKey);
      window.location.href = 'movie-details.html';
    } else {
      alert('Movie not found in catalog.');
    }
  }
}

// Re-activate cancelled booking
function reactivateBooking(id) {
  if (confirm('Are you sure you want to re-activate this cancelled booking?')) {
    const bookings = getBookings();
    const updatedBookings = bookings.map(booking =>
      booking.id === id ? { ...booking, status: 'Confirmed' } : booking
    );
    localStorage.setItem('bookings', JSON.stringify(updatedBookings));
    loadBookings();
  }
}

// Show recent bookings (last 3)
function showRecentBookings() {
  const bookings = getBookings();
  if (bookings.length === 0) {
    alert('No bookings found.');
    return;
  }

  // Sort by timestamp (newest first) and take first 3
  const recentBookings = bookings
    .sort((a, b) => new Date(b.timestamp || b.date) - new Date(a.timestamp || a.date))
    .slice(0, 3);

  const message = recentBookings.map((booking, index) =>
    `${index + 1}. ${booking.movie} - ${new Date(booking.date).toLocaleDateString()} at ${booking.time} (${booking.status || 'Confirmed'})`
  ).join('\n');

  alert(`Your Recent Bookings:\n\n${message}`);
}

// Check if booking is upcoming (future date)
function isUpcomingBooking(booking) {
  if (booking.status === 'cancelled') return false;
  const bookingDateTime = new Date(`${booking.date.split('T')[0]}T${convertTimeTo24Hour(booking.time)}`);
  const now = new Date();
  return bookingDateTime > now;
}

// Convert 12-hour time to 24-hour format
function convertTimeTo24Hour(time12h) {
  const [time, period] = time12h.split(' ');
  let [hours, minutes] = time.split(':');
  hours = parseInt(hours);
  if (period === 'PM' && hours !== 12) {
    hours += 12;
  } else if (period === 'AM' && hours === 12) {
    hours = 0;
  }
  return `${hours.toString().padStart(2, '0')}:${minutes}:00`;
}

// Proceed to checkout for upcoming booking
function proceedToCheckout(id) {
  const booking = getBookingById(id);
  if (!booking) {
    alert('Booking not found.');
    return;
  }

  if (!isUpcomingBooking(booking)) {
    alert('This booking is not eligible for checkout (past date or cancelled).');
    return;
  }

  // Set booking data for checkout
  localStorage.setItem('checkoutBooking', JSON.stringify(booking));

  // Redirect to confirmation page with booking details
  window.location.href = `confirmation.html?id=${booking.id}&checkout=true`;
}

// Download ticket as text file
function downloadTicket(id) {
  const booking = getBookingById(id);
  if (!booking) {
    alert('Booking not found.');
    return;
  }

  const ticketContent = `
CINEMAVERSE - MOVIE TICKET
==========================

Booking ID: ${booking.id}
Movie: ${booking.movie}
Date: ${new Date(booking.date).toLocaleDateString()}
Time: ${booking.time}
Seats: ${booking.seats.join(', ')}
Total: $${booking.totalPrice.toFixed(2)}
Status: ${booking.status || 'Confirmed'}

Booked on: ${new Date(booking.timestamp || booking.date).toLocaleDateString()}

Thank you for choosing CinemaVerse!
Please arrive 15 minutes before showtime.
==========================
  `;

  // Create and download the file
  const blob = new Blob([ticketContent], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ticket-${booking.id}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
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
    // Initialize my-bookings page
    loadBookings();

    // Add event listeners for search and filters
    const bookingSearch = document.getElementById('bookingSearch');
    const statusFilter = document.getElementById('statusFilter');
    const sortOrder = document.getElementById('sortOrder');

    function updateBookings() {
      const searchTerm = bookingSearch ? bookingSearch.value : '';
      const status = statusFilter ? statusFilter.value : 'All';
      const sort = sortOrder ? sortOrder.value : 'newest';
      loadBookings(searchTerm, status, sort);
    }

    if (bookingSearch) {
      bookingSearch.addEventListener('input', updateBookings);
    }
    if (statusFilter) {
      statusFilter.addEventListener('change', updateBookings);
    }
    if (sortOrder) {
      sortOrder.addEventListener('change', updateBookings);
    }
  }
});