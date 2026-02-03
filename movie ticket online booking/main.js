// Main JavaScript for CinemaVerse

// Movie data
const movies = {
  aurora: {
    title: "Aurora City",
    genre: "Sci-Fi",
    duration: "2h 15m",
    description: "A hacker and a pilot uncover a signal that can bend reality itself.",
    poster: "poster-aurora.svg",
    banner: "banner-aurora.svg",
    cast: ["Alex Rivera", "Jordan Lee", "Sam Chen"],
    crew: ["Director: Maya Torres", "Writer: Alex Rivera"]
  },
  echoes: {
    title: "Echoes of the Past",
    genre: "Drama",
    duration: "1h 45m",
    description: "A family reunion brings back memories long forgotten.",
    poster: "poster-echoes.svg",
    banner: "banner-echoes.svg",
    cast: ["Emma Watson", "Tom Hanks", "Olivia Colman"],
    crew: ["Director: Steven Spielberg", "Writer: Emma Watson"]
  },
  rift: {
    title: "Rift",
    genre: "Thriller",
    duration: "2h 30m",
    description: "A detective investigates a series of mysterious disappearances.",
    poster: "poster-rift.svg",
    banner: "banner-rift.svg",
    cast: ["Denzel Washington", "Viola Davis", "Liam Neeson"],
    crew: ["Director: Christopher Nolan", "Writer: Denzel Washington"]
  },
  tidal: {
    title: "Tidal Wave",
    genre: "Action",
    duration: "1h 50m",
    description: "A surfer battles massive waves in an extreme competition.",
    poster: "poster-tidal.svg",
    banner: "banner-tidal.svg",
    cast: ["Chris Hemsworth", "Scarlett Johansson", "Jason Momoa"],
    crew: ["Director: James Cameron", "Writer: Chris Hemsworth"]
  }
};

// Handle movie card clicks
document.addEventListener('DOMContentLoaded', function() {
  const movieCards = document.querySelectorAll('.movie-card');
  movieCards.forEach(card => {
    card.addEventListener('click', function() {
      const movieId = this.dataset.movie;
      localStorage.setItem('selectedMovie', movieId);
      window.location.href = 'movie-details.html';
    });
  });

  // Theme toggle
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function() {
      document.body.classList.toggle('dark');
      const isDark = document.body.classList.contains('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      themeToggle.textContent = isDark ? 'Light' : 'Theme';
    });
  }

  // Load theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    if (themeToggle) themeToggle.textContent = 'Light';
  } else {
    if (themeToggle) themeToggle.textContent = 'Theme';
  }

  // Search functionality
  const searchInput = document.getElementById('searchInput');
  const categorySelect = document.getElementById('categorySelect');
  if (searchInput && categorySelect) {
    function filterMovies() {
      const searchTerm = searchInput.value.toLowerCase();
      const selectedCategory = categorySelect.value;
      const cards = document.querySelectorAll('.movie-card');

      cards.forEach(card => {
        const movieId = card.dataset.movie;
        const movie = movies[movieId];
        const matchesSearch = movie.title.toLowerCase().includes(searchTerm);
        const matchesCategory = selectedCategory === 'All' || movie.genre === selectedCategory;
        card.style.display = matchesSearch && matchesCategory ? 'block' : 'none';
      });
    }

    searchInput.addEventListener('input', filterMovies);
    categorySelect.addEventListener('change', filterMovies);
  }
});

// Load movie details if on details page
if (document.body.dataset.page === 'details') {
  const selectedMovie = localStorage.getItem('selectedMovie');
  if (selectedMovie && movies[selectedMovie]) {
    const movie = movies[selectedMovie];
    document.getElementById('detailTitle').textContent = movie.title;
    document.getElementById('detailGenre').textContent = `${movie.genre} • ${movie.duration}`;
    document.getElementById('detailDesc').textContent = movie.description;
    document.getElementById('detailPoster').src = movie.poster;
    document.getElementById('detailBanner').style.backgroundImage = `url('${movie.banner}')`;

    const castList = document.getElementById('detailCast');
    castList.innerHTML = movie.cast.map(actor => `<span class="tag">${actor}</span>`).join('');

    const crewList = document.getElementById('detailCrew');
    crewList.innerHTML = movie.crew.map(member => `<span class="tag">${member}</span>`).join('');
  }

  // Handle direct seats button
  const directSeatsBtn = document.getElementById('directSeats');
  if (directSeatsBtn) {
    directSeatsBtn.addEventListener('click', function() {
      window.location.href = 'seats.html';
    });
  }
}

// Cancel booking functionality
const cancelBookingBtn = document.getElementById('cancelBooking');
if (cancelBookingBtn) {
  cancelBookingBtn.addEventListener('click', function() {
    if (confirm('Are you sure you want to cancel your current booking process? All selections will be lost.')) {
      localStorage.removeItem('selectedMovie');
      localStorage.removeItem('selectedSeats');
      localStorage.removeItem('selectedDate');
      localStorage.removeItem('selectedTime');
      window.location.href = 'index.html';
    }
  });
}

// Load showtimes if on showtime page
if (document.body.dataset.page === 'showtime') {
  const selectedMovie = localStorage.getItem('selectedMovie');
  let selectedDate = null;
  let selectedTime = null;

  // Generate dates (next 7 days)
  const dateStrip = document.getElementById('dateStrip');
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const dateDiv = document.createElement('div');
    dateDiv.className = 'date-pill';
    dateDiv.dataset.date = date.toISOString().split('T')[0];
    dateDiv.innerHTML = `
      <div class="date-day">${date.toLocaleDateString('en', { weekday: 'short' })}</div>
      <div class="date-num">${date.getDate()}</div>
    `;
    dateDiv.addEventListener('click', () => selectDate(dateDiv));
    dateStrip.appendChild(dateDiv);
  }

  // Select first date by default
  const firstDate = dateStrip.querySelector('.date-pill');
  selectDate(firstDate);

  function selectDate(dateElement) {
    document.querySelectorAll('.date-pill').forEach(item => item.classList.remove('active'));
    dateElement.classList.add('active');
    selectedDate = dateElement.dataset.date;
    generateShowtimes();
  }

  function generateShowtimes() {
    const slotWrap = document.getElementById('slotWrap');
    slotWrap.innerHTML = '';

    const showtimes = ['10:00 AM', '1:00 PM', '4:00 PM', '7:00 PM', '10:00 PM'];

    showtimes.forEach(time => {
      const slot = document.createElement('div');
      slot.className = 'slot';
      slot.textContent = time;
      slot.addEventListener('click', () => selectTime(slot, time));
      slotWrap.appendChild(slot);
    });
  }

  function selectTime(slotElement, time) {
    document.querySelectorAll('.slot').forEach(slot => slot.classList.remove('active'));
    slotElement.classList.add('active');
    selectedTime = time;
  }

  // Continue to seats
  const goSeatsBtn = document.getElementById('goSeats');
  goSeatsBtn.addEventListener('click', () => {
    if (selectedDate && selectedTime) {
      localStorage.setItem('selectedDate', selectedDate);
      localStorage.setItem('selectedTime', selectedTime);
      window.location.href = 'seats.html';
    } else {
      alert('Please select a date and time.');
    }
  });
}

// Load summary if on summary page
if (document.body.dataset.page === 'summary') {
  const selectedMovie = localStorage.getItem('selectedMovie');
  const selectedSeats = JSON.parse(localStorage.getItem('selectedSeats') || '[]');
  const selectedDate = localStorage.getItem('selectedDate');
  const selectedTime = localStorage.getItem('selectedTime');

  if (selectedMovie && movies[selectedMovie]) {
    const movie = movies[selectedMovie];
    document.getElementById('sumTitle').textContent = movie.title;
    document.getElementById('sumPoster').src = movie.poster;
    document.getElementById('sumBanner').style.backgroundImage = `url('${movie.banner}')`;
  }

  if (selectedDate) {
    const date = new Date(selectedDate);
    document.getElementById('sumDate').textContent = date.toLocaleDateString();
  }

  if (selectedTime) {
    document.getElementById('sumTime').textContent = selectedTime;
  }

  document.getElementById('sumSeats').textContent = selectedSeats.join(', ');

  // Breakdown
  const breakdown = document.getElementById('breakdown');
  const premiumRows = ['I', 'J'];
  let total = 0;
  const counts = { standard: 0, premium: 0 };

  selectedSeats.forEach(seat => {
    const row = seat.charAt(0);
    const isPremium = premiumRows.includes(row);
    counts[isPremium ? 'premium' : 'standard']++;
    total += isPremium ? 15 : 10;
  });

  breakdown.innerHTML = '';
  if (counts.standard > 0) {
    breakdown.innerHTML += `<div class="summary-row"><span>Standard (${counts.standard})</span><strong>$${(counts.standard * 10).toFixed(2)}</strong></div>`;
  }
  if (counts.premium > 0) {
    breakdown.innerHTML += `<div class="summary-row"><span>Premium (${counts.premium})</span><strong>$${(counts.premium * 15).toFixed(2)}</strong></div>`;
  }

  document.getElementById('sumPrice').textContent = `$${total.toFixed(2)}`;

  // Proceed to payment
  const toPaymentBtn = document.getElementById('toPayment');
  toPaymentBtn.addEventListener('click', () => {
    window.location.href = 'payment.html';
  });
}

// Load payment if on payment page
if (document.body.dataset.page === 'payment') {
  const selectedMovie = localStorage.getItem('selectedMovie');
  const selectedSeats = JSON.parse(localStorage.getItem('selectedSeats') || '[]');
  const selectedDate = localStorage.getItem('selectedDate');
  const selectedTime = localStorage.getItem('selectedTime');

  if (selectedMovie && movies[selectedMovie]) {
    const movie = movies[selectedMovie];
    document.getElementById('sumTitle').textContent = movie.title;
  }

  if (selectedDate) {
    const date = new Date(selectedDate);
    document.getElementById('sumDate').textContent = date.toLocaleDateString();
  }

  if (selectedTime) {
    document.getElementById('sumTime').textContent = selectedTime;
  }

  document.getElementById('sumSeats').textContent = selectedSeats.join(', ');

  // Calculate total
  const premiumRows = ['I', 'J'];
  const total = selectedSeats.reduce((sum, seat) => {
    const row = seat.charAt(0);
    return sum + (premiumRows.includes(row) ? 15 : 10);
  }, 0);

  document.getElementById('totalAmount').textContent = `$${total.toFixed(2)}`;

  // Handle payment form
  const paymentForm = document.getElementById('paymentForm');
  paymentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simulate payment processing
    const submitBtn = document.getElementById('payBtn');
    submitBtn.textContent = 'Processing...';
    submitBtn.disabled = true;

    setTimeout(() => {
      // Save booking
      const newBooking = {
        id: 'BK' + Date.now(),
        movie: selectedMovie,
        date: selectedDate,
        time: selectedTime,
        seats: selectedSeats,
        status: 'active',
        total: total,
        bookedAt: new Date().toISOString()
      };

      const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
      bookings.push(newBooking);
      localStorage.setItem('bookings', JSON.stringify(bookings));

      // Clear selections
      localStorage.removeItem('selectedMovie');
      localStorage.removeItem('selectedSeats');
      localStorage.removeItem('selectedDate');
      localStorage.removeItem('selectedTime');

      // Redirect to confirmation
      window.location.href = 'confirmation.html';
    }, 2000);
  });
}

// Load confirmation if on confirmation page
if (document.body.dataset.page === 'confirmation') {
  // Get the latest booking
  const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
  const latestBooking = bookings[bookings.length - 1];

  if (latestBooking) {
    const movie = movies[latestBooking.movie];
    document.getElementById('cTitle').textContent = movie.title;
    document.getElementById('cDate').textContent = new Date(latestBooking.date).toLocaleDateString();
    document.getElementById('cTime').textContent = latestBooking.time;
    document.getElementById('cSeats').textContent = latestBooking.seats.join(', ');
    document.getElementById('cTotal').textContent = `$${latestBooking.total.toFixed(2)}`;
    document.getElementById('cPoster').src = movie.poster;
    document.getElementById('bookingId').textContent = latestBooking.id;
  }
}
