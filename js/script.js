/* ===================================
   MY VALENTINE — Honey Bear Logic
   State machine + animations
   =================================== */

// --- State definitions ---
const STATES = {
  ASK: 'ask',
  NO_1: 'no-attempt-1',
  NO_2: 'no-attempt-2',
  NO_3: 'no-attempt-3',
  CELEBRATION: 'celebration'
};

// Map states to screen element IDs
const STATE_TO_SCREEN = {
  [STATES.ASK]: 'screen-ask',
  [STATES.NO_1]: 'screen-no1',
  [STATES.NO_2]: 'screen-no2',
  [STATES.NO_3]: 'screen-no3',
  [STATES.CELEBRATION]: 'screen-celebration'
};

// Map states to bear emotional classes
const STATE_TO_EMOTION = {
  [STATES.ASK]: 'bear--happy',
  [STATES.NO_1]: 'bear--sad',
  [STATES.NO_2]: 'bear--sadder',
  [STATES.NO_3]: 'bear--begging',
  [STATES.CELEBRATION]: 'bear--ecstatic'
};

// What happens when you click "no" — next state in the chain
const NO_TRANSITIONS = {
  [STATES.ASK]: STATES.NO_1,
  [STATES.NO_1]: STATES.NO_2,
  [STATES.NO_2]: STATES.NO_3
  // NO_3 has no "no" option — both buttons are yes!
};

let currentState = STATES.ASK;
let isTransitioning = false; // Prevent double-clicks during animation

// --- DOM References ---
const bear = document.getElementById('honey-bear');
const screens = document.querySelectorAll('.screen');

// --- Initialize ---
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  attachButtonListeners();
});

/**
 * Attach click listeners to all yes/no buttons across all screens.
 * Uses event delegation on each .buttons container.
 */
function attachButtonListeners() {
  const allButtons = document.querySelectorAll('.btn');
  allButtons.forEach(btn => {
    btn.addEventListener('click', handleButtonClick);
  });
}

/**
 * Main click handler for yes/no buttons.
 * Triggers the butt-scoot animation, then transitions screens.
 */
function handleButtonClick(e) {
  if (isTransitioning) return;
  isTransitioning = true;

  const answer = e.currentTarget.dataset.answer;
  const isYes = answer === 'yes';

  // Determine the next state
  const nextState = isYes ? STATES.CELEBRATION : NO_TRANSITIONS[currentState];

  // Scoot direction: yes = scoot right (toward yes button), no = scoot left
  const scootClass = isYes ? 'scoot-right' : 'scoot-left';

  // Start the butt-scoot animation
  bear.classList.add(scootClass);

  // When scoot finishes, transition screens
  bear.addEventListener('animationend', function onScootEnd() {
    bear.removeEventListener('animationend', onScootEnd);

    // Fade out current screen
    const currentScreen = document.getElementById(STATE_TO_SCREEN[currentState]);
    currentScreen.classList.add('fade-out');

    setTimeout(() => {
      // Hide current screen
      currentScreen.classList.remove('active', 'fade-out');

      // Reset bear position and update emotion
      bear.classList.remove(scootClass);
      updateBearEmotion(nextState);

      // Move bear to next screen's placeholder (or keep on celebration)
      moveBearToScreen(nextState);

      // Show next screen
      const nextScreen = document.getElementById(STATE_TO_SCREEN[nextState]);
      nextScreen.classList.add('active', 'fade-in');

      // Start celebration effects if needed
      if (nextState === STATES.CELEBRATION) {
        startCelebration();
      }

      // Clean up fade-in class after animation
      setTimeout(() => {
        nextScreen.classList.remove('fade-in');
        currentState = nextState;
        isTransitioning = false;
      }, 400);
    }, 400); // Wait for fade-out to finish
  }, { once: true });
}

/**
 * Remove all emotion classes from bear, then apply the one for the given state.
 */
function updateBearEmotion(state) {
  const allEmotions = Object.values(STATE_TO_EMOTION);
  allEmotions.forEach(cls => bear.classList.remove(cls));
  bear.classList.add(STATE_TO_EMOTION[state]);
}

/**
 * Move the bear element into the placeholder of the target screen.
 * On the celebration screen, the bear goes after the quote.
 */
function moveBearToScreen(state) {
  const targetScreen = document.getElementById(STATE_TO_SCREEN[state]);
  const placeholder = targetScreen.querySelector('.honey-bear-placeholder');

  if (placeholder) {
    // Replace placeholder with the actual bear
    placeholder.replaceWith(bear);
  }
}

/**
 * Create floating heart/honey particles on the landing page.
 */
function createParticles() {
  const container = document.querySelector('.particles');
  if (!container) return;

  const emojis = ['💛', '🍯', '🐝', '💛', '🍯'];
  const particleCount = 12;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('span');
    particle.classList.add('particle');
    particle.textContent = emojis[i % emojis.length];
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${6 + Math.random() * 8}s`;
    particle.style.animationDelay = `${Math.random() * 10}s`;
    particle.style.fontSize = `${0.8 + Math.random() * 0.8}rem`;
    container.appendChild(particle);
  }
}

/**
 * Start the celebration effects: emoji rain + confetti
 */
function startCelebration() {
  const container = document.querySelector('.emoji-rain');
  if (!container) return;

  const emojis = ['❤️', '🍯', '💛', '🧸', '💕', '🐝', '✨', '🍯'];
  const dropCount = 30;

  for (let i = 0; i < dropCount; i++) {
    const drop = document.createElement('span');
    drop.classList.add('emoji-rain__drop');
    drop.textContent = emojis[i % emojis.length];
    drop.style.left = `${Math.random() * 100}%`;
    drop.style.animationDuration = `${3 + Math.random() * 4}s`;
    drop.style.animationDelay = `${Math.random() * 3}s`;
    drop.style.fontSize = `${1 + Math.random() * 1}rem`;
    container.appendChild(drop);
  }
}
