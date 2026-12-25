const $ = id => document.getElementById(id);
const wait = ms => new Promise(r => setTimeout(r, ms));
const steps = [...document.querySelectorAll('.pipe li')];

$('host').textContent = location.host || 'Opened as a file';

window.addEventListener('load', () => setTimeout(() => {
  const nav = performance.getEntriesByType('navigation')[0];
  $('load').textContent = nav ? Math.round(nav.loadEventEnd) + ' ms' : 'Not available';
}, 0));

async function ping() {
  const start = performance.now();
  const res = await fetch(location.href, { method: 'HEAD', cache: 'no-store' });
  return { res, ms: Math.round(performance.now() - start) };
}

ping().then(({ res }) => $('server').textContent = res.headers.get('server') || 'Hidden')
      .catch(() => $('server').textContent = 'Run in Docker');

$('send').onclick = async () => {
  $('send').disabled = true;
  $('result').textContent = 'Sending…';
  const request = ping().catch(() => null);
  for (const step of steps) {
    step.classList.add('on');
    await wait(350);
    step.classList.remove('on');
  }
  const out = await request;
  $('result').textContent = out
    ? `Response ${out.res.status} received in ${out.ms} ms.`
    : 'Request failed. Start the container and open http://localhost:8080.';
  $('send').disabled = false;
};

const started = Date.now();
setInterval(() => {
  const s = Math.floor((Date.now() - started) / 1000);
  $('uptime').textContent = s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${s % 60}s`;
}, 1000);

const tabs = [...document.querySelectorAll('.tabs button')];
let typing;
function show(tab) {
  tabs.forEach(t => t.classList.toggle('on', t === tab));
  $('info').textContent = tab.dataset.info;
  $('copy').textContent = 'Copy';
  clearInterval(typing);
  let i = 0;
  typing = setInterval(() => {
    $('cmd').textContent = tab.dataset.cmd.slice(0, ++i);
    if (i >= tab.dataset.cmd.length) clearInterval(typing);
  }, 25);
}
tabs.forEach(t => t.onclick = () => show(t));
show(tabs[0]);

$('copy').onclick = () => {
  const text = document.querySelector('.tabs .on').dataset.cmd;
  Promise.resolve()
    .then(() => navigator.clipboard.writeText(text))
    .then(() => $('copy').textContent = 'Copied')
    .catch(() => $('copy').textContent = 'Select and copy');
};
