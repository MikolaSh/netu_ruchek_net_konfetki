// Get the element with the text
const textEl = document.querySelector('.netu_ruchek_net_confetki');

// Initial position and speed
let x = 50;
let y = 50;
let dx = 2;
let dy = 2;

function randomColor() {
  textEl.style.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
}

function animate() {
  const parent = document.querySelector('.netu_ruchek_net_confetki__wrap');
  const parentWidth = parent.clientWidth;
  const parentHeight = parent.clientHeight;
  const elWidth = textEl.offsetWidth;
  const elHeight = textEl.offsetHeight;

  // Update position
  x += dx;
  y += dy;

  // Bounce off left/right
  if (x <= 0 || x + elWidth >= parentWidth) {
    dx *= -1;
    randomColor();
  }

  // Bounce off top/bottom
  if (y <= 0 || y + elHeight >= parentHeight) {
    dy *= -1;
    randomColor();
  }

  // Apply position
  textEl.style.left = `${x}px`;
  textEl.style.top = `${y}px`;

  requestAnimationFrame(animate);
}

// Start the animation
animate();
