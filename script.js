/* =====================================================
   DIVINE KRISHNA - MAIN JAVASCRIPT FILE
   ===================================================== */

// =====================================================
// 📸 PRODUCT DATA - REPLACE IMAGES WITH YOUR OWN URLs
// Add multiple images in the 'images' array for gallery view
// =====================================================
const products = [
    { 
        id: 1, 
        name: "Krishna with Flute Idol", 
        category: "idols", 
        price: 2499, 
        image: "https://images.unsplash.com/photo-1618763426106-f59ff8ff0e59?w=400&h=400&fit=crop",
        // 👇 ADD MULTIPLE IMAGES FOR GALLERY VIEW (different angles)
        images: [
            "https://images.unsplash.com/photo-1618763426106-f59ff8ff0e59?w=800&h=800&fit=crop",
            "https://images.unsplash.com/photo-1609941775891-ee0d0bb68861?w=800&h=800&fit=crop",
            "https://images.unsplash.com/photo-1567591370504-80c5c6a23e81?w=800&h=800&fit=crop"
        ],
        badge: "Bestseller", 
        description: "Handcrafted brass idol with antique finish. This beautiful murti is made by skilled artisans using traditional techniques passed down through generations. Perfect for your home temple or as a divine gift." 
    },
    { 
        id: 2, 
        name: "Radha Krishna Painting", 
        category: "paintings", 
        price: 3999, 
        image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&h=400&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&h=800&fit=crop",
            "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800&h=800&fit=crop",
            "https://images.unsplash.com/photo-1549289524-06cf8837ace5?w=800&h=800&fit=crop"
        ],
        badge: "New", 
        description: "Oil on canvas, traditional Pichwai style. Hand-painted with natural colors and intricate details depicting the divine love of Radha and Krishna." 
    },
    { 
        id: 3, 
        name: "Peacock Feather Earrings", 
        category: "jewelry", 
        price: 899, 
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=800&fit=crop",
            "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&h=800&fit=crop",
            "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&h=800&fit=crop"
        ],
        badge: "", 
        description: "Sterling silver with enamel work. Beautiful peacock feather inspired design that represents Lord Krishna's divine presence." 
    },
    { 
        id: 4, 
        name: "Krishna Wall Hanging", 
        category: "decor", 
        price: 1499, 
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=400&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=800&fit=crop",
            "https://images.unsplash.com/photo-1604076913837-52ab5629fba9?w=800&h=800&fit=crop",
            "https://images.unsplash.com/photo-1602523961358-f9f03dd557db?w=800&h=800&fit=crop"
        ],
        badge: "Popular", 
        description: "Wooden carved decorative piece with intricate patterns. Perfect for living room or pooja room entrance." 
    },
    { 
        id: 5, 
        name: "Brass Puja Thali Set", 
        category: "puja", 
        price: 1999, 
        image: "https://images.unsplash.com/photo-1609941775891-ee0d0bb68861?w=400&h=400&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1609941775891-ee0d0bb68861?w=800&h=800&fit=crop",
            "https://images.unsplash.com/photo-1600618528240-fb9fc964b853?w=800&h=800&fit=crop",
            "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=800&h=800&fit=crop"
        ],
        badge: "", 
        description: "Complete 7-piece puja set including thali, diya, bell, incense holder, and more. Essential for daily worship." 
    },
    { 
        id: 6, 
        name: "Baby Krishna Idol", 
        category: "idols", 
        price: 1799, 
        image: "https://images.unsplash.com/photo-1567591370504-80c5c6a23e81?w=400&h=400&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1567591370504-80c5c6a23e81?w=800&h=800&fit=crop",
            "https://images.unsplash.com/photo-1618763426106-f59ff8ff0e59?w=800&h=800&fit=crop",
            "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=800&h=800&fit=crop"
        ],
        badge: "Cute", 
        description: "Adorable Laddu Gopal murti crafted with love. Comes with changeable dress and accessories." 
    },
    { 
        id: 7, 
        name: "Govardhan Leela Painting", 
        category: "paintings", 
        price: 5499, 
        image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=400&h=400&fit=crop",
        badge: "", 
        description: "Large canvas depicting divine scene" 
    },
    { 
        id: 8, 
        name: "Tulsi Mala Necklace", 
        category: "jewelry", 
        price: 599, 
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&h=400&fit=crop",
        badge: "Sacred", 
        description: "Original Tulsi beads, hand-knotted" 
    },
    { 
        id: 9, 
        name: "Peacock Showpiece", 
        category: "decor", 
        price: 2299, 
        image: "https://images.unsplash.com/photo-1604076913837-52ab5629fba9?w=400&h=400&fit=crop",
        badge: "Elegant", 
        description: "Meenakari work on metal" 
    },
    { 
        id: 10, 
        name: "Incense Holder Set", 
        category: "puja", 
        price: 799, 
        image: "https://images.unsplash.com/photo-1600618528240-fb9fc964b853?w=400&h=400&fit=crop",
        badge: "", 
        description: "Handcrafted wooden holders" 
    },
    { 
        id: 11, 
        name: "Dancing Krishna Statue", 
        category: "idols", 
        price: 3499, 
        image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=400&h=400&fit=crop",
        badge: "Artistic", 
        description: "Bronze sculpture with gold plating" 
    },
    { 
        id: 12, 
        name: "Butter Stealing Krishna", 
        category: "paintings", 
        price: 2999, 
        image: "https://images.unsplash.com/photo-1549289524-06cf8837ace5?w=400&h=400&fit=crop",
        badge: "Charming", 
        description: "Watercolor on handmade paper" 
    },
    { 
        id: 13, 
        name: "Krishna Pendant", 
        category: "jewelry", 
        price: 1299, 
        image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=400&h=400&fit=crop",
        badge: "Divine", 
        description: "Gold-plated with crystal stones" 
    },
    { 
        id: 14, 
        name: "Lotus Candle Holder", 
        category: "decor", 
        price: 999, 
        image: "https://images.unsplash.com/photo-1602523961358-f9f03dd557db?w=400&h=400&fit=crop",
        badge: "", 
        description: "Brass lotus design" 
    },
    { 
        id: 15, 
        name: "Panchamrit Bowl Set", 
        category: "puja", 
        price: 1599, 
        image: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=400&h=400&fit=crop",
        badge: "Traditional", 
        description: "Silver-coated brass bowls" 
    },
    { 
        id: 16, 
        name: "Makhan Chor Murti", 
        category: "idols", 
        price: 2199, 
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=400&fit=crop",
        badge: "Adorable", 
        description: "Marble idol with vibrant colors" 
    },
];

// =====================================================
// 🎬 VIDEO DATA - REPLACE WITH YOUR OWN YOUTUBE VIDEOS
// =====================================================
const videos = [
    {
        id: 1,
        title: "Making of Krishna Idol - Complete Process",
        category: "making",
        youtubeId: "dQw4w9WgXcQ",
        duration: "15:32",
        views: "12.5K",
        description: "Watch how we handcraft beautiful Krishna idols with love and devotion"
    },
    {
        id: 2,
        title: "Radha Krishna Painting - Time Lapse",
        category: "making",
        youtubeId: "dQw4w9WgXcQ",
        duration: "08:45",
        views: "8.2K",
        description: "Traditional Pichwai style painting creation from start to finish"
    },
    {
        id: 3,
        title: "New Collection - Divine Idols 2024",
        category: "showcase",
        youtubeId: "dQw4w9WgXcQ",
        duration: "05:20",
        views: "25.1K",
        description: "Explore our latest collection of handcrafted divine idols"
    },
    {
        id: 4,
        title: "Peacock Jewelry Collection Showcase",
        category: "showcase",
        youtubeId: "dQw4w9WgXcQ",
        duration: "04:15",
        views: "15.3K",
        description: "Beautiful handmade jewelry inspired by Krishna's peacock feather"
    },
    {
        id: 5,
        title: "Hare Krishna Maha Mantra - 1 Hour",
        category: "bhajans",
        youtubeId: "dQw4w9WgXcQ",
        duration: "1:00:00",
        views: "150K",
        description: "Divine chanting for meditation and spiritual peace"
    },
    {
        id: 6,
        title: "Achyutam Keshavam - Bhajan",
        category: "bhajans",
        youtubeId: "dQw4w9WgXcQ",
        duration: "06:30",
        views: "85.2K",
        description: "Beautiful morning bhajan dedicated to Lord Krishna"
    },
    {
        id: 7,
        title: "Krishna Leela - Butter Stealing Story",
        category: "stories",
        youtubeId: "dQw4w9WgXcQ",
        duration: "12:18",
        views: "45.6K",
        description: "The divine story of Makhan Chor - baby Krishna stealing butter"
    },
    {
        id: 8,
        title: "Govardhan Puja - The Sacred Story",
        category: "stories",
        youtubeId: "dQw4w9WgXcQ",
        duration: "18:45",
        views: "32.1K",
        description: "How Lord Krishna lifted Govardhan Hill to protect villagers"
    },
    {
        id: 9,
        title: "Brass Puja Thali Making Process",
        category: "making",
        youtubeId: "dQw4w9WgXcQ",
        duration: "10:22",
        views: "5.8K",
        description: "Traditional brass crafting techniques for puja items"
    },
];

// =====================================================
// WHATSAPP CONFIGURATION
// =====================================================
const WHATSAPP_NUMBER = '919321896648'; // Replace with your WhatsApp number

// =====================================================
// DOM ELEMENTS
// =====================================================
const productsGrid = document.getElementById('productsGrid');
const categoryTabs = document.getElementById('categoryTabs');
const videosGrid = document.getElementById('videosGrid');
const videoTabs = document.getElementById('videoTabs');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const contactForm = document.getElementById('contactForm');

// =====================================================
// RENDER PRODUCTS
// =====================================================
function renderProducts(category = 'all') {
    if (!productsGrid) return;
    
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);

    productsGrid.innerHTML = filteredProducts.map((product, index) => `
        <div class="product-card fade-in" style="animation-delay: ${index * 0.05}s">
            <div class="product-image relative cursor-pointer" onclick="openProductModal(${product.id})">
                <img 
                    src="${product.image}" 
                    alt="${product.name}" 
                    class="w-full h-full object-cover"
                    onerror="this.onerror=null; this.src=''; this.parentElement.innerHTML='<div class=\\'flex items-center justify-center h-full\\'><i class=\\'fas fa-image text-5xl text-gray-600\\'></i></div>';"
                >
                ${product.badge ? `<span class="absolute top-3 right-3 px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-indigo-900 text-xs font-bold rounded-full shadow-lg">${product.badge}</span>` : ''}
                <div class="absolute inset-0 bg-black/0 hover:bg-black/30 transition-all duration-300 flex items-center justify-center opacity-0 hover:opacity-100">
                    <div class="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center">
                        <i class="fas fa-search-plus text-indigo-900 text-xl"></i>
                    </div>
                </div>
            </div>
            <div class="p-5">
                <h3 class="text-lg font-semibold text-white mb-2 cursor-pointer hover:text-yellow-400 transition-colors" onclick="openProductModal(${product.id})">${product.name}</h3>
                <p class="text-gray-400 text-sm mb-4 line-clamp-2">${product.description}</p>
                <div class="flex items-center justify-between">
                    <span class="text-xl font-bold gold-gradient">₹${product.price.toLocaleString()}</span>
                    <button onclick="event.stopPropagation(); enquireProduct(${product.id})" class="btn-whatsapp text-sm">
                        <i class="fab fa-whatsapp"></i> Enquire
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// =====================================================
// RENDER VIDEOS
// =====================================================
function renderVideos(category = 'all') {
    if (!videosGrid) return;
    
    const filteredVideos = category === 'all' 
        ? videos 
        : videos.filter(v => v.category === category);

    videosGrid.innerHTML = filteredVideos.map((video, index) => `
        <div class="video-card fade-in" style="animation-delay: ${index * 0.1}s">
            <div class="relative cursor-pointer group" onclick="playVideo('${video.youtubeId}', '${video.title.replace(/'/g, "\\'")}')">
                <img 
                    src="https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg" 
                    alt="${video.title}"
                    class="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                    onerror="this.src='https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg'"
                >
                <div class="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                    <div class="play-btn">
                        <i class="fas fa-play text-2xl text-indigo-900 ml-1"></i>
                    </div>
                </div>
                <span class="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                    ${video.duration}
                </span>
                <span class="absolute top-2 left-2 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs px-2 py-1 rounded-full">
                    <i class="fab fa-youtube mr-1"></i>YouTube
                </span>
            </div>
            <div class="p-5">
                <h3 class="text-lg font-semibold text-white mb-2 line-clamp-2 hover:text-yellow-400 transition-colors cursor-pointer" onclick="playVideo('${video.youtubeId}', '${video.title.replace(/'/g, "\\'")}')">${video.title}</h3>
                <p class="text-gray-400 text-sm mb-3 line-clamp-2">${video.description}</p>
                <div class="flex items-center justify-between text-sm">
                    <span class="text-gray-500">
                        <i class="fas fa-eye mr-1"></i>${video.views} views
                    </span>
                    <button onclick="shareVideo('${video.youtubeId}', '${video.title.replace(/'/g, "\\'")}')" class="text-yellow-400 hover:text-yellow-300 transition-colors">
                        <i class="fas fa-share-alt mr-1"></i>Share
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// =====================================================
// PRODUCT TAB CLICK HANDLER
// =====================================================
if (categoryTabs) {
    categoryTabs.addEventListener('click', (e) => {
        const btn = e.target.closest('.tab-btn');
        if (!btn) return;

        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.dataset.category;
        renderProducts(category);
    });
}

// =====================================================
// VIDEO TAB CLICK HANDLER
// =====================================================
if (videoTabs) {
    videoTabs.addEventListener('click', (e) => {
        const btn = e.target.closest('.video-tab-btn');
        if (!btn) return;

        document.querySelectorAll('.video-tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.dataset.category;
        renderVideos(category);
    });
}

// =====================================================
// MOBILE MENU TOGGLE
// =====================================================
if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
}

// =====================================================
// WHATSAPP PRODUCT ENQUIRY
// =====================================================
function enquireProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const whatsappMessage = `🙏 *Product Enquiry from Little Krishna Closet*

*Product:* ${product.name}
*Price:* ₹${product.price.toLocaleString()}
*Category:* ${product.category.charAt(0).toUpperCase() + product.category.slice(1)}

Hi, I'm interested in this product. Please share more details about availability, shipping, and payment options.

---
_Hare Krishna! 🙏_`;

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
    
    showNotification(`${product.name}`, 'Opening WhatsApp for enquiry...');
    
    setTimeout(() => {
        window.open(whatsappURL, '_blank');
    }, 500);
}

// =====================================================
// CONTACT FORM HANDLER
// =====================================================
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('customerName')?.value || '';
        const phone = document.getElementById('customerPhone')?.value || '';
        const interest = document.getElementById('productInterest')?.value || 'General Enquiry';
        const message = document.getElementById('customerMessage')?.value || '';
        
        const whatsappMessage = `🙏 *New Enquiry from Little Krishna Closet Website*

*Name:* ${name}
*Phone:* ${phone}
*Interest:* ${interest}

*Message:*
${message}

---
_Hare Krishna! 🙏_`;

        const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
        
        showNotification('Opening WhatsApp...', 'Redirecting you to send your enquiry 🙏');
        
        setTimeout(() => {
            window.open(whatsappURL, '_blank');
        }, 500);

        contactForm.reset();
    });
}

// =====================================================
// PLAY VIDEO IN MODAL
// =====================================================
function playVideo(youtubeId, title) {
    const modal = document.createElement('div');
    modal.className = 'video-modal';
    modal.id = 'videoModal';
    modal.innerHTML = `
        <div class="relative w-full max-w-4xl px-4">
            <button onclick="closeVideoModal()" class="absolute -top-12 right-4 text-white text-xl hover:text-yellow-400 transition-colors">
                <i class="fas fa-times mr-2"></i>Close
            </button>
            <div class="video-modal-content">
                <div class="aspect-video">
                    <iframe 
                        width="100%" 
                        height="100%" 
                        src="https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0" 
                        title="${title}"
                        frameborder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowfullscreen
                        class="w-full h-full"
                    ></iframe>
                </div>
                <div class="p-4 border-t border-yellow-400/20">
                    <h3 class="text-white font-semibold">${title}</h3>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    // Close on backdrop click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeVideoModal();
    });

    // Close on Escape key
    document.addEventListener('keydown', function escHandler(e) {
        if (e.key === 'Escape') {
            closeVideoModal();
            document.removeEventListener('keydown', escHandler);
        }
    });
}

// =====================================================
// CLOSE VIDEO MODAL
// =====================================================
function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = '';
    }
}

// =====================================================
// SHARE VIDEO VIA WHATSAPP
// =====================================================
function shareVideo(youtubeId, title) {
    const videoUrl = `https://www.youtube.com/watch?v=${youtubeId}`;
    const message = `🙏 Check out this divine video from Little Krishna Closet!\n\n*${title}*\n\n${videoUrl}\n\n_Hare Krishna! 🙏_`;
    const whatsappURL = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
}

// =====================================================
// SHOW NOTIFICATION TOAST
// =====================================================
function showNotification(title, message) {
    const notification = document.createElement('div');
    notification.className = 'notification-toast';
    notification.innerHTML = `
        <i class="fab fa-whatsapp text-2xl"></i>
        <div>
            <p class="font-semibold">${title}</p>
            <p class="text-sm opacity-90">${message}</p>
        </div>
    `;
    document.body.appendChild(notification);

    setTimeout(() => notification.classList.add('show'), 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// =====================================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// =====================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// =====================================================
// SCROLL ANIMATION OBSERVER
// =====================================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// =====================================================
// PRODUCT MODAL WITH IMAGE GALLERY
// =====================================================
let currentProductImages = [];
let currentImageIndex = 0;

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Get images array or use single image as fallback
    currentProductImages = product.images && product.images.length > 0 
        ? product.images 
        : [product.image];
    currentImageIndex = 0;
    
    const modal = document.createElement('div');
    modal.className = 'product-modal';
    modal.id = 'productModal';
    modal.innerHTML = `
        <div class="product-modal-overlay" onclick="closeProductModal()"></div>
        <div class="product-modal-content">
            <button class="product-modal-close" onclick="closeProductModal()">
                <i class="fas fa-times"></i>
            </button>
            
            <div class="product-modal-body">
                <!-- Image Gallery Section -->
                <div class="product-gallery">
                    <div class="gallery-main">
                        <img id="galleryMainImage" src="${currentProductImages[0]}" alt="${product.name}">
                        
                        ${currentProductImages.length > 1 ? `
                            <button class="gallery-nav gallery-prev" onclick="changeImage(-1)">
                                <i class="fas fa-chevron-left"></i>
                            </button>
                            <button class="gallery-nav gallery-next" onclick="changeImage(1)">
                                <i class="fas fa-chevron-right"></i>
                            </button>
                        ` : ''}
                        
                        <div class="gallery-counter">
                            <span id="currentImageNum">1</span> / ${currentProductImages.length}
                        </div>
                    </div>
                    
                    ${currentProductImages.length > 1 ? `
                        <div class="gallery-thumbnails">
                            ${currentProductImages.map((img, index) => `
                                <div class="gallery-thumb ${index === 0 ? 'active' : ''}" onclick="goToImage(${index})">
                                    <img src="${img}" alt="View ${index + 1}">
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
                
                <!-- Product Info Section -->
                <div class="product-modal-info">
                    <span class="product-modal-category">
                        <i class="fas fa-tag mr-2"></i>${product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                    </span>
                    ${product.badge ? `<span class="product-modal-badge">${product.badge}</span>` : ''}
                    
                    <h2 class="product-modal-title">${product.name}</h2>
                    
                    <p class="product-modal-price">₹${product.price.toLocaleString()}</p>
                    
                    <p class="product-modal-description">${product.description}</p>
                    
                    <div class="product-modal-features">
                        <div class="feature-item">
                            <i class="fas fa-check-circle"></i>
                            <span>100% Handmade</span>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-check-circle"></i>
                            <span>Premium Quality</span>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-check-circle"></i>
                            <span>Secure Packaging</span>
                        </div>
                        <div class="feature-item">
                            <i class="fas fa-check-circle"></i>
                            <span>Pan India Delivery</span>
                        </div>
                    </div>
                    
                    <button class="product-modal-enquire" onclick="enquireProduct(${product.id}); closeProductModal();">
                        <i class="fab fa-whatsapp"></i> Enquire on WhatsApp
                    </button>
                    
                    <p class="product-modal-note">
                        <i class="fas fa-info-circle mr-1"></i>
                        Click to enquire for availability, pricing, and shipping details
                    </p>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Animate in
    setTimeout(() => modal.classList.add('show'), 10);
    
    // Keyboard navigation
    document.addEventListener('keydown', handleModalKeyboard);
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = '';
        }, 300);
    }
    document.removeEventListener('keydown', handleModalKeyboard);
}

function changeImage(direction) {
    currentImageIndex += direction;
    
    if (currentImageIndex >= currentProductImages.length) {
        currentImageIndex = 0;
    } else if (currentImageIndex < 0) {
        currentImageIndex = currentProductImages.length - 1;
    }
    
    updateGalleryImage();
}

function goToImage(index) {
    currentImageIndex = index;
    updateGalleryImage();
}

function updateGalleryImage() {
    const mainImage = document.getElementById('galleryMainImage');
    const counter = document.getElementById('currentImageNum');
    const thumbnails = document.querySelectorAll('.gallery-thumb');
    
    if (mainImage) {
        mainImage.style.opacity = '0';
        setTimeout(() => {
            mainImage.src = currentProductImages[currentImageIndex];
            mainImage.style.opacity = '1';
        }, 150);
    }
    
    if (counter) {
        counter.textContent = currentImageIndex + 1;
    }
    
    thumbnails.forEach((thumb, index) => {
        thumb.classList.toggle('active', index === currentImageIndex);
    });
}

function handleModalKeyboard(e) {
    if (e.key === 'Escape') {
        closeProductModal();
    } else if (e.key === 'ArrowLeft') {
        changeImage(-1);
    } else if (e.key === 'ArrowRight') {
        changeImage(1);
    }
}

// =====================================================
// INITIALIZE ON DOM LOAD
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderVideos();
});
