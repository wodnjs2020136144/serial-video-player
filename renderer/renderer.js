// renderer/renderer.js

const standby = document.getElementById('standby');
const player  = document.getElementById('player');

standby.src = window.paths.img('standby.jpg');

const videoMap = {
  '4': window.paths.video('sample3.mp4'),
  '3': window.paths.video('sample2.mp4'),
  '1': window.paths.video('sample4.mp4'),
  '2': window.paths.video('sample1.mp4')
};

let playing = false;

window.api.onSerial(raw => {
  const src = Object.entries(videoMap).find(([k]) => raw.includes(k))?.[1];
  if (!src) return;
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
  playing = false;
}
player.addEventListener('ended', stop);
