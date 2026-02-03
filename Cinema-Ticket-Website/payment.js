// Payment JavaScript for CinemaVerse

// Load booking summary
function loadPaymentSummary() {
  const bookingSummary = JSON.parse(localStorage.getItem('bookingSummary'));
  if (!bookingSummary) {
    alert('No booking information found. Please start over.');
    window.location.href = 'index.html';
    return;
  }

  document.getElementById('sumTitle').textContent = bookingSummary.movie;
  document.getElementById('sumDate').textContent = new Date(bookingSummary.date).toLocaleDateString();
  document.getElementById('sumTime').textContent = bookingSummary.time;
  document.getElementById('sumSeats').textContent = bookingSummary.seats.join(', ');
  document.getElementById('sumPrice').textContent = `$${bookingSummary.totalPrice.toFixed(2)}`;
}

// Validate payment form
function validatePaymentForm() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const cardNumber = document.getElementById('card').value.replace(/\s/g, '');
  const expiry = document.getElementById('expiry').value;
  const cvv = document.getElementById('cvv').value;

  if (!name) {
    alert('Please enter your full name.');
    return false;
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert('Please enter a valid email address.');
    return false;
  }

  if (!phone || !/^[\+]?[1-9][\d]{0,15}$/.test(phone.replace(/\s/g, ''))) {
    alert('Please enter a valid phone number.');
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

  // Check if expiry date is in the future
  const [month, year] = expiry.split('/');
  const expiryDate = new Date(2000 + parseInt(year), parseInt(month) - 1);
  const now = new Date();
  if (expiryDate < now) {
    alert('Card expiry date must be in the future.');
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
  const form = document.getElementById('paymentForm');

  // Disable form
  payBtn.disabled = true;
  payBtn.textContent = 'Processing Payment...';
  payBtn.classList.add('loading');

  // Disable all form inputs
  const inputs = form.querySelectorAll('input');
  inputs.forEach(input => input.disabled = true);

  // Show processing message
  const processingMsg = document.createElement('div');
  processingMsg.id = 'processingMsg';
  processingMsg.innerHTML = `
    <div style="text-align: center; padding: 20px; color: var(--accent);">
      <div class="loader" style="margin: 0 auto 10px;"></div>
      <p>Processing your payment securely...</p>
      <p style="font-size: 14px; color: var(--muted);">This may take a few seconds</p>
    </div>
  `;
  form.appendChild(processingMsg);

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

    // Show success message
    processingMsg.innerHTML = `
      <div style="text-align: center; padding: 20px; color: var(--accent-2);">
        <div style="font-size: 48px; margin-bottom: 10px;">✓</div>
        <p>Payment successful!</p>
        <p style="font-size: 14px; color: var(--muted);">Redirecting to confirmation...</p>
      </div>
    `;

    // Redirect to confirmation after showing success
    setTimeout(() => {
      window.location.href = `confirmation.html?id=${bookingId}`;
    }, 1500);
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

// Format phone number input
function formatPhoneNumber(input) {
  let value = input.value.replace(/\D/g, '');
  if (value.length >= 10) {
    value = value.substring(0, 10);
    value = value.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
  }
  input.value = value;
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
  loadPaymentSummary();

  // Form inputs
  const cardInput = document.getElementById('card');
  const expiryInput = document.getElementById('expiry');
  const cvvInput = document.getElementById('cvv');
  const phoneInput = document.getElementById('phone');

  if (cardInput) {
    cardInput.addEventListener('input', function() {
      formatCardNumber(this);
    });
  }

  if (expiryInput) {
    expiryInput.addEventListener('input', function() {
      formatExpiry(this);
    });
  }

  if (cvvInput) {
    cvvInput.addEventListener('input', function(e) {
      e.target.value = e.target.value.replace(/\D/g, '').substring(0, 3);
    });
  }

  if (phoneInput) {
    phoneInput.addEventListener('input', function() {
      formatPhoneNumber(this);
    });
  }

  // Form submission
  const paymentForm = document.getElementById('paymentForm');
  if (paymentForm) {
    paymentForm.addEventListener('submit', function(e) {
      e.preventDefault();
      processPayment();
    });
  }
});