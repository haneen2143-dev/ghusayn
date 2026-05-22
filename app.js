import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

/* =========================
   SUPABASE CONNECTION
========================= */

const supabaseUrl = "https://ygcbkdatpajzrqnobral.supabase.co";

const supabaseKey =
"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlnY2JrZGF0cGFqenJxbm9icmFsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkxMDI3MjgsImV4cCI6MjA5NDY3ODcyOH0.P-oXZXD2cDBVfvUv0m31Yys2aN0SwTHGnpq_JF0xGs8";

const supabase = createClient(
  supabaseUrl,
  supabaseKey
);

console.log("Supabase Connected");


/* =========================
   CART SYSTEM
========================= */

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

updateCartCount();


/* =========================
   ADD TO CART
========================= */

function addToCart(name, price) {

  cart.push({
    name: name,
    price: price
  });

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );

  updateCartCount();

  showNotification(
    name + " تمت إضافته للسلة"
  );

}


/* =========================
   UPDATE CART COUNT
========================= */

function updateCartCount() {

  let count =
  document.getElementById("cart-count");

  if (count) {

    count.innerText = cart.length;

  }

}


/* =========================
   SHOW NOTIFICATION
========================= */

function showNotification(message) {

  let notification =
  document.createElement("div");

  notification.innerText = message;

  notification.style.position = "fixed";

  notification.style.top = "30px";

  notification.style.left = "50%";

  notification.style.transform =
  "translateX(-50%)";

  notification.style.background =
  "#f6f3ee";

  notification.style.color =
  "#4f6457";

  notification.style.padding =
  "18px 30px";

  notification.style.borderRadius =
  "18px";

  notification.style.fontSize =
  "18px";

  notification.style.boxShadow =
  "0 6px 20px rgba(0,0,0,0.08)";

  notification.style.zIndex =
  "9999";

  notification.style.fontFamily =
  "Cairo";

  document.body.appendChild(notification);

  setTimeout(() => {

    notification.remove();

  }, 2000);

}


/* =========================
   DISPLAY CART
========================= */

function displayCart() {

  let cartTable =
  document.getElementById("cart-items");

  if (!cartTable) return;

  cartTable.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {

    total += item.price;

    cartTable.innerHTML += `

    <tr>

      <td>${item.name}</td>

      <td>${item.price} ر.س</td>

      <td>

        <button onclick="removeItem(${index})">

          حذف

        </button>

      </td>

    </tr>

    `;

  });

  let totalElement =
  document.getElementById("total");

  if (totalElement) {

    totalElement.innerText =
    total + " ر.س";

  }

  localStorage.setItem(
    "total",
    total
  );

}


/* =========================
   REMOVE ITEM
========================= */

function removeItem(index) {

  cart.splice(index, 1);

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );

  displayCart();

  updateCartCount();

}


/* =========================
   CHECKOUT
========================= */

function saveCheckout() {

  let name =
  document.getElementById(
    "customer-name"
  ).value;

  let address =
  document.getElementById(
    "customer-address"
  ).value;

  if (name === "" || address === "") {

    showNotification(
      "أكملي جميع البيانات"
    );

    return;

  }

  localStorage.setItem(
    "customerName",
    name
  );

  localStorage.setItem(
    "customerAddress",
    address
  );

  window.location.href =
  "payment.html";

}


/* =========================
   COMPLETE PAYMENT
========================= */

async function completePayment() {

  let orders =
  JSON.parse(
    localStorage.getItem("cart")
  );

  let customer =
  localStorage.getItem(
    "customerName"
  );

  const { data, error } =
  await supabase
  .from("orders")
  .insert([
    {
      customer_name: customer,

      products:
      JSON.stringify(orders),

      status:
      "قيد التجهيز"
    }
  ]);

  if (error) {

    console.log(error);

    showNotification(
      "فشل حفظ الطلب"
    );

    return;

  }

  localStorage.removeItem("cart");

  window.location.href =
  "success.html";

}


/* =========================
   AUTO LOAD CART
========================= */

displayCart();


/* =========================
   GLOBAL FUNCTIONS
========================= */

window.addToCart = addToCart;

window.removeItem = removeItem;

window.saveCheckout = saveCheckout;

window.completePayment = completePayment;