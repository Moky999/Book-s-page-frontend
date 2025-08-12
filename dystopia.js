// Book data for modal (add descriptions and colors)
const books = [
    {
        title: 'Divergent',
        author: 'Veronica Roth',
        price: '£250',
        image: 'Dystopia images/Divergent.jpeg',
        description: 'A thrilling dystopian novel set in a divided society where choices define your fate.',
        color: 'rgba(25, 25, 35, 0.65)' // Dark blue-gray to match the cover
    },
    {
        title: 'Insurgent',
        author: 'Veronica Roth',
        price: '£250',
        image: 'Dystopia images/Insurgent.jpg',
        description: 'The second book in the Divergent series, where rebellion and secrets threaten the factions.',
        color: 'rgba(157, 180, 100, 0.65)' // Warm brown/beige to match the cover
    },
    {
        title: 'Allegiant',
        author: 'Veronica Roth',
        price: '£250',
        image: 'Dystopia images/Allegiant.jpg',
        description: 'The explosive conclusion to the Divergent trilogy, revealing the truth behind the factions.',
        color: 'rgba(188, 101, 79, 0.56)' // Reddish-orange to match the cover
    },
    {
        title: 'Legend',
        author: 'Marie Lu',
        price: '£300',
        image: 'Dystopia images/Legend.jpg',
        description: 'A gripping story of two teens from different worlds in a militarized future America.',
        color: 'rgba(47, 50, 30, 0.65)' // Dark blue to match the cover
    },
    {
        title: 'Prodigy',
        author: 'Marie Lu',
        price: '£300',
        image: 'Dystopia images/Prodigy.jpg',
        description: 'The second book in the Legend series, where loyalty and love are put to the test.',
        color: 'rgba(80, 120, 160, 0.65)' // Blue to match the cover
    },
    {
        title: 'Champion',
        author: 'Marie Lu',
        price: '£300',
        image: 'Dystopia images/Champion.jpg',
        description: 'The thrilling finale of the Legend trilogy, where the fate of a nation hangs in the balance.',
        color: 'rgba(120, 40, 40, 0.65)' // Dark red to match the cover
    },
    {
        title: 'Rebel',
        author: 'Marie Lu',
        price: '£300',
        image: 'Dystopia images/Rebel.jpg',
        description: 'A return to the world of Legend, with new challenges and old enemies.',
        color: 'rgba(69, 60, 120, 0.65)' // Blue-gray to match the cover
    },
    {
        title: 'Red Rising',
        author: 'Pierce Brown',
        price: '£350',
        image: 'Dystopia images/Red Rising.jpg',
        description: 'A gripping sci-fi dystopian novel about Darrow, a lowborn "Red" who infiltrates the elite ruling class to spark a revolution and avenge his people.',
        color: 'rgba(140, 20, 20, 0.65)' // Deep red to match the cover
    },
    {
        title: 'Golden Son',
        author: 'Pierce Brown',
        price: '£350',
        image: 'Dystopia images/Golden Sun.jpg',
        description: 'Golden Son is a high-stakes sci-fi thriller where loyalty and ambition collide. As civil war looms, Darrow must outwit powerful enemies and face devastating betrayals to ignite a revolution that could shatter the empire or destroy him.',
        color: 'rgba(255, 215, 0, 0.65)' // Golden color to match the cover
    },
    {
        title: 'The Hunger Games',
        author: 'Suzanne Collins',
        price: '£350',
        image: 'Dystopia images/The Hunger Games.jpeg',
        description: 'Katniss Everdeen volunteers as tribute in a deadly televised competition.',
        color: 'rgba(40, 40, 40, 0.65)' // Dark gray to match the cover
    },
    {
        title: 'Catching Fire',
        author: 'Suzanne Collins',
        price: '£350',
        image: 'Dystopia images/Catching Fire.jpeg',
        description: 'The 75th Hunger Games brings new twists and greater danger for Katniss and Peeta.',
        color: 'rgba(140, 60, 40, 0.65)' // Orange-red to match the cover
    },
    {
        title: 'Mockinjay',
        author: 'Suzanne Collins',
        price: '£350',
        image: 'Dystopia images/Mockinjay.jpg',
        description: 'The rebellion against the Capitol reaches its climax in this final installment.',
        color: 'rgba(40, 64, 80, 0.65)' // Brown to match the cover
    },
    {
        title: 'The Maze Runner',
        author: 'James Dashner',
        price: '£300',
        image: 'Dystopia images/The Maze Runner.jpeg',
        description: 'A group of teens must escape a deadly maze with no memory of the outside world.',
        color: 'rgba(50, 70, 65, 0.65)' // Green-gray to match the cover
    },
    {
        title: 'The Scorch Trials',
        author: 'James Dashner',
        price: '£300',
        image: 'Dystopia images/The Scorch Trials.jpg',
        description: 'The survivors face new perils in a scorched wasteland.',
        color: 'rgba(140, 100, 60, 0.65)' // Golden-brown to match the cover
    },
    {
        title: 'The Death Cure',
        author: 'James Dashner',
        price: '£300',
        image: 'Dystopia images/The Death Cure.jpeg',
        description: 'The final book in the Maze Runner series, where the truth is finally revealed.',
        color: 'rgba(70, 70, 70, 0.65)' // Gray to match the cover
    },
    {
        title: 'Ready Player One',
        author: 'Ernest Cline',
        price: '£350',
        image: 'Dystopia images/Ready Player One.jpg',
        description: 'A virtual reality treasure hunt with the fate of the world at stake.',
        color: 'rgba(127, 130, 83, 0.65)' // Blue to match the cover
    }
];

// Modal logic
const bookModal = document.getElementById('bookModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalBookImg = document.getElementById('modalBookImg');
const modalBookTitle = document.getElementById('modalBookTitle');
const modalBookAuthor = document.getElementById('modalBookAuthor');
const modalBookDesc = document.getElementById('modalBookDesc');
const modalBookPrice = document.getElementById('modalBookPrice');
const modalAddCartBtn = document.getElementById('modalAddCartBtn');
const modalWishlistBtn = document.getElementById('modalWishlistBtn');

function showBookModal(book) {
  modalBookImg.src = book.image;
  modalBookImg.alt = book.title;
  modalBookTitle.textContent = book.title;
  modalBookAuthor.textContent = 'by ' + book.author;
  modalBookDesc.textContent = book.description;
  modalBookPrice.textContent = book.price;
  
  // Check if book is in wishlist and update button state
  const isInWishlist = isBookInWishlist(book.title);
  if (isInWishlist) {
    modalWishlistBtn.classList.add('filled');
  } else {
    modalWishlistBtn.classList.remove('filled');
  }
  
  // Set modal background color
  bookModal.style.setProperty('--modal-bg', book.color || 'rgba(250,238,238,0.95)');
  
  // Show the modal
  document.getElementById('modalOverlay').style.display = 'flex';
  setTimeout(() => bookModal.classList.add('show'), 10);
}

function closeBookModal() {
  bookModal.classList.remove('show');
  setTimeout(() => {
    document.getElementById('modalOverlay').style.display = 'none';
  }, 250);
}

// Event listeners for closing the modal
closeModalBtn.addEventListener('click', closeBookModal);
document.getElementById('modalOverlay').addEventListener('click', function(e) {
  if (e.target === document.getElementById('modalOverlay')) closeBookModal();
});
window.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' && bookModal.classList.contains('show')) closeBookModal();
});

// Add click event listeners to existing book cards
const bookCards = document.querySelectorAll('.book-card');
bookCards.forEach((card, idx) => {
    card.addEventListener('click', () => {
        showBookModal(books[idx]);
    });
});

// Add to cart and wishlist functionality
modalAddCartBtn.addEventListener('click', function() {
    alert('Added to cart! (placeholder)');
});

modalWishlistBtn.addEventListener('click', function() {
    modalWishlistBtn.classList.toggle('filled');
    
    // Get current book data
    const currentBook = {
        title: modalBookTitle.textContent,
        author: modalBookAuthor.textContent.replace('by ', ''),
        price: modalBookPrice.textContent,
        image: modalBookImg.src,
        description: modalBookDesc.textContent
    };
    
    if (modalWishlistBtn.classList.contains('filled')) {
        // Add to wishlist
        if (addBookToWishlist(currentBook)) {
            console.log('Added to wishlist:', currentBook.title);
            showNotification('Added to wishlist!', 'success');
        }
    } else {
        // Remove from wishlist
        removeBookFromWishlist(currentBook.title);
        console.log('Removed from wishlist:', currentBook.title);
        showNotification('Removed from wishlist!', 'info');
    }
});

// Search functionality
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const notFound = document.getElementById('notFound');
const backBtn = document.getElementById('backBtn');
const bookGrid = document.querySelector('.book-grid');

// Function to render books (show/hide based on search results)
function renderBooks(bookList) {
    const bookCards = document.querySelectorAll('.book-card');
    
    if (bookList.length === 0) {
        notFound.style.display = 'block';
        backBtn.style.display = 'inline-block';
        bookCards.forEach(card => card.style.display = 'none');
        return;
    }
    
    notFound.style.display = 'none';
    backBtn.style.display = (bookList.length < books.length) ? 'inline-block' : 'none';
    
    // Show/hide cards based on search results
    bookCards.forEach((card, idx) => {
        const book = bookList.find(b => b.title === books[idx].title);
        card.style.display = book ? 'flex' : 'none';
    });
}

// Search form submission
searchForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const query = searchInput.value.trim().toLowerCase();
    if (!query) {
        renderBooks(books);
        backBtn.style.display = 'none';
        return;
    }
    
    // Search by title or author (show all matches, no duplicates)
    const matches = books.filter(book =>
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query)
    );
    renderBooks(matches);
    backBtn.style.display = 'inline-block';
});

// Back button functionality
backBtn.addEventListener('click', function() {
    searchInput.value = '';
    renderBooks(books);
    notFound.style.display = 'none';
    backBtn.style.display = 'none';
});



// Notification function
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'rgba(40, 167, 69, 0.9)' : 'rgba(108, 117, 125, 0.9)'};
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        font-family: 'Libre Baskerville', serif;
        font-size: 0.9rem;
        z-index: 10000;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Wishlist functionality
function addBookToWishlist(book) {
    const savedWishlist = localStorage.getItem('bookWishlist');
    const wishlist = savedWishlist ? JSON.parse(savedWishlist) : [];
    
    const existingItem = wishlist.find(item => item.title === book.title);
    if (!existingItem) {
        wishlist.push({
            ...book,
            addedAt: new Date().toISOString()
        });
        localStorage.setItem('bookWishlist', JSON.stringify(wishlist));
        return true;
    }
    return false;
}

function isBookInWishlist(bookTitle) {
    const savedWishlist = localStorage.getItem('bookWishlist');
    const wishlist = savedWishlist ? JSON.parse(savedWishlist) : [];
    return wishlist.some(item => item.title === bookTitle);
}

function removeBookFromWishlist(bookTitle) {
    const savedWishlist = localStorage.getItem('bookWishlist');
    const wishlist = savedWishlist ? JSON.parse(savedWishlist) : [];
    const updatedWishlist = wishlist.filter(item => item.title !== bookTitle);
    localStorage.setItem('bookWishlist', JSON.stringify(updatedWishlist));
}
