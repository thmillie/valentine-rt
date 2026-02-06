// Elements
const envelope = document.getElementById('envelope-container');
const letter = document.getElementById('letter-container');
const noBtn = document.querySelector('.no-btn');
const yesBtn = document.querySelector('.yes-btn');

const title = document.getElementById('letter-title');
const catImg = document.getElementById('letter-cat');
const buttons = document.getElementById('letter-buttons');
const finalText = document.getElementById('final-text');

if (!envelope) console.error('envelope-container not found');
if (!letter) console.error('letter-container not found');
if (!yesBtn) console.warn('yes button (.yes-btn) not found');
if (!noBtn) console.warn('no button (.no-btn) not found');

// Click Envelope
if (envelope && letter) {
  envelope.addEventListener('click', () => {
    console.log('envelope clicked');
    envelope.style.display = 'none';
    letter.style.display = 'flex';
    const win = document.querySelector('.letter-window');
    if (win) win.classList.add('open');
  });
}

// YES btn click
if (yesBtn) {
  yesBtn.addEventListener('click', () => {
    console.log('yes clicked');
    if (title) title.textContent = "Yaaay! You made my day! <3";
    if (catImg) catImg.src = 'cat_dance.gif';
    const win = document.querySelector('.letter-window');
    if (win) win.classList.add('final');
    if (buttons) buttons.style.display = 'none';
    if (finalText) finalText.style.display = 'block';
  });
}

// Logic to move the NO btn
if (noBtn) {
  noBtn.style.position = noBtn.style.position || 'relative';
  noBtn.addEventListener('mouseover', () => {
    const min = 40, max = 220;
    const distance = Math.random() * (max - min) + min;
    const angle = Math.random() * 2 * Math.PI;
    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;
    noBtn.style.transition = 'transform 0.25s ease';
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
  });
}