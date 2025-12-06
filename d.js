// Module card click interaction
moduleCards.forEach(card => {
    card.addEventListener('click', () => {
        const title = card.querySelector('.module-header h3').textContent;
        const books = card.querySelectorAll('.book');
        console.log(`[v0] Clicked module: ${title} with ${books.length} chapters`);
    });
});

// Book hover effect with console log
const books = document.querySelectorAll('.book');

books.forEach((book, index) => {
    book.addEventListener('mouseenter', () => {
        const tooltip = book.querySelector('.book-tooltip');
        if (tooltip) {
            const chapterName = tooltip.textContent;
            console.log(`[v0] Hovering over chapter: ${chapterName}`);
        }
    });
});

// Smooth scroll for navigation links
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

// Add initial animation
window.addEventListener('load', () => {
    moduleCards.forEach((card, index) => {
        card.style.animation = `fadeInUp 0.6s ease forwards`;
        card.style.animationDelay = `${index * 0.1}s`;
    });
});

// Add fade-in animation keyframe
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);