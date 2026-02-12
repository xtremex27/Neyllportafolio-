/* Hybrid Animation: Typing Titles + Smooth Content Reveal */
document.addEventListener('DOMContentLoaded', () => {
    // ---------------------------------------------------------
    // Shared Functions
    // ---------------------------------------------------------

    // Type Text Function
    const typeText = async (element, text, speed = 35) => {
        if (!element) return;
        element.textContent = "";
        element.classList.add('cursor-premium'); // Add cursor

        for (let i = 0; i < text.length; i++) {
            element.textContent += text.charAt(i);
            // Slight variance for natural feel
            const variance = Math.random() * 20;
            await new Promise(r => setTimeout(r, speed + variance));
        }

        element.classList.remove('cursor-premium'); // Remove cursor
    };

    // Reveal Function
    const revealElement = (element, delay = 0) => {
        if (!element) return;
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
            element.style.filter = 'blur(0)';
        }, delay);
    };

    // Initial Hidden Style
    const applyHiddenStyle = (element) => {
        if (!element) return;
        element.style.cssText = "opacity: 0; transform: translateY(20px); filter: blur(5px); transition: all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);";
    };


    // ---------------------------------------------------------
    // Scenario A: Profile Page (index.html)
    // ---------------------------------------------------------
    const nameElement = document.getElementById('typewriter-name');

    if (nameElement) {
        const roleElement = document.getElementById('typewriter-role');
        const bioElement = document.getElementById('typewriter-bio');
        const sourceBio = document.getElementById('bio-content-source');
        const socialIcons = document.querySelector('.profile-socials');
        const actionButtons = document.querySelector('.profile-actions');

        const nameText = "Neyll Franklin Vilchez Melendez";
        const roleText = "Egresado de Excelencia - UNTRM";

        // Setup
        nameElement.textContent = "";
        if (roleElement) roleElement.textContent = "";

        // Content Setup
        if (bioElement && sourceBio) {
            bioElement.innerHTML = sourceBio.innerHTML.trim();
            applyHiddenStyle(bioElement);
        }
        applyHiddenStyle(socialIcons);
        applyHiddenStyle(actionButtons);

        // Sequence
        const runProfile = async () => {
            await new Promise(r => setTimeout(r, 300));
            await typeText(nameElement, nameText, 35);
            if (roleElement) {
                roleElement.style.display = 'inline-block';
                await typeText(roleElement, roleText, 25);
            }
            // Reveal Content
            revealElement(bioElement, 0);
            revealElement(socialIcons, 200);
            revealElement(actionButtons, 400);
        };

        runProfile();
        return; // Stop here if profile page
    }


    // ---------------------------------------------------------
    // Scenario B: Inner Pages (Experience, Education, Skills)
    // ---------------------------------------------------------
    const titleElement = document.getElementById('typewriter-title');

    if (titleElement) {
        const subtitleElement = document.getElementById('typewriter-subtitle');
        const pageContent = document.getElementById('page-content');

        // Store original text
        const titleText = titleElement.textContent.trim();
        const subtitleText = subtitleElement ? subtitleElement.textContent.trim() : "";

        // Setup
        titleElement.textContent = "";
        if (subtitleElement) subtitleElement.textContent = "";

        applyHiddenStyle(pageContent);

        // Sequence
        const runInnerPage = async () => {
            await new Promise(r => setTimeout(r, 200));
            await typeText(titleElement, titleText, 35);
            if (subtitleElement && subtitleText) {
                await typeText(subtitleElement, subtitleText, 20);
            }
            // Reveal Content
            revealElement(pageContent, 0);
        };

        runInnerPage();
    }
});
