# CinemaVerse - Movie Ticket Booking Website

A complete, responsive movie ticket booking website built with HTML5, CSS3, and JavaScript. Features a full booking flow from movie selection to payment confirmation, with local storage for data persistence.

## Features

- **Movie Catalog**: Browse through a collection of movies with posters, descriptions, and details
- **Search & Filter**: Search movies by title and filter by genre
- **Movie Details**: View comprehensive movie information including cast and crew
- **Showtime Selection**: Choose from available dates and showtimes
- **Interactive Seat Selection**: Visual seat map with premium pricing for back rows
- **Booking Summary**: Review booking details with price breakdown
- **Payment Simulation**: Secure payment form with validation
- **Booking Confirmation**: QR code generation and booking details
- **Booking Management**: View, cancel, and manage all bookings
- **Theme Toggle**: Light and dark theme support
- **Responsive Design**: Mobile-friendly layout that works on all devices
- **Offline Functionality**: All data stored locally, works without internet

## Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with CSS Grid, Flexbox, and custom properties
- **JavaScript ES6+**: Interactive functionality and DOM manipulation
- **Local Storage**: Client-side data persistence
- **SVG Graphics**: Custom movie posters, banners, and icons

## Project Structure

```
Cinema-Ticket-Website/
├── index.html              # Home page with movie grid
├── movie-details.html      # Movie information page
├── showtime.html          # Date and time selection
├── seats.html             # Interactive seat selection
├── summary.html           # Booking summary and review
├── payment.html           # Payment form
├── confirmation.html      # Booking confirmation
├── my-bookings.html       # Booking history management
├── style.css              # Main stylesheet
├── main.js                # Core JavaScript functionality
├── seats.js               # Seat selection logic
├── booking.js             # Booking management
├── payment.js             # Payment processing
├── logo.svg               # Website logo
├── qr.svg                 # QR code icon
└── [movie-assets]         # Movie posters and banners
    ├── poster-*.svg
    └── banner-*.svg
```

## Getting Started

1. **Clone or Download**: Get the project files
2. **Open in Browser**: Open `index.html` in any modern web browser
3. **No Server Required**: The website works entirely offline using local storage

## Usage

1. **Browse Movies**: View the movie catalog on the home page
2. **Search & Filter**: Use the search bar and genre filter to find movies
3. **Select Movie**: Click on any movie card to view details
4. **Choose Showtime**: Pick a date and time for your movie
5. **Select Seats**: Choose your seats from the interactive seat map
6. **Review Booking**: Check your booking summary and pricing
7. **Make Payment**: Enter payment details (simulated)
8. **Get Confirmation**: Receive booking confirmation with QR code
9. **Manage Bookings**: View and manage all your bookings

## Pricing

- **Standard Seats**: $10.00 each
- **Premium Seats** (Rows I-J): $15.00 each

## Browser Support

- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+

## Features in Detail

### Movie Data
The website includes 4 sample movies with complete information:
- Aurora City (Sci-Fi)
- Echoes of the Past (Drama)
- Rift (Thriller)
- Tidal Wave (Action)

### Seat Layout
- 10 rows (A-J) × 12 seats per row
- Rows I and J are premium seats
- Some seats are pre-booked for realism

### Booking Flow
1. Movie Selection → 2. Showtime Selection → 3. Seat Selection → 4. Summary → 5. Payment → 6. Confirmation

### Data Persistence
All bookings are stored locally using browser localStorage, allowing users to:
- Keep booking history
- Resume incomplete bookings
- Access bookings across sessions

## Development

The project is built with vanilla JavaScript and requires no build tools or dependencies. All code is contained in the HTML, CSS, and JS files.

## License

This project is open source and available under the MIT License.

## Author

Created as a demonstration of modern web development techniques for movie ticket booking systems.