const triggerButton = document.getElementById('trigger-button');
const cutsceneOverlay = document.getElementById('cutscene-overlay');
const body = document.body;
const abilitiesSection = document.getElementById('abilities-section');

// Show [FIGHT] button after 26 seconds
setTimeout(() => {
    triggerButton.style.display = 'block';
}, 26000); 

// On FIGHT click
triggerButton.addEventListener('click', () => {
    // Hide button so it can't be spammed
    triggerButton.style.display = 'none';

    // Show cutscene overlay
    cutsceneOverlay.style.display = 'block';

    // Start slash animation
    cutsceneOverlay.classList.add('animate');

    // After 2s (animation ends), change theme + show abilities
    setTimeout(() => {
        body.classList.add('sinister-mode');
        cutsceneOverlay.style.display = 'none';

        // Reveal abilities
        abilitiesSection.style.display = 'block';
    }, 2000);
});