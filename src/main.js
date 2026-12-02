import './styles.css';
import { renderFrame } from './scene.js';
import { loadTrailer, tickScreen } from './screen.js';
import './seatMap.js';

// One loop drives both the trailer texture and the 3D render.
function loop(now) {
  tickScreen(now);
  renderFrame(now);
  requestAnimationFrame(loop);
}

loadTrailer().then(() => {
  requestAnimationFrame(loop);
  setTimeout(() => document.getElementById('load').classList.add('done'), 400);
});
