/* ===================================
   MY VALENTINE — Honey Bear Logic
   State machine + animations
   =================================== */

// --- State definitions ---
const STATES = {
  ASK: 'ask',
  FAKEOUT: 'fakeout',
  NO_1: 'no-attempt-1',
  NO_2: 'no-attempt-2',
  NO_3: 'no-attempt-3',
  CELEBRATION: 'celebration'
};

// Map states to screen element IDs
const STATE_TO_SCREEN = {
  [STATES.ASK]: 'screen-ask',
  [STATES.FAKEOUT]: 'screen-fakeout',
  [STATES.NO_1]: 'screen-no1',
  [STATES.NO_2]: 'screen-no2',
  [STATES.NO_3]: 'screen-no3',
  [STATES.CELEBRATION]: 'screen-celebration'
};

// Map states to bear emotional classes
const STATE_TO_EMOTION = {
  [STATES.ASK]: 'bear--happy',
  [STATES.FAKEOUT]: 'bear--shocked',
  [STATES.NO_1]: 'bear--stumble',
  [STATES.NO_2]: 'bear--knees',
  [STATES.NO_3]: 'bear--collapsed',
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
let isTransitioning = false;
let fakeoutConfirmed = false; // Tracks if "Hmm let me think" was clicked
let dodgeCount = 0;

// --- DOM References ---
const bear = document.getElementById('honey-bear');
const screens = document.querySelectorAll('.screen');

// --- Initialize ---
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  attachButtonListeners();
  initDodgeButton();
});

/**
 * Attach click listeners to all yes/no buttons across all screens.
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

  const button = e.currentTarget;
  const answer = button.dataset.answer;
  const isYes = answer === 'yes';

  // --- Fakeout: "Hmm let me think" converts both buttons to YES ---
  if (currentState === STATES.FAKEOUT && !isYes) {
    handleFakeoutThink();
    return;
  }

  isTransitioning = true;

  // Determine the next state
  let nextState;
  if (isYes && currentState === STATES.ASK) {
    nextState = STATES.FAKEOUT;
  } else if (isYes && currentState === STATES.FAKEOUT) {
    nextState = STATES.CELEBRATION;
  } else if (isYes) {
    nextState = STATES.CELEBRATION;
  } else {
    nextState = NO_TRANSITIONS[currentState];
  }

  // Scoot direction: yes = scoot right, no = scoot left
  const scootClass = isYes ? 'scoot-right' : 'scoot-left';

  // Start the butt-scoot animation
  bear.classList.add(scootClass);

  // When scoot finishes, transition screens
  bear.addEventListener('animationend', function onScootEnd(evt) {
    // Only respond to the scoot animation ending, not emotion keyframes
    if (evt.animationName !== 'buttScootLeft' && evt.animationName !== 'buttScootRight') return;
    bear.removeEventListener('animationend', onScootEnd);

    // Fade out current screen
    const currentScreen = document.getElementById(STATE_TO_SCREEN[currentState]);
    currentScreen.classList.add('fade-out');

    setTimeout(() => {
      // Hide current screen
      currentScreen.classList.remove('active', 'fade-out');

      // Reset bear position and scoot class
      bear.classList.remove(scootClass);

      // For NO_3, bear starts collapsed then gets up and begs
      if (nextState === STATES.NO_3) {
        updateBearEmotion(nextState); // collapsed
        moveBearToScreen(nextState);

        const nextScreen = document.getElementById(STATE_TO_SCREEN[nextState]);
        nextScreen.classList.add('active', 'fade-in');

        // After collapse animation, get up and switch to begging
        setTimeout(() => {
          bear.classList.remove('bear--collapsed');
          bear.classList.add('bear--get-up-and-beg');

          // After get-up animation, switch to begging wobble
          setTimeout(() => {
            bear.classList.remove('bear--get-up-and-beg');
            bear.classList.add('bear--begging');
          }, 800);
        }, 700);

        setTimeout(() => {
          nextScreen.classList.remove('fade-in');
          currentState = nextState;
          isTransitioning = false;
        }, 400);
      } else {
        updateBearEmotion(nextState);
        moveBearToScreen(nextState);

        const nextScreen = document.getElementById(STATE_TO_SCREEN[nextState]);
        nextScreen.classList.add('active', 'fade-in');

        if (nextState === STATES.CELEBRATION) {
          startCelebration();
        }

        if (nextState === STATES.NO_2) {
          resetDodgeButton();
        }

        setTimeout(() => {
          nextScreen.classList.remove('fade-in');
          currentState = nextState;
          isTransitioning = false;
        }, 400);
      }
    }, 400);
  });
}

/**
 * Handle "Hmm let me think" on fakeout screen.
 * Changes text and converts both buttons to YES.
 */
function handleFakeoutThink() {
  fakeoutConfirmed = true;

  const title = document.getElementById('fakeout-title');
  const subtitle = document.getElementById('fakeout-subtitle');
  const buttonsContainer = document.getElementById('fakeout-buttons');

  title.textContent = '...okay you\'ve thought about it. Now click yes \u{1F624}';
  subtitle.textContent = '';

  // Replace buttons: both become YES
  buttonsContainer.innerHTML = '';

  const btn1 = document.createElement('button');
  btn1.className = 'btn btn--yes';
  btn1.dataset.answer = 'yes';
  btn1.textContent = 'YES!! \u{1F49B}';
  btn1.addEventListener('click', handleButtonClick);

  const btn2 = document.createElement('button');
  btn2.className = 'btn btn--yes';
  btn2.dataset.answer = 'yes';
  btn2.textContent = 'Also YES!! \u{1F49B}';
  btn2.addEventListener('click', handleButtonClick);

  buttonsContainer.appendChild(btn1);
  buttonsContainer.appendChild(btn2);
}

/**
 * Remove all emotion classes from bear, then apply the one for the given state.
 */
function updateBearEmotion(state) {
  const allEmotions = [
    ...Object.values(STATE_TO_EMOTION),
    'bear--get-up-and-beg',
    'bear--begging'
  ];
  allEmotions.forEach(cls => bear.classList.remove(cls));
  bear.classList.add(STATE_TO_EMOTION[state]);
}

/**
 * Move the bear element into the placeholder of the target screen.
 */
function moveBearToScreen(state) {
  const targetScreen = document.getElementById(STATE_TO_SCREEN[state]);
  const placeholder = targetScreen.querySelector('.honey-bear-placeholder');

  if (placeholder) {
    placeholder.replaceWith(bear);
  }
}

// =============================================
// DODGE BUTTON (Runaway No on screen-no2)
// =============================================

/**
 * Initialize the dodge button with mouse proximity and touch detection.
 */
function initDodgeButton() {
  const dodgeBtn = document.getElementById('dodge-btn');
  const screen = document.getElementById('screen-no2');
  if (!dodgeBtn || !screen) return;

  // Mouse proximity detection
  screen.addEventListener('mousemove', (e) => {
    if (currentState !== STATES.NO_2) return;

    const rect = dodgeBtn.getBoundingClientRect();
    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;

    const distance = Math.hypot(e.clientX - btnCenterX, e.clientY - btnCenterY);

    if (distance < 60) {
      moveDodgeButton(dodgeBtn);
    }
  });

  // Touch interception — move before tap registers
  dodgeBtn.addEventListener('touchstart', (e) => {
    if (currentState !== STATES.NO_2) return;
    e.preventDefault();
    moveDodgeButton(dodgeBtn);
  });
}

/**
 * Teleport the dodge button to a random position within the dodge zone.
 */
function moveDodgeButton(btn) {
  const zone = btn.closest('.dodge-zone');
  if (!zone) return;

  const screenContent = btn.closest('.screen__content');
  if (!screenContent) return;

  dodgeCount++;

  // Use the screen content area for positioning bounds
  const contentRect = screenContent.getBoundingClientRect();
  const btnRect = btn.getBoundingClientRect();

  // Calculate available space relative to the dodge zone's parent (screen__content)
  const maxX = contentRect.width - btnRect.width - 10;
  const maxY = 70; // keep within dodge zone height

  const newX = Math.random() * maxX;
  const newY = Math.random() * maxY;

  btn.style.left = `${newX}px`;
  btn.style.top = `${newY}px`;
  btn.style.transform = dodgeCount >= 4 ? 'scale(0.5)' : 'scale(0.7)';

  // Update button text after dodges
  if (dodgeCount === 1) {
    btn.textContent = 'You can\'t catch me! \u{1F3C3}';
  } else if (dodgeCount >= 4) {
    btn.textContent = 'fine...';
    btn.classList.add('btn--dodge-shrunk');
  }
}

/**
 * Reset dodge button state when entering screen-no2.
 */
function resetDodgeButton() {
  const dodgeBtn = document.getElementById('dodge-btn');
  if (!dodgeBtn) return;

  dodgeCount = 0;
  dodgeBtn.textContent = 'Still no...';
  dodgeBtn.classList.remove('btn--dodge-shrunk');
  dodgeBtn.style.left = '50%';
  dodgeBtn.style.top = '50%';
  dodgeBtn.style.transform = 'translate(-50%, -50%) scale(0.7)';
}

// =============================================
// PARTICLES & CELEBRATION
// =============================================

/**
 * Create floating heart/honey particles on the landing page.
 */
function createParticles() {
  const container = document.querySelector('.particles');
  if (!container) return;

  const emojis = ['\u{1F49B}', '\u{1F36F}', '\u{1F41D}', '\u{1F49B}', '\u{1F36F}'];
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
 * Start the celebration effects: emoji rain
 */
function startCelebration() {
  const container = document.querySelector('.emoji-rain');
  if (!container) return;

  const emojis = ['\u2764\uFE0F', '\u{1F36F}', '\u{1F49B}', '\u{1F9F8}', '\u{1F495}', '\u{1F41D}', '\u2728', '\u{1F36F}'];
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
