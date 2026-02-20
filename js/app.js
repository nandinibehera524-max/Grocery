const products = [
  { id: 1, name: 'Fresh Red Apples', price: 120, category: 'fruit', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6bcd6?w=400&h=300&fit=crop' },
  { id: 2, name: 'Organic Broccoli', price: 45, category: 'fruit', image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&h=300&fit=crop' },
  { id: 3, name: 'Fresh Milk (1L)', price: 60, category: 'dairy', image: 'https://images.unsplash.com/photo-1563636619-e91606463b95?w=400&h=300&fit=crop' },
  { id: 4, name: 'Whole Wheat Bread', price: 35, category: 'grains', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop' },
  { id: 5, name: 'Oatmeal Cookies', price: 80, category: 'snacks', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop' },
  { id: 6, name: 'Basmati Rice (1kg)', price: 150, category: 'grains', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop' },
  { id: 7, name: 'Natural Honey', price: 250, category: 'snacks', image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&h=300&fit=crop' },
  { id: 8, name: 'Fresh Bananas', price: 60, category: 'fruit', image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400&h=300&fit=crop' },
];

let cart = [];

function renderProducts(filter = 'all', search = '') {
  const grid = document.getElementById('productGrid');
  grid.innerHTML = '';

  const filtered = products.filter(p => {
    const matchesCategory = filter === 'all' || p.category === filter;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  filtered.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}" class="product-img">
      <div class="product-info">
        <p style="color: grey; font-size: 12px; text-transform: uppercase;">${p.category}</p>
        <h3 class="product-title">${p.name}</h3>
        <p class="product-price">₹${p.price}</p>
        <button class="btn btn-primary add-to-cart" onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function filterCategory(cat) {
  renderProducts(cat);
  // Smooth scroll to products
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCartUI();
  
  // Quick alert
  const toast = document.createElement('div');
  toast.style.position = 'fixed';
  toast.style.bottom = '20px';
  toast.style.right = '20px';
  toast.style.background = '#2ecc71';
  toast.style.color = 'white';
  toast.style.padding = '10px 20px';
  toast.style.borderRadius = '5px';
  toast.style.zIndex = '1000';
  toast.innerText = `${product.name} added to cart!`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2000);
}

function updateCartUI() {
  document.querySelector('.cart-count').innerText = cart.length;
}

// Search listener
document.getElementById('searchInput')?.addEventListener('input', (e) => {
  renderProducts('all', e.target.value);
});

// Initial render
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
});

// Contact form handling
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you for your message! FreshNest Mart will contact you soon.');
  e.target.reset();
});
