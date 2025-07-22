// renderer/renderer.js

const standby = document.getElementById('standby');
const player  = document.getElementById('player');

// exe 옆 ./assets/video/ 에 파일을 둔다
const VIDEO_BASE = './assets/video/';
const videoMap = {
  '4': VIDEO_BASE + 'sample3.mp4',
  '3': VIDEO_BASE + 'sample2.mp4',
  '1': VIDEO_BASE + 'sample4.mp4',
  '2': VIDEO_BASE + 'sample1.mp4'
};

let playing = false;

window.api.onSerial(raw => {
  const src = Object.entries(videoMap).find(([key]) => raw.includes(key))?.[1];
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
