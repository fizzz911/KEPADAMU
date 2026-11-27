const audio = document.getElementById('background-audio');
const gate = document.getElementById('intro-gate');
const openButton = document.getElementById('open-experience');
const playButton = document.getElementById('play-button');
const progressFill = document.getElementById('progress-fill');
const currentTime = document.getElementById('current-time');
const musicHint = document.getElementById('music-hint');

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

async function startExperience() {
  // Klik ini merupakan interaksi pengguna, sehingga browser mengizinkan audio diputar.
  gate.classList.add('is-leaving');
  document.body.classList.remove('is-locked');
  try {
    await audio.play();
    musicHint.textContent = 'The song is playing. Pause whenever you like.';
  } catch (error) {
    // Jika file belum dipasang atau browser menolak, tombol player tetap bisa digunakan.
    musicHint.textContent = 'Tap play whenever you are ready.';
    playButton.textContent = '▶';
    playButton.setAttribute('aria-label', 'Putar lagu');
    playButton.setAttribute('aria-pressed', 'false');
  }
}

openButton.addEventListener('click', startExperience);

playButton.addEventListener('click', async () => {
  if (audio.paused) {
    try {
      await audio.play();
    } catch (error) {
      musicHint.textContent = 'Audio belum tersedia. Periksa file backsound.mp3.';
    }
  } else {
    audio.pause();
  }
});

audio.addEventListener('play', () => {
  playButton.textContent = 'Ⅱ';
  playButton.setAttribute('aria-label', 'Jeda lagu');
  playButton.setAttribute('aria-pressed', 'true');
  musicHint.textContent = 'The song is playing. Pause whenever you like.';
});

audio.addEventListener('pause', () => {
  playButton.textContent = '▶';
  playButton.setAttribute('aria-label', 'Putar lagu');
  playButton.setAttribute('aria-pressed', 'false');
  musicHint.textContent = 'The song is paused.';
});

audio.addEventListener('timeupdate', () => {
  currentTime.textContent = formatTime(audio.currentTime);
  if (Number.isFinite(audio.duration) && audio.duration > 0) {
    progressFill.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
  }
});

audio.addEventListener('ended', () => {
  progressFill.style.width = '0%';
  currentTime.textContent = '0:00';
});

document.getElementById('year').textContent = new Date().getFullYear();
