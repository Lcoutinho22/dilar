// Product data
const products = [

    // Smartphones
    {
        id: 5,
        name: "Realme C61",
        category: "smartphones",
        price: 1100.00,
        description: "128 GB de memória e 4 GB Memória RAM verde escuro",
        image: "../image/readmec61.jpg",
        badge: "Lançamento"
    },
    {
        id: 6,
        name: "Redmi A3",
        category: "smartphones",
        price: 950.00,
        description: "64 GB e 3 GB RAM verde",
        image: "../image/redmiA3.jpg",
        badge: "Popular"
    },
    {
        id: 7,
        name: "Realme C75",
        category: "smartphones",
        price: 1450.00,
        description: "256 GB e 8 GB RAM preto",
        image: "../image/readmec75.jpg",
        badge: "Oferta"
    },
    {
        id: 8,
        name: "Redmi A3x",
        category: "smartphones",
        price: 900.00,
        description: "64 GB e 3 GB RAM verde",
        image: "../image/redmiA3x.jpg"
    },
    {
        id: 9,
        name: "Realme Note 60",
        category: "smartphones",
        price: 900.00,
        description: "128 GB e 4 GB RAM azul",
        image: "../image/readme60.jpg"
    },
    {
        id: 10,
        name: "Realme Note 60s",
        category: "smartphones",
        price: 990.00,
        description: "128 GB e 4 GB RAM preto",
        image: "../image/note60s.jpg"
    },
    
    // Roupas
    {
        id: 26,
        name: "Carregador tipo C Original Motorola carregamento turbo 68 Watts",
        category: "acessorios",
        price: 55.00,
        description: "",
        image: "../image/carregador_motorola.jpg",
        badge: "Carregadores"
    },
    {
        id: 27,
        name: "Carregador Original Motorola tipo V8 ( micro C) carregamento turbo 50 Watts",
        category: "acessorios",
        price: 45.00,
        description: "",
        image: "../image/carregador-v8.jpg",
        badge: "Carregadores"
    },
    {
        id: 28,
        name: "Carregador Original Xaiomi tipo C carregamento turbo 67 Watts",
        category: "acessorios",
        price: 55.00,
        description: "",
        image: "../image/carregador_xiami.jpg",
        badge: "Carregadores"
    },
    {
        id: 29,
        name: "Carregador Original Samsung  Tipo C e Tipo C carga rápida 45",
        category: "acessorios",
        price: 55.00,
        description: "",
        image: "../image/carregor_sansumg.jpg",
        badge: "Carregadores"
    },
    {
        id: 30,
        name: "Carregador Liththing para iPhone da marca Alfa Gold Carregamento rápido",
        category: "acessorios",
        price: 30.00,
        description: "",
        image: "../image/carregador_gold.jpg",
        badge: "Carregadores"
    },
    {
        id: 31,
        name: "Carregador de viagem H Maston Tipo V8 ( Micro C)",
        category: "acessorios",
        price: 17.00,
        description: "",
        image: "../image/carregadorviagem.jpg",
        badge: "Carregadores"
    },
    {
        id: 32,
        name: "Carregador Turbo H Maston Liththing para iPhone",
        category: "acessorios",
        price: 30.00,
        description: "",
        image: "../image/carregador_turbo.jpg",
        badge: "Carregadores"
    },
    {
        id: 33,
        name: "Carregador turbo H Maston Tipo V8 (Micro C) carregamento turbo",
        category: "acessorios",
        price: 30.00,
        description: "",
        image: "../image/carregadormicro.jpg",
        badge: "Carregadores"
    },
    {
        id: 33,
        name: "Carregador H Maston Tipo C carregamento turbo",
        category: "acessorios",
        price: 30.00,
        description: "",
        image: "../image/carregador-tipoc.jpg",
        badge: "Carregadores"
    },
    {
        id: 34,
        name: "Carregador Hrebos tipo C homologado pela Anatel",
        category: "acessorios",
        price: 40.00,
        description: "",
        image: "../image/kitcarregador.jpg",
        badge: "Carregadores"
    },
    {
        id: 35,
        name: "Carregador Hrebos Liththing para iPhone homologado pela Anate",
        category: "acessorios",
        price: 40.00,
        description: "",
        image: "../image/kitiphone.jpg",
        badge: "Carregadores"
    },
    // Fones
    {
        id: 11,
        name: "Fone de ouvido bluetooth Alfa  preto Gold",
        category: "acessorios",
        price: 75.00,
        description: "",
        image: "/image/fonegold.jpg",
        badge: "Novo"
    },
    {
        id: 12,
        name: "Fone de ouvido esportivo bluetooth Alfa Gold",
        category: "acessorios",
        price: 97.00,
        description: "",
        image: "/image/gold.jpg",
        badge: "Popular"
    },
    {
        id: 13,
        name: "Fone de ouvido bluetooth Ultrapods Max",
        category: "acessorios",
        price: 45.00,
        description: "",
        image: "/image/foneultramax.jpg"
    },
    {
        id: 14,
        name: "Fone de ouvido bluetooth Redmi AirDots",
        category: "acessorios",
        price: 40.00,
        description: "",
        image: "/image/airdots.jpg",
        badge: "Oferta"
    },
    {
        id: 15,
        name: "Fone de ouvido bluetooth Redmi AirDots Pro com visor de bateria",
        category: "acessorios",
        price: 45.00,
        description: "",
        image: "/image/airdotspro.jpg",
        badge: "Oferta"
    },
    {
        id: 16,
        name: "Fone de ouvido bluetooth It Blue esportivo",
        category: "acessorios",
        price: 72.00,
        description: "",
        image: "/image/fonebt.jpg",
        badge: "Oferta"
    },
    {
        id: 17,
        name: "Fone de ouvido bluetooth Alfa Gold diversas cores preto, branco, rosa, azul ",
        category: "acessorios",
        price: 57.00,
        description: "",
        image: "/image/fonegoldpink.jpg",
        badge: "Oferta"
    },
    {
        id: 18,
        name: "Fone de ouvido bluetooth Headset PG Homologado ",
        category: "acessorios",
        price: 65.00,
        description: "",
        image: "../image/fone-dot.jpg",
        badge: "Fones"
    },
    {
        id: 19,
        name: "Fone de ouvido Gamer com fio 1.5 metros Inova",
        category: "acessorios",
        price: 120.00,
        description: "",
        image: "../image/fonegamer.jpg",
        badge: "Fones"
    },
    {
        id: 20,
        name: "Fone de ouvido bluetooth JBL Headset",
        category: "acessorios",
        price: 85.00,
        description: "",
        image: "../image/fonejbl.jpg",
        badge: "Fones"
    },
    {
        id: 21,
        name: "Fone de ouvido com fio 1,20 metros Lelong tipo P2",
        category: "acessorios",
        price: 25.00,
        description: "",
        image: "../image/fone_legong.jpg",
        badge: "Fones"
    },
    {
        id: 22,
        name: "Fone de ouvido Original Samsung Tipo P2 ",
        category: "acessorios",
        price: 40.00,
        description: "",
        image: "../image/fone_sansung.jpg",
        badge: "Fones"
    },
    {
        id: 23,
        name: "Fone de ouvido com fio 1,5 metros Hrebos tipo C",
        category: "acessorios",
        price: 20.00,
        description: "",
        image: "../image/fones-sport.jpg",
        badge: "Fones"
    },
    {
        id: 24,
        name: "Fone de ouvido com fio 1,20 metros Tomate Tipo Liththing para iPhone",
        category: "acessorios",
        price: 25.00,
        description: "",
        image: "../image/foneiphone.jpg",
        badge: "Fones"
    },
    {
        id: 25,
        name: "Fone de ouvido com fio 1,5 metros Kaidi tipo Liththing iPhone",
        category: "acessorios",
        price: 45.00,
        description: "",
        image: "../image/fone-kaidi.jpg",
        badge: "Fones"
    },
];

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentFilter = 'todos';

// DOM elements
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const productsGrid = document.getElementById('productsGrid');
const searchContainer = document.getElementById('searchContainer');
const searchInput = document.getElementById('searchInput');
const productModal = document.getElementById('productModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalBody = document.getElementById('modalBody');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    updateCartUI();
    setupEventListeners();
});

// Event listeners
function setupEventListeners() {
    // Search functionality
    searchInput.addEventListener('input', handleSearch);
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Header scroll effect
    window.addEventListener('scroll', handleScroll);
}

// Header scroll effect
function handleScroll() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'var(--white)';
        header.style.backdropFilter = 'none';
    }
}

// Search functionality
function toggleSearch() {
    searchContainer.classList.toggle('active');
    if (searchContainer.classList.contains('active')) {
        searchInput.focus();
    } else {
        searchInput.value = '';
        renderProducts();
    }
}

function handleSearch() {
    const query = searchInput.value.toLowerCase();
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );
    renderProducts(filteredProducts);
}

// Product rendering
function renderProducts(productsToRender = products) {
    const filteredProducts = currentFilter === 'todos' 
        ? productsToRender 
        : productsToRender.filter(product => product.category === currentFilter);

    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card fade-in-up" onclick="openProductModal(${product.id})">
            <div class="product-image">
                <img src="${product.image}" class="${product.image}"></img>
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            </div>
            <div class="product-info">
                <div class="product-category">${getCategoryName(product.category)}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">R$ ${product.price.toFixed(2).replace('.', ',')}</div>
                <div class="product-actions">
                    <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i> Adicionar
                    </button>
                    <button class="quick-view-btn" onclick="event.stopPropagation(); openProductModal(${product.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Product modal
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    modalBody.innerHTML = `
        <div class="modal-product">
            <div class="modal-product-image">
                <img src="${product.image}" class="${product.image}"></img>
            </div>
            <div class="modal-product-info">
                <div class="modal-product-category">${getCategoryName(product.category)}</div>
                <h2>${product.name}</h2>
                <div class="modal-product-price">R$ ${product.price.toFixed(2).replace('.', ',')}</div>
                <p class="modal-product-description">${product.description}</p>
                <div class="modal-product-actions">
                    <button class="modal-add-to-cart" onclick="addToCart(${product.id}); closeProductModal();">
                        <i class="fas fa-cart-plus"></i> Adicionar ao Carrinho
                    </button>
                </div>
            </div>
        </div>
    `;

    productModal.classList.add('active');
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    productModal.classList.remove('active');
    modalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Filter functionality
function filterProducts(category) {
    currentFilter = category;
    
    // Update filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    event.target.classList.add('active');
    
    renderProducts();
    
    // Scroll to products section
    document.getElementById('products').scrollIntoView({
        behavior: 'smooth'
    });
}

// Cart functionality
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartUI();
    saveCart();
    showNotification(`${product.name} adicionado ao carrinho!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    saveCart();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartUI();
        saveCart();
    }
}

function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Seu carrinho está vazio</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" class="${item.image}"></img>
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">R$ ${item.price.toFixed(2).replace('.', ',')}</div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Update cart total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2).replace('.', ',');
}

function toggleCart() {
    cartSidebar.classList.toggle('active');
    cartOverlay.classList.toggle('active');
    
    if (cartSidebar.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// WhatsApp checkout
function checkout() {
    if (cart.length === 0) {
        showNotification('Seu carrinho está vazio!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    let message = '🛒 *Pedido TechStyle*\n\n';
    
    cart.forEach(item => {
        message += `• ${item.name}\n`;
        message += `  Quantidade: ${item.quantity}\n`;
        message += `  Preço: R$ ${item.price.toFixed(2).replace('.', ',')}\n`;
        message += `  Subtotal: R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}\n\n`;
    });
    
    message += `💰 *Total: R$ ${total.toFixed(2).replace('.', ',')}*\n\n`;
    message += 'Gostaria de finalizar este pedido!';

    const whatsappNumber = '5511999999999'; // Substitua pelo seu número
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappURL, '_blank');
}

// Utility functions
function getCategoryName(category) {
    const categories = {
        'roupas': 'Roupas',
        'smartphones': 'Smartphones',
        'acessorios': 'Acessórios'
    };
    return categories[category] || category;
}

function scrollToProducts() {
    document.getElementById('products').scrollIntoView({
        behavior: 'smooth'
    });
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--primary-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--border-radius);
        box-shadow: var(--shadow);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Hide notification
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Mobile menu toggle
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Contact form
function sendMessage(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const name = formData.get('name') || form.querySelector('input[type="text"]').value;
    const email = formData.get('email') || form.querySelector('input[type="email"]').value;
    const message = formData.get('message') || form.querySelector('textarea').value;
    
    const whatsappMessage = `*Contato do Site TechStyle*\n\n*Nome:* ${name}\n*Email:* ${email}\n*Mensagem:* ${message}`;
    const whatsappNumber = '5511999999999'; // Substitua pelo seu número
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    
    window.open(whatsappURL, '_blank');
    form.reset();
    showNotification('Mensagem enviada! Redirecionando para o WhatsApp...');
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = document.querySelectorAll('.category-card, .product-card, .feature, .stats-card');
    elementsToAnimate.forEach(el => observer.observe(el));
});



