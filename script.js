
// BOOK COLLECTION
// Three new books are included for the manual task.

const books = [
  {
    id:1,
    title:"The Alchemist",
    author:"Paulo Coelho",
    category:"Fiction",
    price:399,
    image:"https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg"
  },
  {
    id:2,
    title:"Atomic Habits",
    author:"James Clear",
    category:"Self Development",
    price:499,
    image:"https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg"
  },
  {
    id:3,
    title:"A Brief History of Time",
    author:"Stephen Hawking",
    category:"Science",
    price:450,
    image:"https://covers.openlibrary.org/b/isbn/9780553380163-L.jpg"
  },
  {
    id:4,
    title:"Clean Code",
    author:"Robert C. Martin",
    category:"Technology",
    price:650,
    image:"https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg"
  },
  {
    id:5,
    title:"Wings of Fire",
    author:"A. P. J. Abdul Kalam",
    category:"Biography",
    price:299,
    image:"https://covers.openlibrary.org/b/isbn/9788173711466-L.jpg"
  },
  {
    id:6,
    title:"The Great Gatsby",
    author:"F. Scott Fitzgerald",
    category:"Fiction",
    price:349,
    image:"https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg"
  },
  {
    id:7,
    title:"The Selfish Gene",
    author:"Richard Dawkins",
    category:"Science",
    price:520,
    image:"https://covers.openlibrary.org/b/isbn/9780198788607-L.jpg"
  },
  {
    id:8,
    title:"The Lean Startup",
    author:"Eric Ries",
    category:"Technology",
    price:550,
    image:"https://covers.openlibrary.org/b/isbn/9780307887894-L.jpg"
  },

  // THREE NEW BOOKS
  {
    id:9,
    title:"Deep Work",
    author:"Cal Newport",
    category:"Self Development",
    price:425,
    image:"https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg",
    isNew:true
  },
  {
    id:10,
    title:"Steve Jobs",
    author:"Walter Isaacson",
    category:"Biography",
    price:599,
    image:"https://covers.openlibrary.org/b/isbn/9781451648539-L.jpg",
    isNew:true
  },
  {
    id:11,
    title:"The Power of Now",
    author:"Eckhart Tolle",
    category:"Self Development",
    price:375,
    image:"https://covers.openlibrary.org/b/isbn/9781577314806-L.jpg",
    isNew:true
  }
];

let activeCategory = "All";
let cart = [];

// DISPLAY BOOKS
function renderBooks() {
  const search = document
    .getElementById("searchInput")
    .value.toLowerCase().trim();

  const grid = document.getElementById("bookGrid");

  const filtered = books.filter(book => {
    const matchesSearch =
      book.title.toLowerCase().includes(search);

    const matchesCategory =
      activeCategory === "All" ||
      book.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>No books found 📖</h3>
        <p>Try another title or category.</p>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map(book => `
    <article class="book-card">
      <div class="book-cover">

        ${book.isNew ?
          '<span class="book-label">NEW ADDITION</span>' : ''}

        <img src="${book.image}"
          alt="${book.title} book cover"
          loading="lazy"
          onerror="this.src='https://placehold.co/250x350/f4e8c9/142b4a?text=BOOKNEST'">
      </div>

      <div class="book-info">
        <div class="book-category">${book.category}</div>

        <h3>${book.title}</h3>

        <div class="author">by ${book.author}</div>

        <div class="book-bottom">
          <div class="price">₹${book.price}</div>

          <button class="add-btn"
            onclick="addToCart(${book.id})">
            + Add to Cart
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

// CATEGORY FILTER
document.getElementById("filters")
  .addEventListener("click", event => {

    const button = event.target.closest(".filter-btn");

    if (!button) return;

    activeCategory = button.dataset.category;

    document.querySelectorAll(".filter-btn")
      .forEach(btn => {
        btn.classList.toggle(
          "active",
          btn === button
        );
      });

    renderBooks();
});

// CATEGORY CARD SELECTION
function selectCategory(category) {
  activeCategory = category;

  document.querySelectorAll(".filter-btn")
    .forEach(btn => {
      btn.classList.toggle(
        "active",
        btn.dataset.category === category
      );
    });

  renderBooks();

  document.getElementById("books")
    .scrollIntoView({behavior:"smooth"});
}

// ADD TO CART
function addToCart(id) {
  const book = books.find(item => item.id === id);

  cart.push(book);

  updateCart();

  showToast(book.title + " added to your cart!");
}

// UPDATE CART COUNTER
function updateCart() {
  document.getElementById("cartCount").textContent =
    cart.length;
}

// VIEW CART
function showCart() {
  if (!cart.length) {
    showToast("Your cart is empty. Discover a book!");
    return;
  }

  const summary = cart
    .map(book => book.title + " (₹" + book.price + ")")
    .join(", ");

  const total = cart.reduce(
    (sum, book) => sum + book.price, 0
  );

  alert(
    "YOUR BOOKNEST CART\n\n" +
    summary +
    "\n\nTotal: ₹" + total +
    "\n\nThis is a demo cart. No payment has been processed."
  );
}

// MOBILE NAVIGATION
function toggleMenu() {
  document.getElementById("navLinks")
    .classList.toggle("open");
}

document.querySelectorAll(".nav-links a")
  .forEach(link => {
    link.addEventListener("click", () => {
      document.getElementById("navLinks")
        .classList.remove("open");
    });
  });

// CONTACT FORM VALIDATION
document.getElementById("contactForm")
  .addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name")
      .value.trim();

    const email = document.getElementById("email")
      .value.trim();

    const subject = document.getElementById("subject")
      .value.trim();

    const message = document.getElementById("message")
      .value.trim();

    const result = document.getElementById("formMessage");

    if (!name || !email || !subject || !message) {
      result.style.color = "#d32f2f";
      result.textContent = "Please fill in all fields.";
      return;
    }

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      result.style.color = "#d32f2f";
      result.textContent =
        "Please enter a valid email address.";
      return;
    }

    result.style.color = "#16834b";

    result.textContent =
      "Thank you, " + name +
      "! Your message is ready. (Demo only)";

    this.reset();
});

// TOAST NOTIFICATION
let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;

  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// INITIAL DISPLAY
renderBooks();
