const foodCatalog = [
  { match: ['pizza'], emoji: '🍕', name: 'Pizza night' },
  { match: ['pasta', 'spaghetti', 'lasagna', 'mac and cheese'], emoji: '🍝', name: 'Pasta night' },
  { match: ['burger'], emoji: '🍔', name: 'Burger time' },
  { match: ['fries'], emoji: '🍟', name: 'Crispy fries' },
  { match: ['sushi'], emoji: '🍣', name: 'Sushi platter' },
  { match: ['taco', 'burrito'], emoji: '🌮', name: 'Taco time' },
  { match: ['cake', 'cupcake', 'brownie'], emoji: '🍰', name: 'Something sweet' },
  { match: ['pancake', 'waffle'], emoji: '🥞', name: 'Pancake stack' },
  { match: ['salad'], emoji: '🥗', name: 'Fresh salad' },
  { match: ['soup', 'stew'], emoji: '🍲', name: 'A cozy bowl' },
  { match: ['sandwich', 'toast'], emoji: '🥪', name: 'Toasty sandwich' },
  { match: ['strawberry', 'berry', 'berries'], emoji: '🍓', name: 'Berry good' },
  { match: ['dumpling'], emoji: '🥟', name: 'Dumpling party' },
  { match: ['ice cream', 'gelato'], emoji: '🍨', name: 'Ice cream moment' },
  { match: ['donut', 'doughnut'], emoji: '🍩', name: 'Donut worry' },
  { match: ['bread', 'bagel', 'croissant'], emoji: '🥐', name: 'Bakery fresh' },
  { match: ['chicken'], emoji: '🍗', name: 'Roast chicken' },
  { match: ['rice', 'biryani'], emoji: '🍚', name: 'Rice bowl' },
  { match: ['blueberry'], emoji: '🫐', name: 'Blueberry treat' },
  { match: ['apple'], emoji: '🍎', name: 'Apple good' }
];
const fallbackEmoji = ['🍱', '🥑', '🍇', '🧁', '🥘', '🍜', '🥨'];
const form = document.querySelector('#foodForm');
const input = document.querySelector('#foodInput');
const screen = document.querySelector('#tableScreen');
const placedFood = document.querySelector('#placedFood');
const screenStatus = document.querySelector('#screenStatus');
const screenCount = document.querySelector('#screenCount');
const messageText = document.querySelector('#messageText');
const submitButton = form.querySelector('.submit-button');
let itemCount = 0;
let orderTimer;
function setState(state, message) {
  screen.dataset.state = state;
  screenStatus.textContent = ({ empty: 'AWAITING INPUT', loading: 'SETTING THE SCENE...', done: 'FRESHLY SERVED', error: 'NEEDS A LITTLE INPUT' })[state];
  if (message !== undefined) messageText.textContent = message;
}
function placeFood(rawFood) {
  const food = rawFood.trim().replace(/\s+/g, ' ');
  clearTimeout(orderTimer);
  if (!food) {
    setState('error', 'Add a food craving first and we’ll put it on the table.');
    input.setAttribute('aria-invalid', 'true');
    input.focus();
    return;
  }
  input.removeAttribute('aria-invalid');
  submitButton.disabled = true;
  submitButton.querySelector('span:first-child').textContent = 'SETTING YOUR TABLE...';
  setState('loading', `Making room for ${food}...`);
  orderTimer = setTimeout(() => {
    try {
      const query = food.toLowerCase();
      const item = foodCatalog.find(entry => entry.match.some(word => query.includes(word)));
      const emoji = item ? item.emoji : fallbackEmoji[Math.floor(Math.random() * fallbackEmoji.length)];
      placedFood.replaceChildren();
      const icon = document.createElement('span');
      icon.className = 'food-emoji';
      icon.setAttribute('role', 'img');
      icon.setAttribute('aria-label', food);
      icon.textContent = emoji;
      const label = document.createElement('span');
      label.className = 'food-label';
      label.textContent = food;
      placedFood.append(icon, label);
      placedFood.classList.remove('arrive');
      void placedFood.offsetWidth;
      placedFood.classList.add('arrive');
      itemCount += 1;
      screenCount.innerHTML = `ITEMS PLACED <b>${String(itemCount).padStart(2, '0')}</b>`;
      setState('done', `${food} is on the table. Looking delicious.`);
    } catch (error) {
      setState('error', 'That dish didn’t make it to the table. Please try again.');
    } finally {
      submitButton.disabled = false;
      submitButton.querySelector('span:first-child').textContent = 'PLACE IT ON THE TABLE';
    }
  }, 620);
}
form.addEventListener('submit', event => {
  event.preventDefault();
  placeFood(input.value);
});
document.querySelectorAll('[data-food]').forEach(button => {
  button.addEventListener('click', () => {
    input.value = button.dataset.food;
    placeFood(button.dataset.food);
  });
});
input.addEventListener('input', () => {
  input.removeAttribute('aria-invalid');
  if (screen.dataset.state === 'error') setState('empty', 'Type a dish below to set your table.');
});
