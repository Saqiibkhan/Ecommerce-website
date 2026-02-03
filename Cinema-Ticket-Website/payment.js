// Payment JavaScript for CinemaVerse

// Load booking summary
function loadPaymentSummary() {
  const bookingSummary = JSON.parse(localStorage.getItem('bookingSummary'));
  if (!bookingSummary) {
    alert('No booking information found. Please start over.');
    window.location.href = 'index.html';
    return;
  }

  document.getElementById('payMovie').textContent = bookingSummary.movie;
  document.getElementById('payDate').textContent = new Date(bookingSummary.date).toLocaleDateString();
  document.getElementById('payTime').textContent = bookingSummary.time;
  document.getElementById('paySeats').textContent = bookingSummary.seats.join(', ');
  document.getElementById('payTotal').textContent = `$${bookingSummary.totalPrice.toFixed(2)}`;
}

// Validate payment form
function validatePaymentForm() {
  const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
  const expiry = document.getElementById('expiry').value;
  const cvv = document.getElementById('cvv').value;
  const name = document.getElementById('name').value.trim();

  if (!name) {
    alert('Please enter your name.');
    return false;
  }

  if (cardNumber.length !== 16 || !/^\d+$/.test(cardNumber)) {
    alert('Please enter a valid 16-digit card number.');
    return false;
  }

  if (!/^\d{2}\/\d{2}$/.test(expiry)) {
    alert('Please enter expiry date in MM/YY format.');
    return false;
  }

  if (cvv.length !== 3 || !/^\d+$/.test(cvv)) {
    alert('Please enter a valid 3-digit CVV.');
    return false;
  }

  return true;
}

// Process payment
function processPayment() {
  if (!validatePaymentForm()) return;

  const payBtn = document.getElementById('payBtn');
  payBtn.disabled = true;
  payBtn.textContent = 'Processing Payment...';

  // Simulate payment processing
  setTimeout(() => {
    // Get booking summary
    const bookingSummary = JSON.parse(localStorage.getItem('bookingSummary'));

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
  }, 3000);
}

// Format card number input
function formatCardNumber(input) {
  let value = input.value.replace(/\s/g, '');
  value = value.replace(/\D/g, '');
  value = value.substring(0, 16);
  const formatted = value.replace(/(\d{4})(?=\d)/g, '$1 ');
  input.value = formatted;
}

// Format expiry date
function formatExpiry(input) {
  let value = input.value.replace(/\D/g, '');
  if (value.length >= 2) {
    value = value.substring(0, 4);
    value = value.replace(/(\d{2})(\d{2})/, '$1/$2');
  }
  input.value = value;
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
  loadPaymentSummary();

  // Form inputs
  document.getElementById('cardNumber').addEventListener('input', function() {
    formatCardNumber(this);
  });

  document.getElementById('expiry').addEventListener('input', function() {
    formatExpiry(this);
  });

  document.getElementById('cvv').addEventListener('input', function(e) {
    e.target.value = e.target.value.replace(/\D/g, '').substring(0, 3);
  });

  // Payment button
  document.getElementById('payBtn').addEventListener('click', processPayment);
});