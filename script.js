let cart = {};
let total = 0;
let paymentMethod = "Cash";

function updateQty(item, price, change) {
  if (!cart[item]) {
    cart[item] = { price, qty: 0 };
  }

  cart[item].qty += change;

  if (cart[item].qty <= 0) {
    delete cart[item];
    document.getElementById(`qty-${item}`).innerText = 0;
  } else {
    document.getElementById(`qty-${item}`).innerText = cart[item].qty;
  }

  updateCart();
}

function updateCart() {
  const list = document.getElementById("cartItems");
  const totalEl = document.getElementById("total");
  list.innerHTML = "";
  total = 0;

  for (let item in cart) {
    const li = document.createElement("li");
    const itemTotal = cart[item].price * cart[item].qty;
    li.textContent = `${item} x ${cart[item].qty} = ₹${itemTotal}`;
    list.appendChild(li);
    total += itemTotal;
  }

  totalEl.textContent = total;
}

function setPayment(method) {
  paymentMethod = method;
  document.getElementById("cashBtn").classList.remove("active");
  document.getElementById("upiBtn").classList.remove("active");

  method === "Cash"
    ? document.getElementById("cashBtn").classList.add("active")
    : document.getElementById("upiBtn").classList.add("active");
}

function placeOrder() {
  if (Object.keys(cart).length === 0) {
    alert("Please add items first!");
    return;
  }

  const type = document.querySelector('input[name="type"]:checked').value;
  const table = document.getElementById("table").value || "N/A";

  const order = {
    id: Date.now(),
    items: cart,
    total,
    type,
    table,
    payment: paymentMethod,
    status: "Pending"
  };

  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));

  alert("Order placed successfully!");

  cart = {};
  document.querySelectorAll(".qty-box span").forEach(s => s.innerText = 0);
  updateCart();
}
