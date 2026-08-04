// ===================================================
// Friendship Day – interactive behaviour
// ===================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- ambient floating hearts in the background ---------- */
  const floatiesWrap = document.getElementById('floaties');
  const floatEmojis = ['💛', '🧡', '💗', '🩵', '✨', '🎈'];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function spawnFloaty() {
    if (reduceMotion) return;
    const el = document.createElement('span');
    el.className = 'floaty';
    el.textContent = floatEmojis[Math.floor(Math.random() * floatEmojis.length)];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.fontSize = (16 + Math.random() * 18) + 'px';
    const duration = 9 + Math.random() * 8;
    el.style.animationDuration = duration + 's';
    floatiesWrap.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000);
  }
  setInterval(spawnFloaty, 900);
  for (let i = 0; i < 6; i++) setTimeout(spawnFloaty, i * 250);

  /* ---------- little beads scattered along the thread dividers ---------- */
  document.querySelectorAll('.beads').forEach(row => {
    const colors = ['var(--coral)', 'var(--yellow)', 'var(--sky)', 'var(--mint)'];
    for (let i = 0; i < 10; i++) {
      const bead = document.createElement('span');
      bead.style.position = 'absolute';
      bead.style.top = '50%';
      bead.style.left = (i * 10 + 3) + '%';
      bead.style.width = '10px';
      bead.style.height = '10px';
      bead.style.marginTop = '-5px';
      bead.style.borderRadius = '50%';
      bead.style.background = colors[i % colors.length];
      bead.style.boxShadow = '0 2px 4px rgba(0,0,0,0.15)';
      row.appendChild(bead);
    }
  });

  /* ---------- confetti / heart burst from a given element ---------- */
  function burst(originEl) {
    const rect = originEl.getBoundingClientRect();
    const emojis = ['💖', '🎉', '💛', '🧵', '✨', '🩵'];
    for (let i = 0; i < 22; i++) {
      const piece = document.createElement('span');
      piece.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      piece.style.position = 'fixed';
      piece.style.left = (rect.left + rect.width / 2) + 'px';
      piece.style.top = (rect.top + rect.height / 2) + 'px';
      piece.style.fontSize = (14 + Math.random() * 14) + 'px';
      piece.style.zIndex = 999;
      piece.style.pointerEvents = 'none';
      piece.style.transition = 'transform 0.9s cubic-bezier(.2,.7,.3,1), opacity 0.9s ease';
      document.body.appendChild(piece);

      const angle = Math.random() * Math.PI * 2;
      const distance = 80 + Math.random() * 140;
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance - 40;

      requestAnimationFrame(() => {
        piece.style.transform = `translate(${x}px, ${y}px) rotate(${Math.random() * 360}deg)`;
        piece.style.opacity = '0';
      });
      setTimeout(() => piece.remove(), 950);
    }
  }

  document.getElementById('popBtn').addEventListener('click', (e) => burst(e.currentTarget));

  /* ---------- flip cards (click or keyboard) ---------- */
  document.querySelectorAll('.flip-card').forEach(card => {
    card.addEventListener('click', () => card.classList.toggle('flipped'));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.classList.toggle('flipped');
      }
    });
  });

  /* ---------- wish jar ---------- */
  const wishes = [
    "A good friend is a treasure you don't have to bury to keep.",
    "Some people arrive and your whole life just... makes more sense.",
    "Friendship isn't a big thing, it's a million little things.",
    "You're the person I'd choose all over again, every time.",
    "Distance means nothing when someone means everything.",
    "Here's to the ones who turned into family somewhere along the way.",
    "May our inside jokes never make sense to anyone else.",
    "Thank you for being my constant in a very inconsistent world.",
    "Good times become good memories, but great friends become forever.",
    "The best kind of people are the ones who show up unannounced with snacks."
  ];
  const wishText = document.getElementById('wishText');
  const wishBtn = document.getElementById('wishBtn');
  let lastWish = -1;

  wishBtn.addEventListener('click', () => {
    let next;
    do { next = Math.floor(Math.random() * wishes.length); } while (next === lastWish);
    lastWish = next;

    wishText.style.opacity = '0';
    setTimeout(() => {
      wishText.textContent = wishes[next];
      wishText.style.opacity = '1';
    }, 220);

    burst(wishBtn);
  });

  /* ---------- card maker: live preview ---------- */
  const toName = document.getElementById('toName');
  const fromName = document.getElementById('fromName');
  const msg = document.getElementById('msg');
  const prevTo = document.getElementById('prevTo');
  const prevFrom = document.getElementById('prevFrom');
  const prevMsg = document.getElementById('prevMsg');

  toName.addEventListener('input', () => {
    prevTo.textContent = toName.value.trim() || 'Friend';
  });
  fromName.addEventListener('input', () => {
    prevFrom.textContent = fromName.value.trim() || 'You';
  });
  msg.addEventListener('input', () => {
    prevMsg.textContent = msg.value.trim() ||
      'Write something above and watch it appear here!';
  });

  /* ---------- theme swatches ---------- */
  const swatches = document.querySelectorAll('.swatch');
  swatches.forEach(btn => {
    btn.addEventListener('click', () => {
      swatches.forEach(s => s.classList.remove('active'));
      btn.classList.add('active');
      cardPreview.setAttribute('data-theme', btn.dataset.theme);
    });
  });

  /* ---------- stickers ---------- */
  const stickerLayer = document.getElementById('stickerLayer');
  document.querySelectorAll('.sticker-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const sticker = document.createElement('span');
      sticker.className = 'placed-sticker';
      sticker.textContent = btn.dataset.sticker;
      // keep stickers away from the very edges so they don't get clipped
      const top = 10 + Math.random() * 70;
      const left = 8 + Math.random() * 78;
      const rotate = (Math.random() * 30 - 15).toFixed(1);
      sticker.style.top = top + '%';
      sticker.style.left = left + '%';
      sticker.style.setProperty('--r', rotate + 'deg');
      sticker.title = 'Tap to remove';
      sticker.addEventListener('click', () => sticker.remove());
      stickerLayer.appendChild(sticker);
    });
  });

  /* ---------- download the card as an image ---------- */
  const downloadBtn = document.getElementById('downloadBtn');
  const cardPreview = document.getElementById('cardPreview');

  downloadBtn.addEventListener('click', () => {
    if (typeof html2canvas === 'undefined') {
      alert('Image export needs an internet connection to load html2canvas.');
      return;
    }

    const originalLabel = downloadBtn.textContent;
    downloadBtn.textContent = '⏳ Preparing...';
    downloadBtn.disabled = true;

    html2canvas(cardPreview, {
      backgroundColor: '#FFF8EE',
      scale: 2,
      useCORS: true,
      allowTaint: true
    }).then(canvas => {
      const dataUrl = canvas.toDataURL('image/png');
      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

      if (isMobile) {
        // Mobile browsers (especially iOS Safari) often ignore the
        // download attribute, so open the image in a new tab instead —
        // the user can long-press it and choose "Save Image".
        const win = window.open();
        if (win) {
          win.document.write(
            `<title>Your card</title>
             <body style="margin:0;background:#111;display:flex;align-items:center;justify-content:center;min-height:100vh;">
               <p style="position:fixed;top:10px;left:0;right:0;text-align:center;font-family:sans-serif;color:#fff;font-size:14px;">
                 Tap and hold the image, then choose "Save Image"
               </p>
               <img src="${dataUrl}" style="max-width:100%;height:auto;margin-top:40px;" />
             </body>`
          );
        } else {
          alert('Please allow pop-ups for this site, then tap the button again.');
        }
      } else {
        const link = document.createElement('a');
        link.download = 'friendship-day-card.png';
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        link.remove();
      }

      downloadBtn.textContent = originalLabel;
      downloadBtn.disabled = false;
    }).catch(err => {
      console.error(err);
      alert('Something went wrong while creating the image. Please try again.');
      downloadBtn.textContent = originalLabel;
      downloadBtn.disabled = false;
    });

    burst(downloadBtn);
  });

});
