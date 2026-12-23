const foodCatalog = [
  { words: ['pizza'], emoji: '🍕', name: 'Freshly baked pizza' },
  { words: ['pasta', 'spaghetti', 'lasagna', 'mac'], emoji: '🍝', name: 'Sunday pasta' },
  { words: ['burger', 'hamburger'], emoji: '🍔', name: 'Smash burger' },
  { words: ['fries', 'chips'], emoji: '🍟', name: 'Crispy fries' },
  { words: ['sushi', 'roll'], emoji: '🍣', name: 'Sushi night' },
  { words: ['taco', 'tacos', 'burrito'], emoji: '🌮', name: 'Taco party' },
  { words: ['cake', 'cupcake', 'brownie'], emoji: '🍰', name: 'Something sweet' },
  { words: ['pancake', 'waffle'], emoji: '🥞', name: 'Pancake stack' },
  { words: ['salad', 'greens'], emoji: '🥗', name: 'Garden salad' },
  { words: ['soup', 'stew'], emoji: '🍲', name: 'A cozy bowl' },
  { words: ['sandwich', 'toast'], emoji: '🥪', name: 'Toasty sandwich' },
  { words: ['apple', 'fruit'], emoji: '🍎', name: 'Fresh fruit' },
  { words: ['strawberry', 'berries'], emoji: '🍓', name: 'Sweet strawberries' },
  { words: ['dumpling', 'dimsum'], emoji: '🥟', name: 'Steamed dumplings' },
  { words: ['ice cream', 'gelato'], emoji: '🍨', name: 'Ice cream' },
  { words: ['donut', 'doughnut'], emoji: '🍩', name: 'Donuts for everyone' },
  { words: ['bread', 'bagel'], emoji: '🥖', name: 'Fresh bread' },
  { words: ['cheese'], emoji: '🧀', name: 'Cheese board' },
  { words: ['chicken'], emoji: '🍗', name: 'Roast chicken' },
  { words: ['rice', 'biryani'], emoji: '🍚', name: 'Rice bowl' }
];
const fallbackFoods = ['🍽️', '🥘', '🥐', '🍇', '🧁', '🥑'];
const form = document.querySelector('#foodForm');
const input = document.querySelector('#foodInput');
const placedFood = document.querySelector('#placedFood');
const success = document.querySelector('#successMessage');
function selectFood(text) {
  const clean = text.trim().replace(/\s+/g, ' ');
  if (!clean) { input.focus(); return; }
  const lower = clean.toLocaleLowerCase();
  const match = foodCatalog.find(item => item.words.some(word => lower.includes(word)));
  const emoji = match ? match.emoji : fallbackFoods[Math.floor(Math.random() * fallbackFoods.length)];
  const label = match && (lower === match.name.toLowerCase() || lower.length < 4) ? match.name : clean;
  placedFood.innerHTML = `<div class="food-item" role="img" aria-label="${emoji}">${emoji}</div><div class="food-name"></div>`;
  placedFood.querySelector('.food-name').textContent = label;
  placedFood.classList.remove('pop');
  void placedFood.offsetWidth;
  placedFood.classList.add('pop');
  success.textContent = `${label} is on the table. Lovely choice!`;
  success.classList.add('visible');
  document.querySelector('#tableStage').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
form.addEventListener('submit', event => { event.preventDefault(); selectFood(input.value); });
document.querySelectorAll('[data-food]').forEach(button => button.addEventListener('click', () => { input.value = button.dataset.food; selectFood(button.dataset.food); }));
const musicButton = document.querySelector('#musicButton');
const musicPlayer = document.querySelector('#musicPlayer');
let musicPlaying = false;
function controlMusic(command) { musicPlayer.contentWindow.postMessage(JSON.stringify({ event: 'command', func: command, args: [] }), '*'); }
musicButton.addEventListener('click', () => {
  musicPlaying = !musicPlaying;
  if (musicPlaying) { controlMusic('playVideo'); }
  else { controlMusic('pauseVideo'); }
  musicButton.setAttribute('aria-pressed', String(musicPlaying));
  document.querySelector('#musicLabel').textContent = musicPlaying ? 'Pause Doraemon music' : 'Play Doraemon music';
});
