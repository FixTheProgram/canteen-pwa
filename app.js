const items = [["Idli (2 pcs)",20],["Masala dosa",45],["Veg meals",70],["Lemon rice",40],["Samosa",15],["Tea",12],["Coffee",15]];
const $ = id => document.getElementById(id);
const cart = {};

function load() {
  try { return JSON.parse(localStorage.getItem("orders")) || []; }
  catch { return []; }
}

function row(list, text, label, action) {
  const li = document.createElement("li");
  li.append(Object.assign(document.createElement("span"), { textContent: text }));
  if (label) li.append(Object.assign(document.createElement("button"), { textContent: label, onclick: action }));
  $(list).append(li);
}

function change(i, step) {
  cart[i] = (cart[i] || 0) + step;
  if (!cart[i]) delete cart[i];
  renderCart();
}

function renderCart() {
  $("cart").innerHTML = "";
  let total = 0;
  for (const [i, qty] of Object.entries(cart)) {
    const [name, price] = items[i];
    total += price * qty;
    row("cart", `${name} × ${qty}`, "Remove one", () => change(i, -1));
  }
  if (!total) row("cart", "Nothing yet. Add something from the menu.");
  $("total").textContent = total;
}

function renderHistory() {
  $("history").innerHTML = "";
  const orders = load();
  if (!orders.length) row("history", "No orders yet.");
  orders.forEach(o => row("history", `Token ${o.token}, ${o.name}: ${o.summary} (₹${o.total})`));
}

$("place").onclick = () => {
  const name = $("name").value.trim();
  if (!name || !Object.keys(cart).length) {
    $("msg").textContent = "Add at least one item and enter your name.";
    return;
  }
  const orders = load();
  const order = {
    token: (orders[0]?.token || 100) + 1,
    name,
    summary: Object.entries(cart).map(([i, q]) => `${items[i][0]} × ${q}`).join(", "),
    total: Number($("total").textContent)
  };
  try { localStorage.setItem("orders", JSON.stringify([order, ...orders].slice(0, 20))); }
  catch { $("msg").textContent = "Could not save the order on this device."; return; }
  Object.keys(cart).forEach(k => delete cart[k]);
  $("msg").textContent = `Order saved. Your token is ${order.token}.`;
  renderCart();
  renderHistory();
};

const status = () => $("net").textContent = navigator.onLine ? "Online" : "Offline: you can still order";
addEventListener("online", status);
addEventListener("offline", status);

items.forEach(([name, price], i) => row("menu", `${name}, ₹${price}`, "Add", () => change(i, 1)));
renderCart();
renderHistory();
status();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
