// ===== Quantity buttons =====
function increaseQty(btn) {
  const input = btn.previousElementSibling;
  input.value = parseInt(input.value) + 1;
}

function decreaseQty(btn) {
  const input = btn.nextElementSibling;
  if (parseInt(input.value) > 0) {
    input.value = parseInt(input.value) - 1;
  }
}

// ===== Save order to localStorage =====
function saveOrder() {
  let orderItems = [];

  document.querySelectorAll(".item").forEach(item => {
    const name = item.querySelector("h3").textContent;
    const price = parseInt(item.querySelector(".price").textContent.replace("₱", ""));
    const qty = parseInt(item.querySelector(".qty-input").value);

    if (qty > 0) {
      orderItems.push({ name, price, qty });
    }
  });

  if(orderItems.length === 0){
    alert("You haven't selected any items!");
    return false;
  }

  localStorage.setItem("trinityOrder", JSON.stringify(orderItems));
  // Proceed to receipt page
  window.location.href = "complete.html";
}


function resetOrder() {
  localStorage.removeItem("trinityOrder");
  window.location.reload();
}