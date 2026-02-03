// Booking JavaScript for CinemaVerse

// Sample bookings (in a real app, this would come from a database)
let bookings = JSON.parse(localStorage.getItem('bookings') || '[]');

// Add a sample booking if none exist
if (bookings.length === 0) {
  bookings = [
    {
      id: 'BK001',
      movie: 'aurora',
      date: '2026-02-10',
      time: '7:00 PM',
      seats: ['A3', 'A4'],
      status: 'active',
      total: 20.00,
      bookedAt: '2026-02-03T10:00:00Z'
    },
    {
      id: 'BK002',
      movie: 'echoes',
      date: '2026-02-12',
      time: '4:00 PM',
      seats: ['B2', 'B3', 'B4'],
      status: 'active',
      total: 30.00,
      bookedAt: '2026-02-02T15:30:00Z'
    }
  ];
  localStorage.setItem('bookings', JSON.stringify(bookings));
}

// Render bookings
function renderBookings() {
  const bookingList = document.getElementById('bookingList');
  const searchTerm = document.getElementById('bookingSearch').value.toLowerCase();
  const statusFilter = document.getElementById('statusFilter').value;
  const sortOrder = document.getElementById('sortOrder').value;

  let filteredBookings = bookings.filter(booking => {
    const movie = movies[booking.movie];
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm);
    const matchesStatus = statusFilter === 'All' || booking.status === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  // Sort
  filteredBookings.sort((a, b) => {
    const dateA = new Date(a.bookedAt);
    const dateB = new Date(b.bookedAt);
    return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
  });

  bookingList.innerHTML = '';

  if (filteredBookings.length === 0) {
    bookingList.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--muted);">No bookings found.</p>';
    return;
  }

  filteredBookings.forEach(booking => {
    const movie = movies[booking.movie];
    const card = document.createElement('div');
    card.className = 'card booking-card';
    card.innerHTML = `
      <img src="${movie.poster}" alt="${movie.title}" style="width: 100%; height: 200px; object-fit: cover; border-radius: var(--radius) var(--radius) 0 0;">
      <div style="padding: 16px;">
        <h3>${movie.title}</h3>
        <p style="color: var(--muted); margin: 4px 0;">${booking.date} • ${booking.time}</p>
        <p style="color: var(--muted); margin: 4px 0;">Seats: ${booking.seats.join(', ')}</p>
        <p style="font-weight: bold; margin: 8px 0 0 0;">$${booking.total.toFixed(2)}</p>
        <div style="display: flex; gap: 8px; margin-top: 12px;">
          <span class="tag ${booking.status}">${booking.status}</span>
          <button class="pill secondary small" onclick="cancelBooking('${booking.id}')">Cancel</button>
        </div>
      </div>
    `;
    bookingList.appendChild(card);
  });
}

// Cancel booking
function cancelBooking(bookingId) {
  const booking = bookings.find(b => b.id === bookingId);
  if (booking && booking.status === 'active') {
    if (confirm('Are you sure you want to cancel this booking? This action cannot be undone.')) {
      booking.status = 'cancelled';
      localStorage.setItem('bookings', JSON.stringify(bookings));
      renderBookings();
      alert('Booking cancelled successfully.');
    }
  } else {
    alert('Booking not found or already cancelled.');
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
  renderBookings();

  // Search and filter
  document.getElementById('bookingSearch').addEventListener('input', renderBookings);
  document.getElementById('statusFilter').addEventListener('change', renderBookings);
  document.getElementById('sortOrder').addEventListener('change', renderBookings);
});
