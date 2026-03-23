const ticketPrice = 250;
const adminFee = 50;

const quantityInput = document.getElementById("quantity");
const subtotalText = document.getElementById("subtotal");
const totalText = document.getElementById("total");

// Update totals
function updateTotal() {
  let quantity = parseInt(quantityInput.value) || 0;

  let subtotal = quantity * ticketPrice;
  let total = subtotal + adminFee;

  subtotalText.textContent = `₱${subtotal.toFixed(2)}`;
  totalText.textContent = `₱${total.toFixed(2)}`;
}

// Run when quantity changes
quantityInput.addEventListener("input", updateTotal);

// Complete button
function completeRegistration() {
  let name = document.getElementById("name").value;
  alert(`Thank you, ${name}! Your registration is complete.`);
}

// Reset button
function resetForm() {
  document.getElementById("name").value = "";
  quantityInput.value = 1;
  updateTotal();
}

// Initial calculation
updateTotal();