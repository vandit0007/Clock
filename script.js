const hourHand = document.querySelector('.hour-hand');
const minuteHand = document.querySelector('.minute-hand');
const secondHand = document.querySelector('.second-hand');
const dh = document.getElementById('dh');
const dm = document.getElementById('dm');
const ds = document.getElementById('ds');

function updateClock() {
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes();
  const s = now.getSeconds();

  // Analog hand movement (rotation formulas)
  const hourDeg = (h % 12) * 30 + m * 0.5;
  const minDeg = m * 6;
  const secDeg = s * 6;

  hourHand.style.transform = `translateX(-50%) rotate(${hourDeg}deg)`;
  minuteHand.style.transform = `translateX(-50%) rotate(${minDeg}deg)`;
  secondHand.style.transform = `translateX(-50%) rotate(${secDeg}deg)`;

  // Digital display
  dh.textContent = String(h).padStart(2, '0');
  dm.textContent = String(m).padStart(2, '0');
  ds.textContent = String(s).padStart(2, '0');
}

setInterval(updateClock, 1000);
updateClock();
