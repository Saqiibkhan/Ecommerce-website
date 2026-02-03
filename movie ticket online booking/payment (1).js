// payment.js - simulate payment and booking creation
function handlePayment() {
  const form = document.getElementById("paymentForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = document.getElementById("payBtn");
    if (!btn) return;
    btn.disabled = true;
    btn.innerHTML = 'Processing <span class="loader"></span>';
    setTimeout(() => {
      const booking = createBookingRecord(true);
      save("paid", true);
      save("ticketNumber", booking.id);
      location.href = "confirmation.html";
    }, 1600);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.body.dataset.page === "payment") {
    populateSummary();
    handlePayment();
  }
});

