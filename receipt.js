// Get order from localStorage
let order = JSON.parse(localStorage.getItem("trinityOrder")) || [];

// Function to display order
function displayOrder() {
  const receipt = document.getElementById("receipt-items");
  receipt.innerHTML = "";
  let total = 0;

  order.forEach(item => {
    const row = document.createElement("div");
    row.className = "receipt-row";
    const itemTotal = item.price * item.qty;
    total += itemTotal;

    row.innerHTML = `<span>${item.name} x${item.qty}</span> <span>₱${itemTotal}</span>`;
    receipt.appendChild(row);
  });

  const totalEl = document.getElementById("receipt-total");
  totalEl.textContent = "₱" + total;
  totalEl.dataset.total = total;
}

// Reset order
function resetOrder() {
  localStorage.removeItem("trinityOrder");
  order = [];
  displayOrder();
}

// Proceed to payment
function proceedPayment() {
  window.location.href = "payment.html";
}

// Initial display
displayOrder();