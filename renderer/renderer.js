// renderer/renderer.js
import mapping from '../config/mapping.json' assert { type: 'json' };

const standby = document.getElementById('standby');
const player  = document.getElementById('player');

// helpers
const V = name => window.paths.video(name);
const I = name => window.paths.img(name);

// standby 이미지
standby.src = I(mapping.standbyImage);

let playing = false;

window.api.onSerial(raw => {
  // 신호 문자열에 포함된 키 찾기
  const code = Object.keys(mapping.signals).find(k => raw.includes(k));
  if (!code) return;

  const taste = mapping.signals[code];      // sweet | sour | salty | bitter
  const file  = mapping.videos[taste];      // sweet.mp4 ...
  const src   = V(file);

  if (playing) stop();
  play(src);
});

function play(src) {
  standby.hidden = true;
  player.src = src;
  player.hidden = false;
  player.play();
  playing = true;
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
