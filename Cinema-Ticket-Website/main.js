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

// Generate movie cards for home page
function generateMovieCards() {
  const movieGrid = document.getElementById('movieGrid');
  if (!movieGrid) return;

  movieGrid.innerHTML = '';

  Object.keys(movies).forEach(movieId => {
    const movie = movies[movieId];
    const movieCard = document.createElement('div');
    movieCard.className = 'card movie-card';
    movieCard.dataset.movie = movieId;
    movieCard.innerHTML = `
      <div class="movie-poster">
        <img src="${movie.poster}" alt="${movie.title} Poster">
      </div>
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <div class="movie-meta">
          <span class="genre">${movie.genre}</span>
          <span class="duration">${movie.duration}</span>
        </div>
        <p class="description">${movie.description}</p>
      </div>
    `;
    movieGrid.appendChild(movieCard);
  });
}

// Handle movie card clicks
document.addEventListener('DOMContentLoaded', function() {
  // Generate movie cards on home page
  if (document.body.dataset.page === 'home') {
    generateMovieCards();
  }

  // Add event listeners to movie cards (after they are generated)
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
  generateBookingSummary();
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