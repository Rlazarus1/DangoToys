function toBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = err => reject(err);
    reader.readAsDataURL(file);
  });
}

 // ToyRent - Fully Cleaned and Fixed script.js

 document.addEventListener("DOMContentLoaded", () => {

  // SIGNUP FORM
  const signupForm = document.getElementById("signup-form");
  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("signup-name").value.trim();
      const email = document.getElementById("signup-email").value.trim();
      const password = document.getElementById("signup-password").value.trim();
      const confirm = document.getElementById("signup-confirm").value.trim();
      const error = document.getElementById("signup-error");
      if (!name || !email || !password || !confirm) {
        error.textContent = "All fields are required.";
        error.classList.remove("hidden");
      } else if (password !== confirm) {
        error.textContent = "Passwords do not match.";
        error.classList.remove("hidden");
      } else {
        error.classList.add("hidden");
        alert("Account created!");
      }
    });
  }

  // LOGOUT BUTTONS
  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      alert("Logged out successfully!");
      window.location.href = "./login.html";
    });
  }

  const adminLogoutBtn = document.getElementById("admin-logout-btn");
  if (adminLogoutBtn) {
    adminLogoutBtn.addEventListener("click", () => {
      alert("Admin logged out.");
      window.location.href = "./login.html";
    });
  }

  // ADMIN LOGIN
  const adminLoginForm = document.getElementById("admin-login-form");
  if (adminLoginForm) {
    adminLoginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("admin-username").value.trim();
      const password = document.getElementById("admin-password").value.trim();
      const error = document.getElementById("admin-login-error");
      if (!username || !password) {
        error.textContent = "Please enter username and password.";
        error.classList.remove("hidden");
      } else {
        error.classList.add("hidden");
        if (username === "admin" && password === "admin123") {
          alert("Admin login successful!");
          window.location.href = "./admin.html";
        } else {
          error.textContent = "Invalid admin credentials.";
          error.classList.remove("hidden");
        }
      }
    });
  }

  // CUSTOMER DASHBOARD RETURN
  document.querySelectorAll(".return-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      alert("Toy return request sent!");
    });
  });

  // HOMEPAGE TOY FETCH
  const toyGrid = document.getElementById("toy-grid");
  if (toyGrid) {
    fetch("http://localhost:5000/api/toys")
      .then(res => res.json())
      .then(toys => {
        toyGrid.innerHTML = "";
        toys.forEach(toy => {
          toyGrid.innerHTML += `
            <div class="bg-white p-4 rounded shadow hover:shadow-lg transition">
              <img src="${toy.image || 'https://placehold.co/150x150'}" alt="${toy.name}" class="w-full h-40 object-cover rounded mb-4" />
              <h2 class="text-lg font-semibold">${toy.name}</h2>
              <p class="text-gray-600 mb-2">₹${toy.price} / week</p>
              <button class="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700">Rent Now</button>
            </div>`;
        });
      })
      .catch(err => {
        toyGrid.innerHTML = `<p class="text-red-500 col-span-4">Failed to load toys.</p>`;
        console.error(err);
      });
  }

  // ADMIN PANEL TOY MANAGEMENT
  const toyModal = document.getElementById("toy-modal");
  const addToyBtn = document.getElementById("add-toy-btn");
  const toyForm = document.getElementById("toy-form");
  const cancelBtn = document.getElementById("cancel-btn");
  const toyTable = document.getElementById("toy-table-body");

  const toyName = document.getElementById("toy-name");
  const toyCategory = document.getElementById("toy-category");
  const toyPrice = document.getElementById("toy-price");
  const editIndex = document.getElementById("edit-index");
  const modalTitle = document.getElementById("modal-title");

  let toyList = [];

  function loadToys() {
    fetch("http://localhost:5000/api/toys")
      .then(res => res.json())
      .then(data => {
        toyList = data;
        renderToys();
      });
  }

  function renderToys() {
    if (!toyTable) return;
    toyTable.innerHTML = "";
    toyList.forEach((toy, index) => {
      toyTable.innerHTML += `
        <tr class="border-b">
          <td class="py-2">${toy.name}</td>
          <td>${toy.category}</td>
          <td>₹${toy.price}</td>
          <td>
            <button onclick="editToy(${index})" class="text-blue-600 hover:underline text-sm">Edit</button> |
            <button onclick="deleteToy(${toy.id})" class="text-red-600 hover:underline text-sm">Delete</button>
          </td>
        </tr>`;
    });
  }

  toyForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const newToy = {
      name: toyName.value,
      category: toyCategory.value,
      price: parseInt(toyPrice.value),
    };

    fetch("http://localhost:5000/api/toys", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newToy),
    })
      .then(res => res.json())
      .then(() => {
        loadToys();
        toyModal.classList.add("hidden");
        toyForm.reset();
        editIndex.value = "";
        modalTitle.textContent = "Add Toy";
      });
  });

  addToyBtn?.addEventListener("click", () => {
    toyForm.reset();
    editIndex.value = "";
    modalTitle.textContent = "Add Toy";
    toyModal.classList.remove("hidden");
  });

  cancelBtn?.addEventListener("click", () => {
    toyModal.classList.add("hidden");
  });

  window.editToy = (index) => {
    const toy = toyList[index];
    toyName.value = toy.name;
    toyCategory.value = toy.category;
    toyPrice.value = toy.price;
    editIndex.value = index;
    modalTitle.textContent = "Edit Toy";
    toyModal.classList.remove("hidden");
  };

  window.deleteToy = (id) => {
    if (confirm("Delete this toy?")) {
      fetch(`http://localhost:5000/api/toys/${id}`, {
        method: "DELETE"
      }).then(() => loadToys());
    }
  };

  if (toyTable) loadToys();

  // RENTAL CART
  const cartItemsContainer = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  const checkoutBtn = document.getElementById("checkout-btn");

  if (cartItemsContainer && cartTotal && checkoutBtn) {
    let cart = [
      { name: "Lego Builder Set", price: 249 },
      { name: "Remote Car", price: 199 }
    ];

    function renderCart() {
      cartItemsContainer.innerHTML = "";
      let total = 0;
      cart.forEach((item, index) => {
        total += item.price;
        cartItemsContainer.innerHTML += `
          <div class="flex justify-between items-center border-b pb-2">
            <div>
              <h3 class="font-semibold">${item.name}</h3>
              <p class="text-sm text-gray-600">₹${item.price} / week</p>
            </div>
            <button onclick="removeItem(${index})" class="remove-btn text-red-500 text-sm hover:underline">Remove</button>
          </div>`;
      });
      cartTotal.textContent = `₹${total}`;
    }

    window.removeItem = (index) => {
      cart.splice(index, 1);
      renderCart();
    };

    checkoutBtn.addEventListener("click", () => {
      if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
      }
      alert("Checkout successful!");
      cart = [];
      renderCart();
    });

    renderCart();
  }

  // WISHLIST
  const wishlistContainer = document.getElementById("wishlist-container");
  const emptyMsg = document.getElementById("empty-msg");

  if (wishlistContainer) {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    function renderWishlist() {
      wishlistContainer.innerHTML = "";
      if (wishlist.length === 0) {
        emptyMsg?.classList.remove("hidden");
        return;
      } else {
        emptyMsg?.classList.add("hidden");
      }

      wishlist.forEach((toy, index) => {
        wishlistContainer.innerHTML += `
          <div class="bg-white p-4 rounded shadow hover:shadow-lg transition">
            <img src="${toy.image || 'https://placehold.co/150x150'}" alt="${toy.name}" class="w-full h-40 object-cover rounded mb-4" />
            <h2 class="text-lg font-semibold">${toy.name}</h2>
            <p class="text-gray-600 text-sm">${toy.category}</p>
            <p class="text-gray-800 mb-3 font-semibold">₹${toy.price}</p>
            <div class="flex gap-2">
              <button onclick="moveToCart(${index})" class="flex-1 bg-green-600 text-white py-1 rounded hover:bg-green-700 text-sm">Add to Cart</button>
              <button onclick="removeFromWishlist(${index})" class="flex-1 bg-red-500 text-white py-1 rounded hover:bg-red-600 text-sm">Remove</button>
            </div>
          </div>`;
      });
    }

    window.removeFromWishlist = (index) => {
      wishlist.splice(index, 1);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      renderWishlist();
    };

    window.moveToCart = (index) => {
      const item = wishlist.splice(index, 1)[0];
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.push(item);
      localStorage.setItem("cart", JSON.stringify(cart));
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      renderWishlist();
      alert("Moved to cart!");
    };

    renderWishlist();
  }

});

// HOMEPAGE SEARCH AND FILTER
const toyGrid = document.getElementById("toy-grid");
const categoryFilter = document.getElementById("category-filter");
const searchInput = document.querySelector("input[type='text']");
let allToys = [];

if (toyGrid && categoryFilter && searchInput) {
  fetch("http://localhost:5000/api/toys")
    .then(res => res.json())
    .then(toys => {
      allToys = toys;
      applyFilters();
    });

  categoryFilter.addEventListener("change", applyFilters);
  searchInput.addEventListener("input", applyFilters);
}

function applyFilters() {
  const category = categoryFilter.value.trim();
  const search = searchInput.value.trim().toLowerCase();

  const filteredToys = allToys.filter(toy => {
    const matchCategory = category ? toy.category === category : true;
    const matchSearch = toy.name.toLowerCase().includes(search);
    return matchCategory && matchSearch;
  });

  renderToyGrid(filteredToys);
}

function renderToyGrid(toys) {
  toyGrid.innerHTML = "";

  if (toys.length === 0) {
    toyGrid.innerHTML = '<p class="text-center text-gray-500 col-span-4">No toys found.</p>';
    return;
  }

  toys.forEach((toy, index) => {
    toyGrid.innerHTML += `
      <div class="bg-white p-4 rounded shadow hover:shadow-lg transition">
        <img src="${toy.image || 'https://placehold.co/150x150'}" alt="${toy.name}" class="w-full h-40 object-cover rounded mb-4" />
        <h2 class="text-lg font-semibold">${toy.name}</h2>
        <p class="text-gray-600 mb-2">₹${toy.price} / week</p>
        <div class="flex flex-col gap-2">
          <button class="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Rent Now</button>
          <button class="wishlist-btn bg-pink-500 text-white py-1 rounded hover:bg-pink-600" data-index="${index}">❤️ Add to Wishlist</button>
        </div>
      </div>`;
  });

  // Activate wishlist buttons
  document.querySelectorAll(".wishlist-btn").forEach(button => {
    button.addEventListener("click", (e) => {
      const index = parseInt(e.target.getAttribute("data-index"));
      const toy = toys[index];
      let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
      const exists = wishlist.some(w => w.name === toy.name && w.category === toy.category);
      if (!exists) {
        wishlist.push(toy);
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        alert("Added to wishlist!");
      } else {
        alert("Already in wishlist.");
      }
    });
  });
}


// RENT NOW FUNCTIONALITY (Add to Cart + Redirect)
  document.querySelectorAll("#toy-grid").forEach(grid => {
    grid.addEventListener("click", (e) => {
      if (e.target && e.target.textContent.includes("Rent Now")) {
        const card = e.target.closest("div.bg-white");
        if (!card) return;

        const name = card.querySelector("h2")?.textContent.trim();
        const priceText = card.querySelector("p.text-gray-600")?.textContent || "";
        const price = parseInt(priceText.replace(/[^\d]/g, ""));

        if (name && !isNaN(price)) {
          const toy = { name, price };
          let cart = JSON.parse(localStorage.getItem("cart")) || [];
          cart.push(toy);
          localStorage.setItem("cart", JSON.stringify(cart));
          window.location.href = "./pages/checkout.html";
        }
      }
    });
  });

// DROPDOWN FUNCTION FOR CATALOGUE
document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("login-btn");
  const profileContainer = document.getElementById("profile-container");
  const profileBtn = document.getElementById("profile-btn");
  const profileMenu = document.getElementById("profile-menu");
  const logoutBtn = document.getElementById("logout-btn");

  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  if (user?._id) {
    loginBtn?.classList.add("hidden");
    profileContainer?.classList.remove("hidden");
  }

  profileBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    profileMenu?.classList.toggle("hidden");
  });

  document.addEventListener("click", (e) => {
    if (!profileMenu?.contains(e.target) && !profileBtn?.contains(e.target)) {
      profileMenu?.classList.add("hidden");
    }
  });

  logoutBtn?.addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    window.location.href = "./pages/login.html";
  });
});