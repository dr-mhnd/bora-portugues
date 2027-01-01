// يحفظ مكانك داخل كل صفحة ويعيدك إليه، ويتذكر آخر صفحة كنت فيها.
(() => {
const { $, $$, S, save, main } = window.Core; S.ps ||= {};
const HUB = /^#\/(|t|a|p|f|c|w|w\/real|review|d\/\w+|t\/[ab]\d-\d+)$/, key = () => location.hash || '#/';
const marks = () => $$('h1,h2,h3,summary,p,.q,.say>div,.acd', main).filter(e => e.offsetParent);
let t, lock = false;
function keep() {
  if (lock || $('#find').value) return; const h = key(), end = scrollY + innerHeight > document.documentElement.scrollHeight - 260, title = $('h1', main)?.firstChild?.textContent;
  if (!HUB.test(h) && title) S.last = { h, t: title };
  const l = marks(); let i = -1; if (scrollY > 400 && !end) l.forEach((e, k) => { if (e.getBoundingClientRect().top < 120) i = k; });
  delete S.ps[h]; if (i > 0) S.ps[h] = [i, Math.round(l[i].getBoundingClientRect().top), l.length];
  const ks = Object.keys(S.ps); if (ks.length > 80) delete S.ps[ks[0]]; save();
}
const back = () => { const p = S.ps[key()], l = p && marks(), e = l && l[p[0]]; if (!e || Math.abs(l.length - p[2]) > l.length * .3) return false; scrollTo({ top: e.getBoundingClientRect().top + scrollY - p[1], behavior: 'instant' }); return true; };
const bar = document.createElement('div'); bar.id = 'rs'; bar.hidden = true; bar.setAttribute('role', 'status'); bar.innerHTML = '<span>رجعت إلى المكان الذي وقفت فيه.</span><button type="button">ابدأ من أول الصفحة</button>'; document.body.append(bar);
$('button', bar).onclick = () => { bar.hidden = true; scrollTo({ top: 0, behavior: 'instant' }); };
let bt; function arrive() { bar.hidden = true; lock = true; if (back()) { bar.hidden = false; clearTimeout(bt); bt = setTimeout(() => bar.hidden = true, 7000); } setTimeout(() => { lock = false; keep(); }, 400); }
addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(keep, 250); }, { passive: true });
addEventListener('hashchange', () => { clearTimeout(t); if (location.hash.startsWith('#/') || !location.hash) arrive(); });
addEventListener('pagehide', keep); document.addEventListener('visibilitychange', () => { if (document.hidden) keep(); });
history.scrollRestoration = 'manual'; arrive(); document.fonts?.ready.then(() => { if (!bar.hidden) back(); });
})();
