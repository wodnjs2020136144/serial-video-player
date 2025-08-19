// renderer/renderer.js
const mapping = window.cfg; // preload에서 전달된 JSON

const standby = document.getElementById('standby');
const player  = document.getElementById('player');

const V = n => window.paths.video(n);
const I = n => window.paths.img(n);

// standby 이미지
standby.src = I(mapping.standbyImage);

let playing = false;

window.api.onSerial(raw => {
  const code  = Object.keys(mapping.signals).find(k => raw.includes(k));
  if (!code) return;

  const taste = mapping.signals[code];
  const file  = mapping.videos[taste];
  const src   = V(file);

  play(src);
});

function play(src) {
  if (playing) {
    player.pause();
    player.src = src;
    player.load();
    player.play();
  } else {
    standby.hidden = true;
    player.src = src;
    player.hidden = false;
    player.play();
    playing = true;
  }
}

function stop() {
  player.pause();
  player.removeAttribute('src');
  player.load();
  player.hidden  = true;
  standby.hidden = false;
  playing        = false;
}

player.addEventListener('ended', stop);
