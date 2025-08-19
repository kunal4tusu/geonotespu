document.addEventListener('DOMContentLoaded', function() {
    const courseCards = document.querySelectorAll('.course-card.available');

    // Function to close an accordion item
    function closeAccordionItem(card) {
        const header = card.querySelector('.course-header');
        const content = card.querySelector('.course-content');
        const icon = header.querySelector('.accordion-icon');

        // Only act if it's actually open and elements exist
        if (content && header && header.getAttribute('aria-expanded') === 'true') {
            card.classList.remove('active');
            header.setAttribute('aria-expanded', 'false');
            if (icon) {
                icon.classList.remove('open'); // CSS handles icon rotation
            }

            content.style.maxHeight = null; // Animate closed using CSS transition
            // Reset padding during collapse animation for smoothness
            content.style.paddingTop = '0';
            content.style.paddingBottom = '0';

            // Set display to none *after* transition to remove from layout
            // Ensure this timeout matches your CSS transition-duration for max-height
            const transitionDuration = parseFloat(getComputedStyle(content).transitionDuration) * 1000 || 300; // Default 300ms

            setTimeout(() => {
                // Check again before hiding, in case it was quickly re-opened
                if (header.getAttribute('aria-expanded') === 'false') {
                    content.style.display = 'none';
                }
            }, transitionDuration);
        }
    }

    // Function to open an accordion item
    function openAccordionItem(card) {
        const header = card.querySelector('.course-header');
        const content = card.querySelector('.course-content');
        const icon = header.querySelector('.accordion-icon');

        // Only act if it's actually closed and elements exist
        if (content && header && header.getAttribute('aria-expanded') === 'false') {
            card.classList.add('active');
            header.setAttribute('aria-expanded', 'true');
            if (icon) {
                icon.classList.add('open'); // CSS handles icon rotation
            }

            content.style.display = 'block'; // Make it visible to calculate scrollHeight

            // Define target padding for the open state (must match your CSS for open content)
            const targetPaddingTop = '20px'; // Example, adjust to your .course-content padding
            const targetPaddingBottom = '20px'; // Example, adjust to your .course-content padding

            content.style.paddingTop = targetPaddingTop;
            content.style.paddingBottom = targetPaddingBottom;

            // Use requestAnimationFrame to ensure 'display: block' and padding are applied
            // before scrollHeight is read and maxHeight is set for the animation.
            requestAnimationFrame(() => {
                content.style.maxHeight = content.scrollHeight + "px"; // Animate open using CSS transition
            });
        }
    }

    courseCards.forEach(card => {
        const header = card.querySelector('.course-header');
        const content = card.querySelector('.course-content');

        if (!header || !content) {
            console.warn(`Card with ID '${card.id}' is missing .course-header or .course-content, skipping hover setup.`);
            return;
        }

        // --- Initial State Setup: Ensure ALL are CLOSED on page load ---
        header.setAttribute('aria-expanded', 'false'); // Override any HTML default
        content.style.display = 'none';
        content.style.maxHeight = null;
        content.style.paddingTop = '0';
        content.style.paddingBottom = '0';
        const initialIcon = header.querySelector('.accordion-icon');
        if (initialIcon) {
            initialIcon.classList.remove('open');
        }

        // --- MOUSEENTER Event Listener for the entire card ---
        card.addEventListener('mouseenter', function() {
            // Close all other open cards first
            courseCards.forEach(otherCard => {
                if (otherCard !== card) { // Don't close the one we are about to open
                    const otherHeader = otherCard.querySelector('.course-header');
                    if (otherHeader && otherHeader.getAttribute('aria-expanded') === 'true') {
                        closeAccordionItem(otherCard);
                    }
                }
            });
            // Open the currently hovered card
            openAccordionItem(card);
        });

        // --- MOUSELEAVE Event Listener for the entire card ---
        card.addEventListener('mouseleave', function() {
            closeAccordionItem(card);
        });

    }); // End forEach courseCard

    // Initialize Feather Icons AFTER the DOM is ready
    if (typeof feather !== 'undefined') {
        try {
            feather.replace();
            console.log("Feather icons initialized for hover-based accordion.");
        } catch (e) {
            console.error("Feather icons initialization failed:", e);
        }
    } else {
        console.warn("Feather icons library not found.");
    }

    console.log("Hover-based Accordion script loaded and initialized.");
});