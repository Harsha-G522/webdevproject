const themeToggle = document.getElementById('themeToggle');
const searchForm = document.getElementById('searchForm');
const destinationInput = document.getElementById('destinationInput');
const toast = document.getElementById('toast');
const destinationGrid = document.getElementById('destinationGrid');
const favoriteButtons = document.querySelectorAll('.favorite-button');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 2400);
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  showToast(isDark ? 'Night mode on' : 'Light mode on');
});

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const destination = destinationInput.value.trim();
  if (!destination) {
    destinationInput.focus();
    showToast('Enter a destination to begin');
    return;
  }
  showToast(`Searching trips to ${destination}…`);
});

favoriteButtons.forEach((button) => {
  button.addEventListener('click', () => {
    button.classList.toggle('saved');
    const saved = button.classList.contains('saved');
    button.textContent = saved ? '♥' : '♡';
    const name = button.closest('.destination-card').dataset.name;
    showToast(saved ? `${name} saved` : `${name} removed`);
  });
});

let gridOffset = 0;
function moveDestinations(direction) {
  gridOffset = Math.max(-1, Math.min(1, gridOffset + direction));
  destinationGrid.style.opacity = '0.65';
  destinationGrid.style.transform = `translateX(${gridOffset * -12}px)`;
  window.setTimeout(() => {
    destinationGrid.style.opacity = '1';
  }, 180);
}

document.getElementById('prevButton').addEventListener('click', () => moveDestinations(-1));
document.getElementById('nextButton').addEventListener('click', () => moveDestinations(1));
