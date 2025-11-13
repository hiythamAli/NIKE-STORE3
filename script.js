const sizeButtons = document.querySelectorAll('.size');
const body = document.body;
const jacketImg = document.getElementById('jacketImg');
const glowBg = document.querySelector('.glow-bg');
const dynamicPrice = document.getElementById('dynamicPrice');
const increaseBtn = document.getElementById('increase');
const decreaseBtn = document.getElementById('decrease');
const quantityEl = document.getElementById('quantity');

let quantity = 1;
let currentPrice = 100;

// دخول أولي عند التحميل
window.addEventListener("load", () => {
  gsap.from(".hero-text", { y: 50, opacity: 0, duration: 1.2, ease: "power3.out" });
  gsap.from(".hero-image img", { scale: 0.8, opacity: 0, duration: 1.4, ease: "power2.out", delay: 0.2 });
  gsap.from(".size-options", { x: 100, opacity: 0, duration: 1, ease: "power2.out", delay: 0.6 });
  gsap.from(".add-cart", { y: 40, opacity: 0, duration: 1, ease: "power2.out", delay: 0.8 });
});

// عند اختيار جاكيت
sizeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    sizeButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const newColor = btn.dataset.color;
    const newImg = btn.dataset.img;
    const newPrice = parseFloat(btn.dataset.price);

    currentPrice = newPrice;
    updatePrice();

    gsap.to(jacketImg, {
      rotationY: 90,
      opacity: 0,
      duration: 0.4,
      ease: "power2.in",
      onComplete: () => {
        jacketImg.src = newImg;
        body.style.background = `linear-gradient(120deg, ${newColor}, ${lightenColor(newColor, 40)})`;
        glowBg.style.background = `radial-gradient(circle, ${lightenColor(newColor, 50)}33 0%, transparent 70%)`;
        gsap.fromTo(jacketImg, { rotationY: -90, opacity: 0 }, { rotationY: 0, opacity: 1, duration: 0.6, ease: "power2.out" });
      }
    });
  });
});

// Quantity Control
increaseBtn.addEventListener("click", () => {
  quantity++;
  quantityEl.textContent = quantity;
  updatePrice();
});

decreaseBtn.addEventListener("click", () => {
  if (quantity > 1) {
    quantity--;
    quantityEl.textContent = quantity;
    updatePrice();
  }
});

function updatePrice() {
  const total = currentPrice * quantity;
  dynamicPrice.textContent = `$${total}`;
  gsap.fromTo(dynamicPrice, { scale: 1.2, opacity: 0.7 }, { scale: 1, opacity: 1, duration: 0.3 });
}

// تفتيح اللون
function lightenColor(color, percent) {
  let num = parseInt(color.replace("#",""),16),
      amt = Math.round(2.55 * percent),
      R = (num >> 16) + amt,
      G = (num >> 8 & 0x00FF) + amt,
      B = (num & 0x0000FF) + amt;
  return "#" + (
    0x1000000 +
    (R<255?R<1?0:R:255)*0x10000 +
    (G<255?G<1?0:G:255)*0x100 +
    (B<255?B<1?0:B:255)
  ).toString(16).slice(1);
}
