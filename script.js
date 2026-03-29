// Scroll reveal
const srEls = document.querySelectorAll(".sr");
const srObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add("visible"), i * 100);
        srObs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.1 },
);
srEls.forEach((el) => srObs.observe(el));

// Cart
let cartCount = 0;
const badge = document.getElementById("cartBadge");
function addItem(btn) {
  cartCount++;
  badge.textContent = cartCount;
  badge.classList.add("show");
  btn.classList.add("added");
  const prev = btn.innerHTML;
  btn.innerHTML = "✓";
  setTimeout(() => {
    btn.innerHTML = prev;
    btn.classList.remove("added");
  }, 1500);
}

// Filter pills
function setFilter(btn) {
  document
    .querySelectorAll(".filter-pill")
    .forEach((p) => p.classList.remove("active"));
  btn.classList.add("active");
}

// Wishlist toggle
document.querySelectorAll(".p-wishlist").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isSaved = btn.textContent === "♥";
    btn.textContent = isSaved ? "♡" : "♥";
    btn.style.color = isSaved ? "" : "#ef4444";
  });
});

// Newsletter
function handleSubscribe(btn) {
  const input = btn.previousElementSibling;
  if (!input.value) {
    input.focus();
    return;
  }
  btn.textContent = "✓ Subscribed!";
  btn.style.background = "#3a6347";
  input.value = "";
  setTimeout(() => {
    btn.textContent = "Subscribe";
    btn.style.background = "";
  }, 3000);
}
