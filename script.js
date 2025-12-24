// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
});

// Australian Jokes Array
const aussieJokes = [
    {
        setup: "Why don't Australians ever get lost?",
        punchline: "Because they always know where the barbie is!"
    },
    {
        setup: "What do you call a boomerang that doesn't come back?",
        punchline: "A stick!"
    },
    {
        setup: "Why did the kangaroo stop in the middle of the road?",
        punchline: "Because it saw a 'roo crossing' sign!"
    },
    {
        setup: "What's the difference between a kangaroo and a wallaby?",
        punchline: "The kangaroo's taller, and the wallaby's more polite!"
    },
    {
        setup: "Why don't koalas make good waiters?",
        punchline: "They're always eucalyptus leaves!"
    },
    {
        setup: "What do you call a sheep covered in chocolate?",
        punchline: "A Cadbury!"
    },
    {
        setup: "Why did the Australian go to the doctor?",
        punchline: "Because he was feeling a bit crook!"
    },
    {
        setup: "What's an Australian's favorite type of music?",
        punchline: "Rock and roll... down the hill!"
    },
    {
        setup: "Why don't Australians ever get cold?",
        punchline: "Because they're always down under!"
    },
    {
        setup: "What do you call a lazy kangaroo?",
        punchline: "A pouch potato!"
    },
    {
        setup: "Why did the emu cross the road?",
        punchline: "To prove he wasn't chicken!"
    },
    {
        setup: "What's an Australian's favorite dessert?",
        punchline: "Pavlova... and they'll fight you if you say it's from New Zealand!"
    },
    {
        setup: "Why don't Australians play hide and seek?",
        punchline: "Because good luck hiding when everything wants to kill you!"
    },
    {
        setup: "What do you call a boomerang that works perfectly?",
        punchline: "A miracle!"
    },
    {
        setup: "Why did the Australian bring a ladder to the bar?",
        punchline: "Because he heard the drinks were on the house!"
    }
];

// Joke Display Functionality
const jokeButton = document.getElementById('jokeButton');
const jokeDisplay = document.getElementById('jokeDisplay');
let currentJokeIndex = -1;

function getRandomJoke() {
    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * aussieJokes.length);
    } while (newIndex === currentJokeIndex && aussieJokes.length > 1);
    
    currentJokeIndex = newIndex;
    return aussieJokes[currentJokeIndex];
}

function displayJoke() {
    const joke = getRandomJoke();
    jokeDisplay.innerHTML = `
        <p class="joke-text">
            <strong>${joke.setup}</strong><br><br>
            <em>${joke.punchline}</em>
        </p>
    `;
    
    // Add animation
    jokeDisplay.style.animation = 'none';
    setTimeout(() => {
        jokeDisplay.style.animation = 'fadeInUp 0.5s ease-out';
    }, 10);
}

jokeButton.addEventListener('click', displayJoke);

// Recommended Books Data
const recommendedBooks = [
    {
        title: "The Guns of August",
        author: "Barbara W. Tuchman",
        description: "A masterful account of the first month of World War I, detailing how the war began and the critical decisions that shaped its course.",
        category: "war",
        tags: ["World War I", "Military History"]
    },
    {
        title: "Stalingrad: The Fateful Siege",
        author: "Antony Beevor",
        description: "A gripping narrative of one of the most brutal battles in history, told from both German and Soviet perspectives.",
        category: "war",
        tags: ["World War II", "Eastern Front"]
    },
    {
        title: "Band of Brothers",
        author: "Stephen E. Ambrose",
        description: "The remarkable story of Easy Company, 506th Regiment of the 101st Airborne Division, from D-Day to the end of World War II.",
        category: "war",
        tags: ["World War II", "Military History"]
    },
    {
        title: "The Rise and Fall of the Third Reich",
        author: "William L. Shirer",
        description: "A comprehensive history of Nazi Germany, from its origins to its collapse, written by a journalist who witnessed the events.",
        category: "war",
        tags: ["World War II", "Nazi Germany"]
    },
    {
        title: "D-Day: The Battle for Normandy",
        author: "Antony Beevor",
        description: "A detailed account of the Normandy landings and the subsequent campaign that liberated Western Europe.",
        category: "war",
        tags: ["World War II", "D-Day"]
    },
    {
        title: "Sapiens: A Brief History of Humankind",
        author: "Yuval Noah Harari",
        description: "A fascinating exploration of how Homo sapiens conquered the world, examining our history from the Stone Age to the present.",
        category: "general",
        tags: ["Human History", "Anthropology"]
    },
    {
        title: "The Guns of August",
        author: "Barbara W. Tuchman",
        description: "A masterful account of the first month of World War I, detailing how the war began and the critical decisions that shaped its course.",
        category: "war",
        tags: ["World War I", "Military History"]
    },
    {
        title: "A Short History of Nearly Everything",
        author: "Bill Bryson",
        description: "An entertaining journey through the history of science, making complex topics accessible and fascinating.",
        category: "other",
        tags: ["Science", "History"]
    },
    {
        title: "The Second World War",
        author: "Antony Beevor",
        description: "A comprehensive single-volume history of World War II, covering all theaters of the conflict.",
        category: "war",
        tags: ["World War II", "Comprehensive"]
    },
    {
        title: "The Civil War: A Narrative",
        author: "Shelby Foote",
        description: "A masterful three-volume narrative history of the American Civil War, told with literary flair.",
        category: "war",
        tags: ["American Civil War", "Military History"]
    },
    {
        title: "1776",
        author: "David McCullough",
        description: "A compelling account of the year America declared independence, focusing on the military campaign and key figures.",
        category: "general",
        tags: ["American History", "Revolutionary War"]
    },
    {
        title: "The Art of War",
        author: "Sun Tzu",
        description: "An ancient Chinese military treatise that remains relevant today, offering timeless strategic wisdom.",
        category: "war",
        tags: ["Military Strategy", "Classic"]
    }
];

// Book Filtering Functionality
const filterButtons = document.querySelectorAll('.filter-button');
const booksGrid = document.getElementById('booksGrid');

function renderBooks(category = 'all') {
    const filteredBooks = category === 'all' 
        ? recommendedBooks 
        : recommendedBooks.filter(book => book.category === category);
    
    booksGrid.innerHTML = filteredBooks.map(book => `
        <div class="book-card" data-category="${book.category}">
            <h3 class="book-title">${book.title}</h3>
            <p class="book-author">by ${book.author}</p>
            <p class="book-description">${book.description}</p>
            <div class="book-tags">
                ${book.tags.map(tag => `<span class="book-tag">${tag}</span>`).join('')}
            </div>
        </div>
    `).join('');
    
    // Add animation to cards
    const cards = booksGrid.querySelectorAll('.book-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.style.animation = 'fadeInUp 0.6s ease-out';
    });
}

// Filter button event listeners
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Update active state
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Filter and render books
        const category = button.getAttribute('data-filter');
        renderBooks(category);
    });
});

// Initialize books on page load
renderBooks();

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Add scroll effect to navbar
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for animation
document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(section);
});

