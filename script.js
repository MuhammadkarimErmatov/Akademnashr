const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const searchForm = document.querySelector(".hero-search");
const searchInput = document.querySelector("#searchInput");
const filterButtons = document.querySelectorAll(".filter");
const clearFilters = document.querySelector("#clearFilters");
const cards = document.querySelectorAll(".book-card");
const resultCount = document.querySelector("#resultCount");
const addButtons = document.querySelectorAll(".add-cart");
const cartTrigger = document.querySelector(".cart-trigger");
const cartDrawer = document.querySelector("#cartDrawer");
const closeCart = document.querySelector("#closeCart");
const overlay = document.querySelector("#overlay");
const cartItems = document.querySelector("#cartItems");
const cartCount = document.querySelector("#cartCount");
const cartTotal = document.querySelector("#cartTotal");

let activeFilter = "all";
let cart = [];

const formatPrice = (value) => `${value.toLocaleString("uz-UZ")} UZS`;

const normalize = (value) => value.toLowerCase().trim();

function updateCatalog() {
  const query = normalize(searchInput.value);
  let visible = 0;

  cards.forEach((card) => {
    const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
    const haystack = normalize(`${card.dataset.title} ${card.dataset.author} ${card.dataset.category}`);
    const matchesSearch = haystack.includes(query);
    const shouldShow = matchesCategory && matchesSearch;

    card.classList.toggle("hidden", !shouldShow);
    if (shouldShow) visible += 1;
  });

  resultCount.textContent = `${visible} ta kitob`;
}

function openDrawer() {
  cartDrawer.classList.add("open");
  overlay.classList.add("open");
  document.body.classList.add("drawer-open");
}

function closeDrawer() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("open");
  document.body.classList.remove("drawer-open");
}

function renderCart() {
  cartCount.textContent = cart.length;

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Hozircha savat bo\'sh.</p>';
    cartTotal.textContent = "0 UZS";
    return;
  }

  cartItems.innerHTML = cart.map((item) => `
    <div class="cart-item">
      <div>
        <strong>${item.title}</strong>
        <span>${item.author}</span>
      </div>
      <strong>${formatPrice(item.price)}</strong>
    </div>
  `).join("");

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = formatPrice(total);
}

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  updateCatalog();
  document.querySelector("#catalog").scrollIntoView({ behavior: "smooth" });
});

searchInput.addEventListener("input", updateCatalog);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    updateCatalog();
  });
});

clearFilters.addEventListener("click", () => {
  activeFilter = "all";
  searchInput.value = "";
  filterButtons.forEach((item) => item.classList.toggle("active", item.dataset.filter === "all"));
  updateCatalog();
});

addButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".book-card");
    cart.push({
      title: card.dataset.title,
      author: card.dataset.author,
      price: Number(card.dataset.price),
    });

    button.classList.add("added");
    button.textContent = "Qo'shildi";
    renderCart();
    openDrawer();

    setTimeout(() => {
      button.classList.remove("added");
      button.textContent = "Qo'shish";
    }, 1200);
  });
});

cartTrigger.addEventListener("click", openDrawer);
closeCart.addEventListener("click", closeDrawer);
overlay.addEventListener("click", closeDrawer);

renderCart();
updateCatalog();