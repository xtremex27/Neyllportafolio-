/* =============== SIDEBAR TOGGLE =============== */
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebar-toggle');

if (sidebarToggle) {
    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('show');
    });
}

// Close sidebar when clicking outside on mobile
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
            sidebar.classList.remove('show');
        }
    }
});

/* =============== ACTIVE LINK HIGHLIGHT =============== */
const sidebarLinks = document.querySelectorAll('.sidebar__link');

function activeLink() {
    sidebarLinks.forEach(l => l.parentElement.classList.remove('active'));
    this.parentElement.classList.add('active');
}

sidebarLinks.forEach(l => l.addEventListener('click', activeLink));

/* =============== SCROLL REVEAL ANIMATION =============== */
const sr = ScrollReveal({
    origin: 'top',
    distance: '20px',    /* Reduced from 60px */
    duration: 2000,
    delay: 200,          /* Reduced from 400 */
    reset: false         /* Don't re-animate on scroll up */
});

sr.reveal(`.topbar`);
sr.reveal(`.page-title, .page-subtitle`, { delay: 300 });
sr.reveal(`.cards-grid`, { delay: 400, interval: 100 });
sr.reveal(`.middle-grid`, { delay: 500 });
sr.reveal(`.projects-panel`, { delay: 600, origin: 'bottom' });

/* New Section Reveals */
sr.reveal(`.experience-list`, { delay: 400 });
sr.reveal(`.education-container`, { delay: 400 });
sr.reveal(`.detailed-skills`, { delay: 500 });

/* =============== PROGRESS BAR ANIMATION =============== */
const progressBars = document.querySelectorAll('.progress');
if (progressBars.length > 0) {
    setTimeout(() => {
        progressBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
        });
    }, 500); // Wait for page transition/load
}

/* =============== CHART INTERACTIVITY =============== */
const chartToggles = document.querySelectorAll('.chart-toggles .badge');
const bars = document.querySelectorAll('.bar');

if (chartToggles.length > 0) {
    chartToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            // Remove active class from all toggles
            chartToggles.forEach(t => t.classList.remove('active'));
            // Add active class to clicked toggle
            toggle.classList.add('active');

            const type = toggle.textContent.trim().toLowerCase() === 'nivel' ? 'level' : 'exp';

            // Update bars
            bars.forEach(bar => {
                const newValue = bar.getAttribute(`data-${type}`);
                if (newValue) {
                    bar.style.height = newValue;
                }
            });
        });
    });
}

/* =============== PROJECT SEARCH & ANIMATION =============== */
const searchInput = document.querySelector('.projects-panel input[type="text"]');
const tableRows = document.querySelectorAll('.projects-panel tbody tr');

// Initial Table Animation
tableRows.forEach((row, index) => {
    row.style.opacity = '0';
    row.style.transform = 'translateY(20px)';
    row.style.transition = `all 0.4s ease ${index * 0.1}s`;

    // Trigger animation after a slight delay to ensure load
    setTimeout(() => {
        row.style.opacity = '1';
        row.style.transform = 'translateY(0)';
    }, 1200);
});

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();

        tableRows.forEach(row => {
            const text = row.innerText.toLowerCase();
            if (text.includes(term)) {
                row.style.display = '';
                // Re-trigger fade in
                setTimeout(() => {
                    row.style.opacity = '1';
                    row.style.transform = 'translateY(0)';
                }, 50);
            } else {
                row.style.display = 'none';
                row.style.opacity = '0';
                row.style.transform = 'translateY(20px)';
            }
        });
    });
}
/* =============== CHART BAR SELECTION =============== */
/* Selection logic removed as requested - interaction is now Hover-only */

/* =============== SHARE BUTTON FUNCTIONALITY =============== */
const shareBtn = document.getElementById('share-btn');
if (shareBtn) {
    shareBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        try {
            if (navigator.share) {
                await navigator.share({
                    title: document.title,
                    text: 'Mira el portafolio de Neyll Vilchez',
                    url: window.location.href
                });
            } else {
                await navigator.clipboard.writeText(window.location.href);
                const originalText = shareBtn.innerHTML;
                shareBtn.innerHTML = '¡Copiado! <i class="bx bx-check"></i>';
                setTimeout(() => { shareBtn.innerHTML = originalText; }, 2000);
            }
        } catch (err) {
            console.error('Error sharing:', err);
        }
    });
}

