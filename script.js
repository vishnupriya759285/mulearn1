/**
 * 🖼️ Image Gallery - JavaScript Implementation
 * Demonstrates: Loops, Functions, Conditionals, Events, and JS Building Blocks
 */

// ============================================
// 📦 DATA: Image Gallery Data Array
// ============================================
const galleryImages = [
    {
        id: 1,
        title: "Mountain Sunrise",
        description: "Beautiful sunrise over misty mountains with golden light breaking through clouds.",
        category: "nature",
        url: "https://picsum.photos/seed/mountain1/800/600"
    },
    {
        id: 2,
        title: "Tropical Beach",
        description: "Crystal clear waters and white sandy beach under palm trees.",
        category: "nature",
        url: "https://picsum.photos/seed/beach1/800/600"
    },
    {
        id: 3,
        title: "Majestic Lion",
        description: "A powerful lion resting in the African savanna at golden hour.",
        category: "animals",
        url: "https://picsum.photos/seed/lion1/800/600"
    },
    {
        id: 4,
        title: "Colorful Parrot",
        description: "Vibrant macaw parrot with stunning red, blue, and yellow feathers.",
        category: "animals",
        url: "https://picsum.photos/seed/parrot1/800/600"
    },
    {
        id: 5,
        title: "Modern Skyscraper",
        description: "Sleek glass skyscraper reflecting clouds against blue sky.",
        category: "architecture",
        url: "https://picsum.photos/seed/building1/800/600"
    },
    {
        id: 6,
        title: "Ancient Temple",
        description: "Historic temple with intricate carvings and traditional architecture.",
        category: "architecture",
        url: "https://picsum.photos/seed/temple1/800/600"
    },
    {
        id: 7,
        title: "Paris Eiffel Tower",
        description: "Iconic Eiffel Tower illuminated at night with city lights.",
        category: "travel",
        url: "https://picsum.photos/seed/paris1/800/600"
    },
    {
        id: 8,
        title: "Tokyo Streets",
        description: "Bustling streets of Tokyo with neon lights and crowds.",
        category: "travel",
        url: "https://picsum.photos/seed/tokyo1/800/600"
    },
    {
        id: 9,
        title: "Forest Waterfall",
        description: "Cascading waterfall surrounded by lush green forest.",
        category: "nature",
        url: "https://picsum.photos/seed/waterfall1/800/600"
    },
    {
        id: 10,
        title: "Playful Dolphins",
        description: "Pod of dolphins jumping through ocean waves at sunset.",
        category: "animals",
        url: "https://picsum.photos/seed/dolphin1/800/600"
    },
    {
        id: 11,
        title: "Gothic Cathedral",
        description: "Magnificent gothic cathedral with stunning stained glass windows.",
        category: "architecture",
        url: "https://picsum.photos/seed/cathedral1/800/600"
    },
    {
        id: 12,
        title: "New York Skyline",
        description: "Panoramic view of Manhattan skyline during sunset.",
        category: "travel",
        url: "https://picsum.photos/seed/newyork1/800/600"
    },
    {
        id: 13,
        title: "Cherry Blossoms",
        description: "Beautiful cherry blossom trees in full bloom during spring.",
        category: "nature",
        url: "https://picsum.photos/seed/cherry1/800/600"
    },
    {
        id: 14,
        title: "Curious Fox",
        description: "Red fox with fluffy tail exploring a snowy forest.",
        category: "animals",
        url: "https://picsum.photos/seed/fox1/800/600"
    },
    {
        id: 15,
        title: "Santorini Greece",
        description: "White-washed buildings with blue domes overlooking the Aegean Sea.",
        category: "travel",
        url: "https://picsum.photos/seed/santorini1/800/600"
    },
    {
        id: 16,
        title: "Desert Dunes",
        description: "Golden sand dunes stretching to the horizon under clear blue sky.",
        category: "nature",
        url: "https://picsum.photos/seed/desert1/800/600"
    }
];

// ============================================
// 🎯 DOM ELEMENTS: Selecting Elements
// ============================================
const galleryGrid = document.getElementById('galleryGrid');
const filterButtons = document.getElementById('filterButtons');
const searchInput = document.getElementById('searchInput');
const noResults = document.getElementById('noResults');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxDescription = document.getElementById('lightboxDescription');
const lightboxCategory = document.getElementById('lightboxCategory');
const lightboxClose = document.getElementById('lightboxClose');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const totalImagesEl = document.getElementById('totalImages');
const displayedImagesEl = document.getElementById('displayedImages');
const categoriesCountEl = document.getElementById('categoriesCount');

// ============================================
// 📊 STATE: Application State Variables
// ============================================
let currentFilter = 'all';
let currentSearchTerm = '';
let currentImageIndex = 0;
let filteredImages = [...galleryImages];

// ============================================
// 🔧 FUNCTIONS: Core Gallery Functions
// ============================================

/**
 * Function to create a single gallery item HTML element
 * Demonstrates: Template literals, DOM creation
 * @param {Object} image - Image object with properties
 * @param {number} index - Index for animation delay
 * @returns {HTMLElement} - Gallery item element
 */
function createGalleryItem(image, index) {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.dataset.id = image.id;
    item.dataset.category = image.category;
    item.style.animationDelay = `${index * 0.1}s`;

    // Using template literals for HTML structure
    item.innerHTML = `
        <img src="${image.url}" alt="${image.title}" loading="lazy">
        <div class="gallery-item-overlay">
            <h3 class="gallery-item-title">${image.title}</h3>
            <span class="gallery-item-category">${getCategoryEmoji(image.category)} ${image.category}</span>
        </div>
    `;

    return item;
}

/**
 * Function to get emoji for category
 * Demonstrates: Switch statement (conditional)
 * @param {string} category - Category name
 * @returns {string} - Emoji for the category
 */
function getCategoryEmoji(category) {
    switch (category) {
        case 'nature':
            return '🌿';
        case 'animals':
            return '🐾';
        case 'architecture':
            return '🏛️';
        case 'travel':
            return '✈️';
        default:
            return '📷';
    }
}

/**
 * Function to filter images based on category and search term
 * Demonstrates: Array filter method, conditionals, logical operators
 * @returns {Array} - Filtered array of images
 */
function filterImages() {
    return galleryImages.filter(image => {
        // Check category condition
        const matchesCategory = currentFilter === 'all' || image.category === currentFilter;
        
        // Check search term condition (case-insensitive)
        const searchLower = currentSearchTerm.toLowerCase();
        const matchesSearch = currentSearchTerm === '' || 
            image.title.toLowerCase().includes(searchLower) ||
            image.description.toLowerCase().includes(searchLower);
        
        // Both conditions must be true (AND logic)
        return matchesCategory && matchesSearch;
    });
}

/**
 * Function to render the gallery
 * Demonstrates: Loops (forEach), DOM manipulation
 */
function renderGallery() {
    // Clear existing gallery
    galleryGrid.innerHTML = '';
    
    // Get filtered images
    filteredImages = filterImages();
    
    // Conditional: Show/hide no results message
    if (filteredImages.length === 0) {
        noResults.classList.add('show');
    } else {
        noResults.classList.remove('show');
        
        // Loop through filtered images and create gallery items
        filteredImages.forEach((image, index) => {
            const galleryItem = createGalleryItem(image, index);
            galleryGrid.appendChild(galleryItem);
        });
    }
    
    // Update statistics
    updateStats();
}

/**
 * Function to update gallery statistics
 * Demonstrates: Accessing object properties, Set for unique values
 */
function updateStats() {
    // Total images count
    totalImagesEl.textContent = galleryImages.length;
    
    // Currently displayed images
    displayedImagesEl.textContent = filteredImages.length;
    
    // Unique categories count using Set
    const categories = new Set();
    for (let i = 0; i < galleryImages.length; i++) {
        categories.add(galleryImages[i].category);
    }
    categoriesCountEl.textContent = categories.size;
}

/**
 * Function to open lightbox with specific image
 * Demonstrates: Array indexOf, updating DOM
 * @param {number} imageId - ID of the image to display
 */
function openLightbox(imageId) {
    // Find image index using loop
    for (let i = 0; i < filteredImages.length; i++) {
        if (filteredImages[i].id === imageId) {
            currentImageIndex = i;
            break;
        }
    }
    
    updateLightboxContent();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

/**
 * Function to close lightbox
 */
function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
}

/**
 * Function to update lightbox content
 * Demonstrates: Accessing array by index
 */
function updateLightboxContent() {
    const image = filteredImages[currentImageIndex];
    
    if (image) {
        lightboxImage.src = image.url;
        lightboxImage.alt = image.title;
        lightboxTitle.textContent = image.title;
        lightboxDescription.textContent = image.description;
        lightboxCategory.textContent = `${getCategoryEmoji(image.category)} ${image.category}`;
    }
}

/**
 * Function to navigate to next image
 * Demonstrates: Modulo operator for circular navigation
 */
function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
    updateLightboxContent();
}

/**
 * Function to navigate to previous image
 * Demonstrates: Modulo operator with negative handling
 */
function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
    updateLightboxContent();
}

/**
 * Function to handle filter button click
 * Demonstrates: Event handling, classList manipulation
 * @param {Event} event - Click event
 */
function handleFilterClick(event) {
    // Check if clicked element is a filter button
    if (event.target.classList.contains('filter-btn')) {
        // Remove active class from all buttons using loop
        const buttons = filterButtons.querySelectorAll('.filter-btn');
        for (let i = 0; i < buttons.length; i++) {
            buttons[i].classList.remove('active');
        }
        
        // Add active class to clicked button
        event.target.classList.add('active');
        
        // Update current filter
        currentFilter = event.target.dataset.category;
        
        // Re-render gallery
        renderGallery();
    }
}

/**
 * Debounce function for search optimization
 * Demonstrates: Higher-order functions, closures, setTimeout
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} - Debounced function
 */
function debounce(func, delay) {
    let timeoutId;
    
    return function(...args) {
        // Clear previous timeout
        if (timeoutId) {
            clearTimeout(timeoutId);
        }
        
        // Set new timeout
        timeoutId = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
}

/**
 * Function to handle search input
 * @param {Event} event - Input event
 */
function handleSearch(event) {
    currentSearchTerm = event.target.value.trim();
    renderGallery();
}

// ============================================
// 🎧 EVENT LISTENERS: Setting Up Events
// ============================================

// Filter buttons click event (Event Delegation)
filterButtons.addEventListener('click', handleFilterClick);

// Search input with debounce
const debouncedSearch = debounce(handleSearch, 300);
searchInput.addEventListener('input', debouncedSearch);

// Gallery item click event (Event Delegation)
galleryGrid.addEventListener('click', function(event) {
    // Find the gallery item that was clicked
    const galleryItem = event.target.closest('.gallery-item');
    
    if (galleryItem) {
        const imageId = parseInt(galleryItem.dataset.id, 10);
        openLightbox(imageId);
    }
});

// Lightbox close button
lightboxClose.addEventListener('click', closeLightbox);

// Lightbox navigation buttons
nextBtn.addEventListener('click', nextImage);
prevBtn.addEventListener('click', prevImage);

// Lightbox click outside to close
lightbox.addEventListener('click', function(event) {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation
document.addEventListener('keydown', function(event) {
    // Only handle keys when lightbox is open
    if (lightbox.classList.contains('active')) {
        switch (event.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowRight':
                nextImage();
                break;
            case 'ArrowLeft':
                prevImage();
                break;
        }
    }
});

// ============================================
// 🚀 INITIALIZATION: Start the Application
// ============================================

/**
 * Initialize the gallery application
 * Demonstrates: IIFE pattern (Immediately Invoked Function Expression)
 */
(function init() {
    console.log('🖼️ Image Gallery Initialized!');
    console.log(`📷 Total Images: ${galleryImages.length}`);
    
    // Render initial gallery
    renderGallery();
    
    // Log categories using for...of loop
    const categories = new Set(galleryImages.map(img => img.category));
    console.log('📁 Categories:');
    for (const category of categories) {
        console.log(`   - ${getCategoryEmoji(category)} ${category}`);
    }
})();
