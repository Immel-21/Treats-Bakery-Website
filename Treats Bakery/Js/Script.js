//  Toggle mobile nav 
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('nav ul');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('show');
  });
}

//  Cart system Product page
const addCartButtons = document.querySelectorAll('.add-to-cart');
const cartContainer = document.getElementById('cart-items');
const clearCartBtn = document.getElementById('clear-cart');

function updateCartDisplay() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  if (cart.length === 0) {
    cartContainer.innerHTML = '<p>Your cart is empty.</p>';
  } else {
    let output = '<ul>';
    cart.forEach(item => {
      output += `<li>${item.name} - R${item.price}</li>`;
    });
    output += '</ul>';
    cartContainer.innerHTML = output;
  }
}

document.addEventListener('DOMContentLoaded', () => {

  // === NOTIFICATION VALIDATION ===
  function showNotification(message) {
    const notification = document.getElementById('notification');
    if (!notification) return;

    notification.textContent = message;
    notification.classList.add('show');
    setTimeout(() => notification.classList.remove('show'), 3000);
  }

  // === ADD TO CART ===
addCartButtons.forEach(button => {
  button.addEventListener('click', function () {

    // Find the product container
    const productItem = this.closest('.product-item');

    // Get product name & price from HTML
    const productName = productItem.querySelector('h3').textContent.trim();
    const priceText = productItem.querySelector('p').textContent.trim();
    const productPrice = priceText.replace(/[^\d.]/g, ""); // Extract numbers only

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({ name: productName, price: productPrice });
    localStorage.setItem('cart', JSON.stringify(cart));

    updateCartDisplay();
    showNotification(`✓ "${productName}" added to cart (R${productPrice})`);
  });
});


  // === CLEAR CART ===
  if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => {
      localStorage.removeItem('cart');
      updateCartDisplay();
    });
  }

  // === LOAD CART ON PAGE LOAD ===
  updateCartDisplay();

  // === CHECKOUT BUTTON (WhatsApp INTEGRATION) ===
  const checkoutBtn = document.getElementById('checkout-button');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
      }

      let message = "Hello! I’d like to order:\n";
      let total = 0;

      cart.forEach(item => {
        message += `• ${item.name} - R${item.price}\n`;
        total += parseFloat(item.price);
      });

      message += `\nTotal: R${total.toFixed(2)}\n`;
      message += "My name: [Your Name]\nMy address: [Your Address]";

      const phoneNumber = "+27670122300"; 
      const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      window.open(whatsappURL, '_blank');
    });
  }

  // === QUOTE CALCULATOR ===
  const calculateBtn = document.getElementById('calculateBtn');
  const totalDisplay = document.getElementById('totalDisplay');
  const checkboxes = document.querySelectorAll('.service-item');

  if (calculateBtn && totalDisplay && checkboxes.length > 0) {
    calculateBtn.addEventListener('click', function () {
      let total = 0;
      checkboxes.forEach(cb => {
        if (cb.checked) total += parseFloat(cb.value);
      });
      totalDisplay.textContent = `Total: R${total.toFixed(2)}`;
    });
  }

}); // END DOMContentLoaded


// === HAMBURGER MENU ===
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}

// Close nav when clicking outside
window.addEventListener("click", function(event) {
  const nav = document.getElementById("navLinks");
  const hamburger = document.querySelector(".hamburger");

  if (nav && hamburger && nav.classList.contains("active") && 
      !nav.contains(event.target) && 
      !hamburger.contains(event.target)) {
    nav.classList.remove("active");
  }
});

// === TEAM MODAL POPUP ===
function openModal(element) {
  document.getElementById("modalName").innerText = element.getAttribute("data-name");
  document.getElementById("modalRole").innerText = element.getAttribute("data-role");
  document.getElementById("modalBio").innerText = element.getAttribute("data-bio");
  document.getElementById("teamModal").style.display = "block";
}

// Function to close modal
function closeModal() {
  document.getElementById("teamModal").style.display = "none";
}

// Close modal if user clicks outside the modal box
window.onclick = function(event) {
  let modal = document.getElementById("teamModal");
  if (event.target === modal) {
    modal.style.display = "none";
  }
};

// Add event listener for the X button
document.addEventListener("DOMContentLoaded", function() {
  const closeBtn = document.querySelector(".close");
  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }
});


// === DIGITAL CLOCK FUNCTION ===
function updateClock() {
  const now = new Date();

  // Format time
  let hours = now.getHours().toString().padStart(2, '0');
  let minutes = now.getMinutes().toString().padStart(2, '0');
  let seconds = now.getSeconds().toString().padStart(2, '0');

  // Add blinking colon effect
  const timeDisplay = `${hours}<span class="blink">:</span>${minutes}<span class="blink">:</span>${seconds}`;

  // Format date
  const options = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' };
  const dateDisplay = now.toLocaleDateString('en-GB', options);

  // Update HTML
  document.querySelector('.time').innerHTML = timeDisplay;
  document.querySelector('.date').textContent = dateDisplay;
}

// Update every second
setInterval(updateClock, 1000);
updateClock(); // Initial call


// === GALLERY ===
const gallery = document.getElementById("gallery");
const images = [
  "assets/images/treat1.jpeg", "assets/images/treat2.jpeg",
  "assets/images/treat3.jpeg", "assets/images/treat4.jpeg",
  "assets/images/treat5.jpeg", "assets/images/treat6.jpeg",
  "assets/images/treat7.jpeg", "assets/images/treat8.jpeg",
  "assets/images/treat9.jpeg", "assets/images/treat10.jpeg",
  "assets/images/treat11.jpeg", "assets/images/treat12.jpeg"
];
const header = document.querySelector("header");
const footer = document.querySelector("footer");

if (gallery) {
  images.forEach((src, index) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = `Image ${index + 1}`;
    img.addEventListener("click", () => openLightbox(index));
    gallery.appendChild(img);
  });
}

// LIGHTBOX 
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const caption = document.getElementById("caption");
const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  lightbox.style.display = "flex";
  updateLightbox();
  header.style.opacity = "0.3";
  footer.style.opacity = "0.3";
}
function closeLightbox() {
  lightbox.style.display = "none";
  header.style.opacity = "1";
  footer.style.opacity = "1";
}
function updateLightbox() {
  lightboxImg.src = images[currentIndex];
  caption.textContent = `Image ${currentIndex + 1} of ${images.length}`;
}
function showNext() {
  currentIndex = (currentIndex + 1) % images.length;
  updateLightbox();
}
function showPrev() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateLightbox();
}
if (closeBtn) closeBtn.onclick = closeLightbox;
if (nextBtn) nextBtn.onclick = showNext;
if (prevBtn) prevBtn.onclick = showPrev;
if (lightbox) {
  lightbox.addEventListener("click", e => {
    if (e.target === lightbox) closeLightbox();
  });
}
document.addEventListener("keydown", e => {
  if (lightbox && lightbox.style.display === "flex") {
    if (e.key === "ArrowRight") showNext();
    if (e.key === "ArrowLeft") showPrev();
    if (e.key === "Escape") closeLightbox();
  }
});


// CONTACT FORM VALIDATION 

// Function to validate the form on submission
function validateForm(event) {
  // Prevent form from reloading the page
  if (event) event.preventDefault();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");
  const errorMsg = document.getElementById("errorMsg");

  // Clear previous error
  errorMsg.style.display = "none";
  errorMsg.textContent = "";

  // Trim values
  const nameVal = name.value.trim();
  const emailVal = email.value.trim();
  const subjectVal = subject.value.trim();
  const messageVal = message.value.trim();

  // --- Check for empty fields ---
  if (!nameVal || !emailVal || !subjectVal || !messageVal) {
    showError("⚠️ Please fill in all fields before sending your message.");
    return false;
  }

  // --- Validate name (letters & spaces only, min 3 chars) ---
  const namePattern = /^[A-Za-z\s]{3,}$/;
  if (!namePattern.test(nameVal)) {
    showError("⚠️ Name must contain only letters and spaces (min 3 characters).");
    name.focus();
    return false;
  }

  // --- Validate email format ---
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailVal)) {
    showError("⚠️ Please enter a valid email address.");
    email.focus();
    return false;
  }

  // --- Validate subject (min 5 chars) ---
  if (subjectVal.length < 5) {
    showError("⚠️ Subject must be at least 5 characters long.");
    subject.focus();
    return false;
  }

  // --- Validate message (min 15 chars) ---
  if (messageVal.length < 15) {
    showError("⚠️ Message must be at least 15 characters long.");
    message.focus();
    return false;
  }

  // --- Success ---
  alert(`✅ Thank you, ${nameVal}! Your message has been sent successfully.`);

  // Reset form after success
  document.getElementById("contactForm").reset();
  return true;

  // Helper to display error messages
  function showError(msg) {
    errorMsg.textContent = msg;
    errorMsg.style.display = "block";
  }
}


// === REAL-TIME VALIDATION ===
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");

  // Attach submit event to button properly
  form.addEventListener("submit", validateForm);

  const fields = [
    { id: "name", pattern: /^[A-Za-z\s]{3,}$/, errorMsg: "At least 3 letters, letters only." },
    { id: "email", pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, errorMsg: "Invalid email format." },
    { id: "subject", pattern: /^.{5,}$/, errorMsg: "Minimum 5 characters." },
    { id: "message", pattern: /^.{15,}$/, errorMsg: "Minimum 15 characters." }
  ];

  fields.forEach(field => {
    const input = document.getElementById(field.id);

    input.addEventListener("input", () => {
      const value = input.value.trim();
      const errorBox = document.getElementById("errorMsg");

      input.classList.remove("error", "valid");

      if (value === "") {
        errorBox.style.display = "none";
        return;
      }

      if (field.pattern.test(value)) {
        input.classList.add("valid");
        errorBox.style.display = "none";
      } else {
        input.classList.add("error");
        errorBox.textContent = `⚠️ ${field.errorMsg}`;
        errorBox.style.display = "block";
      }
    });
  });
});


// Dark mode section

const toggleButton = document.getElementById("darkModeToggle");
const body = document.body;

// --- Function to update the toggle icon/text ---
function updateToggleIcon() {
  toggleButton.textContent = body.classList.contains("dark-mode") ? "☀️" : "🌙";
}

// --- Apply saved theme preference on page load ---
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  body.classList.add("dark-mode");
} else {
  body.classList.remove("dark-mode");
}
updateToggleIcon();

// --- Toggle dark mode manually ---
toggleButton.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  // Save user preference
  localStorage.setItem("theme", body.classList.contains("dark-mode") ? "dark" : "light");

  updateToggleIcon();
});

// ===== REVIEW LOGIC WITH DELETE OPTION =====
const reviewModal = document.getElementById('reviewModal');
const modalProductName = document.getElementById('modal-product-name');
const reviewerName = document.getElementById('reviewer-name');
const reviewText = document.getElementById('review-text');
const reviewRating = document.getElementById('review-rating');
const submitReview = document.getElementById('submitReview');
const closeModalBtn = document.querySelector('.close-modal');
const reviewsList = document.getElementById('reviews-list');

let currentProduct = null;
let reviews = JSON.parse(localStorage.getItem('productReviews')) || [];

// Open modal
document.querySelectorAll('.leave-review').forEach(btn => {
  btn.addEventListener('click', () => {
    currentProduct = btn.dataset.product;
    modalProductName.textContent = `Leave a Review for ${currentProduct}`;
    reviewModal.style.display = 'flex';
  });
});

// Close modal
closeModalBtn.addEventListener('click', () => {
  reviewModal.style.display = 'none';
  clearForm();
});
window.addEventListener('click', (e) => {
  if (e.target === reviewModal) {
    reviewModal.style.display = 'none';
    clearForm();
  }
});

function clearForm() {
  reviewerName.value = '';
  reviewText.value = '';
  reviewRating.value = '5';
}

// Submit new review
submitReview.addEventListener('click', () => {
  const name = reviewerName.value.trim();
  const text = reviewText.value.trim();
  const rating = parseInt(reviewRating.value);
  if (!name || !text || !currentProduct) return alert('Please fill in all fields.');

  const newReview = {
    id: Date.now(),
    product: currentProduct,
    name,
    text,
    rating,
    date: new Date().toLocaleDateString()
  };

  reviews.push(newReview);
  localStorage.setItem('productReviews', JSON.stringify(reviews));
  renderReviews();

  reviewModal.style.display = 'none';
  clearForm();
});

// Render all reviews
function renderReviews() {
  reviewsList.innerHTML = '';
  if (reviews.length === 0) {
    reviewsList.innerHTML = '<p>No reviews yet — be the first to share your thoughts!</p>';
    return;
  }

  reviews.forEach((r) => {
    const div = document.createElement('div');
    div.classList.add('review');
    const stars = '⭐️'.repeat(r.rating);
    div.innerHTML = `
      <div class="product-name">Product: ${r.product}</div>
      <strong>${r.name}</strong>
      <div class="stars">${stars}</div>
      <p>${r.text}</p>
      <small>Posted on: ${r.date}</small>
      <button class="delete-btn" data-id="${r.id}">🗑️ Delete</button>
    `;
    reviewsList.appendChild(div);
  });

  // Attach delete events
  document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      reviews = reviews.filter(r => r.id !== id);
      localStorage.setItem('productReviews', JSON.stringify(reviews));
      renderReviews();
    });
  });
}

// Load reviews initially
renderReviews();


// Modal popup product details
const products = {
  "Chocolate Fudge Cake": {
    image: "assets/images/Product1.jpeg",
    price: "R250.00",
    description: "A rich, moist chocolate sponge layered with silky fudge frosting. Every slice melts in your mouth, delivering the perfect balance of sweetness and cocoa indulgence."
  },
  "Red Velvet Cupcakes": {
    image: "assets/images/Product2.jpeg",
    price: "R120.00",
    description: "Soft, velvety cupcakes topped with creamy vanilla frosting. These gorgeous red delights are perfect for sharing — or keeping all to yourself!"
  },
  "Freshly Baked Croissants": {
    image: "assets/images/Product3.jpg",
    price: "R80.00",
    description: "Buttery, flaky, and golden to perfection. Baked fresh daily, these croissants are a little taste of Paris in every bite."
  },
  "Blueberry Cheesecake": {
    image: "assets/images/Product4.jpeg",
    price: "R300.00",
    description: "Smooth, creamy cheesecake swirled with tangy blueberry compote on a crisp biscuit base. A luxurious treat that’s both rich and refreshing."
  },
  "Custom Birthday Cake": {
    image: "assets/images/Product5.jpg",
    price: "R450.00",
    description: "Designed just for you! Choose your flavor, design, and message — we’ll craft a show-stopping cake that makes your celebration unforgettable."
  },
  "Mini cakes": {
    image: "assets/images/Product6.jpg",
    price: "R150.00",
    description: "Bite-sized happiness! These adorable mini cakes are full of flavor and perfect for dessert tables, gifts, or sweet cravings on the go."
  },
  "Bread Bakery": {
    image: "assets/images/Product7.jpg",
    price: "R10.00",
    description:  "Classic, soft, and wholesome. Our artisan bread is baked daily using traditional methods for that perfect crust and fluffy interior."
  },
  "Box of assorted pastries 12 pieces": {
    image: "assets/images/Product8.jpg",
    price: "R15.00",
    description: "A delightful variety of our finest pastries — sweet, flaky, and freshly baked. Perfect for parties, office treats, or family gatherings."
  },
  "Chocolate Banana Muffin": {
    image: "assets/images/Product9.jpg",
    price: "R35.00",
    description: "Moist banana goodness with a chocolatey twist. A simple yet irresistible snack that pairs perfectly with your morning coffee."
  }
};

// Modal logic
const modal = document.getElementById("productModal1");
const modalImg = document.getElementById("modal1-image");
const modalTitle = document.getElementById("modal1-title");
const modalDesc = document.getElementById("modal1-description");
const modalPrice = document.getElementById("modal1-price");
const span = document.getElementsByClassName("close")[0];

document.querySelectorAll(".open-modal1").forEach(button => {
  button.addEventListener("click", e => {
    const productName = e.target.getAttribute("data-product");
    const product = products[productName];

    modal.style.display = "block";
    modalImg.src = product.image;
    modalTitle.textContent = productName;
    modalDesc.textContent = product.description;
    modalPrice.textContent = "Price: " + product.price;
  });
});

span.onclick = () => modal.style.display = "none";
window.onclick = e => { if (e.target === modal) modal.style.display = "none"; };

