// renderer/renderer.js

const standby  = document.getElementById('standby');
const player   = document.getElementById('player');

const videoPaths = [
  '../assets/video/sample3.mp4',
  '../assets/video/sample2.mp4',
  '../assets/video/sample4.mp4',
  '../assets/video/sample1.mp4'
];
const signals = ['4', '3', '1', '2'];

let playing = false;

window.api.onSerial(raw => {
  const idx = signals.findIndex(sig => raw.includes(sig));
  if (idx === -1) return;         // 매칭 없으면 무시
  if (playing) stop();            // 재생 중이면 중단
  play(videoPaths[idx]);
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
  player.hidden   = true;
  standby.hidden  = false;
  playing         = false;
}
player.addEventListener('ended', stop);