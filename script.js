//-------------------- GLOBAL PRODUCT DATA --------------------
const productsData = [
  // -------------------- FOUNDATION --------------------
  { id: 1, category: "foundation", name: "FauxFilter Liminous", price: 20, img: "https://i.pinimg.com/736x/75/3a/9d/753a9d44ce7f9c6b046a453d77461c53.jpg" },
  { id: 2, category: "foundation", name: "Matt Foundation", price: 25, img: "https://i.pinimg.com/1200x/af/f1/aa/aff1aad1bcd947ca7a8e993af9313b37.jpg" },
  { id: 3, category: "foundation", name: "Easy Bake Loose", price: 18, img: "https://i.pinimg.com/1200x/c2/85/a2/c285a2f66877018c91c32729c6dad188.jpg" },
  { id: 4, category: "foundation", name: "Liquid Matt", price: 22, img: "https://i.pinimg.com/1200x/3d/3b/e0/3d3be08f2af25faec72435c0481cef89.jpg" },
  { id: 5, category: "foundation", name: "Skin Finish buildable", price: 19, img: "https://i.pinimg.com/1200x/82/1b/47/821b473d4f7f5fca1282b8604351560d.jpg" },
  { id: 6, category: "foundation", name: "Easy Blure Natural", price: 21, img: "https://i.pinimg.com/736x/25/cb/eb/25cbeb1e8822b760b941eb821348d12e.jpg" },
  // -------------------- LIPSTICK --------------------
  { id: 7, category: "lipstick", name: "Power Bullet", price: 15, img: "https://i.pinimg.com/1200x/14/12/50/141250754c84c7d40e8ca11983c3b078.jpg" },
  { id: 8, category: "lipstick", name: "Cream Glow", price: 17, img: "https://i.pinimg.com/736x/4b/08/c7/4b08c7b938143c87e2e3ea49c61444e8.jpg" },
  { id: 9, category: "lipstick", name: " Lip Contour", price: 16, img: "https://i.pinimg.com/736x/35/fc/82/35fc82e66a73000cea232243dd8e2106.jpg" },
  { id: 10, category: "lipstick", name: "Silk Balm Hydra", price: 18, img: "https://i.pinimg.com/736x/36/19/8a/36198a1758367bfebdd998fbf84b97c5.jpg" },
  { id: 11, category: "lipstick", name: "Liquid lipstick", price: 14, img: "https://i.pinimg.com/1200x/84/e8/32/84e8325c27914fd7ec478cc91d61c11e.jpg" },
  { id: 12, category: "lipstick", name: "Lip Blush Cream", price: 15, img: "https://i.pinimg.com/1200x/e0/c9/3b/e0c93b080210c67cd80c371f95913f92.jpg" },
  // -------------------- EYE SHADOW --------------------
  { id: 13, category: "eyeshadow", name: "Pretty Grunch", price: 10, img: "https://i.pinimg.com/1200x/59/eb/e7/59ebe782b27c2b9214ab714a56fe832c.jpg" },
  { id: 14, category: "eyeshadow", name: "Icy Nude", price: 12, img: "https://i.pinimg.com/736x/d1/d2/c9/d1d2c9fc48af64bc76d8100a31a6c6c7.jpg" },
  { id: 15, category: "eyeshadow", name: "Rose Quartez", price: 11, img: "https://i.pinimg.com/736x/57/2a/79/572a79cbe2bf7b16c9834bba1b578a27.jpg" },
  { id: 16, category: "eyeshadow", name: "Empowerd Eyeshadow", price: 13, img: "https://i.pinimg.com/1200x/cc/06/c1/cc06c130255f06f895c6fdda6b323cde.jpg" },
  { id: 17, category: "eyeshadow", name: "Matte Obsession", price: 10, img: "https://i.pinimg.com/1200x/9d/1d/cd/9d1dcd2e4f891aa1107cedbd656cd3a5.jpg" },
  { id: 18, category: "eyeshadow", name: "Creamy obsession", price: 12, img: "https://i.pinimg.com/736x/72/2e/18/722e18e50575522573eacbb4f4c5fd2e.jpg" },
  // -------------------- NAIL POLISH --------------------
  { id: 19, category: "nail polish", name: "Classic", price: 8, img: "https://i.pinimg.com/736x/1a/5c/b1/1a5cb1c8e004c341cb153fd5b1439dd1.jpg" },
  { id: 20, category: "nail polish", name: "Nude", price: 9, img: "https://i.pinimg.com/736x/dd/a4/3e/dda43eac9a82a4b79be81461cc368adb.jpg" },
  { id: 21, category: "nail polish", name: "Baby pink", price: 7, img: "https://i.pinimg.com/736x/0d/d5/b2/0dd5b2b9d85da34299a1c420ea6bff5c.jpg" },
  { id: 22, category: "nail polish", name: "Forest", price: 8, img: "https://i.pinimg.com/736x/35/78/b2/3578b2a1217bd380af7c7d42b319e046.jpg" },
  { id: 23, category: "nail polish", name: "Burgundy", price: 9, img: "https://i.pinimg.com/1200x/3b/83/da/3b83da464815b91c865c6255d9f61afe.jpg" },
  { id: 24, category: "nail polish", name: "Milky", price: 7, img: "https://i.pinimg.com/736x/7b/a1/29/7ba129cfff3e4e97c8f69de7b3de7edf.jpg" },
];

// -------------------- GLOBAL CART --------------------
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// -------------------- GLOBAL CART FUNCTIONS --------------------
window.addToCart = function(id) {
  const product = productsData.find(p => p.id === id);
  if (!product) {
    alert('Product not found!');
    return;
  }
  const existing = cart.find(p => p.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({...product, qty: 1});
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  alert(`${product.name} Added to cart successfully!`);
}

window.increaseQty = function(index) {
  cart[index].qty += 1;
  saveCart();
}

window.decreaseQty = function(index) {
  if (cart[index].qty > 1) {
    cart[index].qty -= 1;
  }
  saveCart();
}

window.deleteItem = function(index) {
  cart.splice(index, 1);
  saveCart();
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  renderCartPage();
}

function updateCartCount() {
  const cartCount = document.getElementById('cartCount');
  if (cartCount) {
    cartCount.textContent = cart.reduce((sum, p) => sum + p.qty, 0);
  }
}

function renderCartPage() {
  const cartItemsDiv = document.getElementById('cartItems');
  const cartTotalSpan = document.getElementById('cartTotal');

  if (!cartItemsDiv) return;

  cartItemsDiv.innerHTML = '';
  let total = 0;

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = '<div class="col-12 text-center"><h4>Your cart is empty</h4><p>Add some products to get started!</p></div>';
  } else {
    cart.forEach((item, index) => {
      total += item.price * item.qty;
      const div = document.createElement('div');
      div.className = 'col-12 mb-3';
      div.innerHTML = `
        <div class="cart-item d-flex align-items-center justify-content-between border rounded p-3 cartDiv">
          <div class="d-flex align-items-center">
            <img src="${item.img}" alt="${item.name}" style="width:80px; height:80px; object-fit:cover; margin-right:15px;" class="rounded">
            <div>
              <h6 class="mb-1 fw-bold">${item.name}</h6>
              <p class="mb-0 cartPara">$${item.price} x ${item.qty} = $${(item.price * item.qty).toFixed(2)}</p>
            </div>
          </div>
          <div class="d-flex align-items-center">
            <button class="btn btn-sm editBtn mx-1" onclick="increaseQty(${index})">+</button>
            <button class="btn btn-sm editBtn mx-1" onclick="decreaseQty(${index})">-</button>
            <button class="btn btn-sm editBtn mx-1" onclick="deleteItem(${index})">Delete</button>
          </div>
        </div>
      `;
      cartItemsDiv.appendChild(div);
    });
  }

  if (cartTotalSpan) {
    cartTotalSpan.textContent = total.toFixed(2);
  }
}
//-------------------- PRODUCTS PAGE --------------------
document.addEventListener("DOMContentLoaded", () => {
  const products = document.getElementById('products');

  if (products) {
    // -------------------- DOM ELEMENTS --------------------
    const productsContainer = document.getElementById('products');
    const categorySelect = document.getElementById('categorySelect');
    const loadingDiv = document.getElementById('loading');
    const errorDiv = document.getElementById('error');
    const checkoutBtn = document.getElementById('checkout');

    // -------------------- FETCH PRODUCTS --------------------
    function fetchProducts(category){
      return new Promise((resolve,reject)=>{
        if(loadingDiv) loadingDiv.classList.remove('d-none');
        if(errorDiv) errorDiv.classList.add('d-none');
        setTimeout(()=>{
          const filtered = productsData.filter(p=>p.category===category);
          filtered.length>0 ? resolve(filtered) : reject("there is no product");
          if(loadingDiv) loadingDiv.classList.add('d-none');
        },300);
      });
    }

    // -------------------- RENDER PRODUCTS --------------------
    function renderProducts(category){
      if(!productsContainer) return;
      fetchProducts(category)
      .then(products=>{
        productsContainer.innerHTML='';
        products.forEach(product=>{
          const card = document.createElement('div');
          card.className='col-md-4';
          card.innerHTML=`
            <div class="card">
              <img src="${product.img}" class="card-img-top" alt="${product.name}">
              <div class="card-body">
                <h5 class="card-title">${product.name}</h5>
                <p class="card-text">$${product.price}</p>
                <button class="btn btn-add" onclick="addToCart(${product.id})">Add to Cart</button>
              </div>
            </div>
          `;
          productsContainer.appendChild(card);
        });
      })
      .catch(err=>{
        if(errorDiv){
          errorDiv.textContent=err;
          errorDiv.classList.remove('d-none');
        }
      });
    }

    // -------------------- EVENT LISTENERS --------------------
    if(categorySelect) categorySelect.addEventListener('change', ()=> renderProducts(categorySelect.value));
    if(checkoutBtn) checkoutBtn.addEventListener('click', ()=> window.location.href="checkout.html");

    // -------------------- INITIALIZE --------------------
    renderProducts(categorySelect ? categorySelect.value : "foundation");
   }
});

// -------------------- COMMON INITIALIZATION --------------------
document.addEventListener("DOMContentLoaded", () => {
  // Update cart count on all pages
  updateCartCount();

  // Render cart page if on cart.html
  renderCartPage();

  // Cart button navigation
  const cartBtn = document.getElementById('cartBtn');
  if (cartBtn) {
    cartBtn.addEventListener('click', () => window.location.href = "cart.html");
  }

  // Checkout button
  const checkoutBtn = document.getElementById('checkout');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => window.location.href = "checkout.html");
  }
});



//-------------------- HOME PAGE , FEATURED PRODUCTS SLIDER   --------------------
document.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById('track');

  // Only initialize slider if track element exists
  if (track) {
    let cards = Array.from(track.children);
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    let centerIndex = 1;
    let autoSlide;


    const firstClone = cards[0].cloneNode(true);
    const lastClone = cards[cards.length - 1].cloneNode(true);
    track.appendChild(firstClone);
    track.insertBefore(lastClone, cards[0]);
    cards = Array.from(track.children);


    function updateSlider(animate = true) {
      const cardWidth = cards[0].getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(track).gap) || 32;
      const containerWidth = track.parentElement.getBoundingClientRect().width;
      const centerOffset = (containerWidth / 2) - (cardWidth / 2);
      const itemLeft = (cardWidth + gap) * centerIndex;
      const translateX = centerOffset - itemLeft;

      if (!animate) track.style.transition = "none";
      else track.style.transition = "transform 600ms ease";

      track.style.transform = `translateX(${translateX}px)`;
      cards.forEach((c, i) => c.classList.toggle('active', i === centerIndex));
    }


    function nextSlide() {
      centerIndex++;
      updateSlider();

      if (centerIndex === cards.length - 1) {
        setTimeout(() => {
          centerIndex = 1;
          updateSlider(false);
        }, 600);
      }
    }
    function prevSlide() {
      centerIndex--;
      updateSlider();

      if (centerIndex === 0) {
        setTimeout(() => {
          centerIndex = cards.length - 2;
          updateSlider(false);
        }, 600);
      }
    }


    nextBtn.addEventListener('click', () => { nextSlide(); resetAuto(); });
    prevBtn.addEventListener('click', () => { prevSlide(); resetAuto(); });


    function startAuto() { autoSlide = setInterval(nextSlide, 3000); }
    function resetAuto() { clearInterval(autoSlide); startAuto(); }

    window.addEventListener('resize', () => updateSlider(false));
    updateSlider(false);
    startAuto();
  }
});



 // -------------------- CONTACT FORM , CONTACT PAGE --------------------

  document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");


  if (form) {
    const firstName = document.getElementById("firstName");
    const lastName = document.getElementById("lastName");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const errorMessages = document.querySelectorAll(".error-message");

    function showError(input, message) {
      let error = input.nextElementSibling;
      if (!error || !error.classList.contains("error-message")) {
        error = document.createElement("small");
        error.classList.add("error-message", "text-danger");
        input.insertAdjacentElement("afterend", error);
      }
      error.textContent = message;
    }

    function clearError(input) {
      let error = input.nextElementSibling;
      if (error && error.classList.contains("error-message")) {
        error.textContent = "";
      }
    }

    function validateEmail(emailValue) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);
    }

    function validatePassword(pass) {
      return pass.length >= 6;
    }

    // Real-time validation
    firstName.addEventListener("input", () => {
      firstName.value.trim() === "" ? showError(firstName, "First name is required") : clearError(firstName);
    });

    lastName.addEventListener("input", () => {
      lastName.value.trim() === "" ? showError(lastName, "Last name is required") : clearError(lastName);
    });

    email.addEventListener("input", () => {
      !validateEmail(email.value) ? showError(email, "Enter a valid email") : clearError(email);
    });

    password.addEventListener("input", () => {
      !validatePassword(password.value) ? showError(password, "Password must be at least 8 characters") : clearError(password);
    });

    // On submit
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      if (
        firstName.value.trim() !== "" &&
        lastName.value.trim() !== "" &&
        validateEmail(email.value) &&
        validatePassword(password.value)
      ) {
        alert("Form submitted successfully!");
        form.reset();
        errorMessages.forEach((err) => (err.textContent = ""));
      } else {
        alert("All fields must be completed before submitting");
      }
    });
  }
});


// -------------------- LOGIN FLOW --------------------
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;

      if (username === "admin" && password === "1234") {
        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("username", username);
         alert("Welcome, " + username);
        window.location.href = "index.html";
      } else {
        alert("Incorrect Password or Username");
      }
    });
  }

  // Check the login for all pages
  if (!localStorage.getItem("loggedIn")) {
    const currentPage = window.location.pathname.split("/").pop();
    if (currentPage !== "login.html"){

      window.location.href = "login.html";
    }
  } else {
    const welcome = document.getElementById("welcome");
    if (welcome) {
      welcome.textContent = `Welcome, ${localStorage.getItem("username")}`;
    }
  }
    const logoutBtn = document.getElementById("logout");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.clear();
      window.location.href = "login.html";
    });
  }
});


// -------------------- SCROLL BUTTON --------------------
  let scrollButton = document.getElementById("scrollButton");

  window.onscroll = function() {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
      scrollButton.style.display = "block"; 
  } else {
      scrollButton.style.display = "none"; 
  }
  };


  function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}


// -------------------- EYE ICON IN PASSWORD INPUT --------------------
    document.addEventListener("DOMContentLoaded", () => {
    const pwd = document.getElementById('password');
    const toggleBtn = document.querySelector('.pw-toggle');
    const iconEye = document.getElementById('icon-eye');
    const iconEyeOff = document.getElementById('icon-eye-off');

    if (pwd && toggleBtn && iconEye && iconEyeOff) {
    toggleBtn.addEventListener('click', () => {
    const isHidden = pwd.type === 'password';
    pwd.type = isHidden ? 'text' : 'password';
    iconEye.style.display = isHidden ? 'none' : 'inline';
    iconEyeOff.style.display = isHidden ? 'inline' : 'none';
    });
  }
});


// -------------------- DARK MODE --------------------
  const toggleIcon = document.getElementById('themeToggle');
    const body = document.body;

    // Set icon based on current mode
    function setIcon(isDark) {
      toggleIcon.classList.remove('bi-sun-fill', 'bi-moon-fill');
      toggleIcon.classList.add(isDark ? 'bi-sun-fill' : 'bi-moon-fill');
    }

    // Load saved mode from localStorage
    const darkMode = localStorage.getItem('darkMode') === 'true';
    if (darkMode) {
      body.classList.add('dark-mode');
    }
    setIcon(darkMode);

    // Toggle theme on icon click
    toggleIcon.addEventListener('click', () => {
      body.classList.toggle('dark-mode');
      const isDark = body.classList.contains('dark-mode');
      setIcon(isDark);
      localStorage.setItem('darkMode', isDark);
    });

    
// --------------------AOS Animations --------------------
document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        duration: 1000,
        once: true,
        easing: 'ease-out-back'
    });
});
    
// --------------------Scroll Animations --------------------
function handleScrollAnimations() {
  const animatedSections = document.querySelectorAll('.scroll-animate');
  const triggerPoint = window.innerHeight - 100;

  animatedSections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop < triggerPoint) {
      section.classList.add('show');
    }
  });
}

window.addEventListener('scroll', handleScrollAnimations);
window.addEventListener('load', handleScrollAnimations);