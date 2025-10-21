// Countdown Timer
const targetDate = new Date('2026-08-26T00:00:00').getTime();
const timer = document.getElementById('timer');

setInterval(() => {
  const now = new Date().getTime();
  const distance = targetDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  timer.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;

  if (distance < 0) timer.innerHTML = "Happy Anniversary 💖";
}, 1000);

// Guestbook message
document.getElementById('guestForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const msg = document.getElementById('message').value;
  const div = document.createElement('p');
  div.textContent = msg;
  document.getElementById('messages').appendChild(div);
  document.getElementById('message').value = '';
});
