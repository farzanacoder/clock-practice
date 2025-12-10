let clock = document.getElementById('clock')

function updateClock() {
  const now = new Date();
  clock.innerText = now.toLocaleString();
}

setInterval(updateClock, 1000);
updateClock();