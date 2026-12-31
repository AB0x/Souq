const T = {
  en: { lead: 'A little street of free apps and games for your phone. Walk in, take what you like.', other: 'العربية', share: 'Share Souq', shareOne: 'Share', copied: 'Link copied', noCopy: 'Could not copy. The link is in the address bar.',
    get: 'Download', size: 'Size', os: 'Works on', net: 'Internet', upd: 'Updated', drawn: 'Pictures are drawings, not screenshots.', enlarge: 'Enlarge picture', close: 'Close', signs: 'Shops', source: 'Source code',
    helpT: 'How to install on Android', steps: ['Tap Download. If the browser warns about the file type, choose to keep it.', 'Open the downloaded file.', 'The first time, Android asks to allow installs from your browser. Allow it and go back.', 'Tap Install. Google Play Protect may offer to scan it first; let it.'],
    more: 'These apps are not on the Play Store, so your phone asks these questions. For a newer version, come back and download again: it installs over the old one and keeps your data. There is nothing here for iPhone.',
    code: 'All the code is open on' },
  ar: { lead: 'شارع صغير من التطبيقات والألعاب المجانية لجوالك. تفضّل وخذ ما يعجبك.', other: 'English', share: 'شارك السوق', shareOne: 'شارك', copied: 'نُسخ الرابط', noCopy: 'تعذّر النسخ. الرابط في شريط العنوان.',
    get: 'تنزيل', size: 'الحجم', os: 'يعمل على', net: 'الإنترنت', upd: 'آخر تحديث', drawn: 'الصور رسوم توضيحية وليست لقطات شاشة.', enlarge: 'تكبير الصورة', close: 'إغلاق', signs: 'المحلات', source: 'الكود المصدري',
    helpT: 'طريقة التثبيت على أندرويد', steps: ['اضغط «تنزيل». إذا حذّرك المتصفح من نوع الملف فاختر الاحتفاظ به.', 'افتح الملف الذي نزّلته.', 'في المرة الأولى يطلب أندرويد السماح بالتثبيت من المتصفح. اسمح به ثم ارجع.', 'اضغط «تثبيت». قد يعرض Google Play Protect فحص التطبيق أولًا، فدعه يفحصه.'],
    more: 'هذه التطبيقات ليست في متجر Play، ولهذا يسألك الجوال هذه الأسئلة. للحصول على إصدار أحدث نزّله من هنا مرة أخرى، فيُثبَّت فوق القديم وتبقى بياناتك. لا يوجد شيء هنا للآيفون.',
    code: 'الكود كله مفتوح على' },
};
const $ = (s) => document.querySelector(s);
const store = (area, key, val) => { try { if (val === undefined) return area().getItem(key); area().setItem(key, val); } catch { return null; } };
const local = () => localStorage, session = () => sessionStorage;
let lang = store(local, 'lang') || (navigator.language.startsWith('ar') ? 'ar' : 'en');

const url = (a, f) => `https://github.com/AB0x/${a.repo}/releases/` + (f.tag === 'latest-release' ? `latest/download/${f.file}` : `download/${f.tag}/${f.file}`);
const size = (b) => {
  const [n, u] = b < 1e6 ? [Math.round(b / 1e3), { en: 'KB', ar: 'ك.ب' }] : [b < 1e7 ? (b / 1e6).toFixed(1) : Math.round(b / 1e6), { en: 'MB', ar: 'م.ب' }];
  return `<bdi>${n} ${u[lang]}</bdi>`;
};
const day = (d) => new Date(d).toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn-ca-gregory' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

function shop(a) {
  const t = T[lang], second = lang === 'ar' ? 'en' : 'ar';
  const newest = a.files.map((f) => f.date).sort().pop();
  return `<article class="shop${a.game ? ' game' : ''}" id="${a.id}" style="--wall:${a.wall};--stripe:${a.stripe}">
    <div class="board"><img src="icons/${a.icon}.svg" alt="" width="60" height="60">
      <h3>${a.name[lang]}</h3><span lang="${second}" dir="${second === 'ar' ? 'rtl' : 'ltr'}">${a.name[second]}</span></div>
    <div class="awning" aria-hidden="true"></div>
    <div class="window">${a.shots.map((s, i) => `<button type="button" data-big="${s}" aria-label="${t.enlarge}: ${a.name[lang]} ${i + 1}"><img src="shots/${s}.webp" alt="" loading="lazy" width="${a.game ? 915 : 540}" height="${a.game ? 412 : 1200}"></button>`).join('')}</div>
    <div class="counter">
      <p class="what">${a.text[lang]}</p>
      <p class="what too" lang="${second}" dir="${second === 'ar' ? 'rtl' : 'ltr'}">${a.text[second]}</p>
      ${a.by ? `<p class="by">${a.by[lang]}</p>` : ''}
      <dl><div><dt>${t.os}</dt><dd>${a.os[lang]}</dd></div><div><dt>${t.net}</dt><dd>${a.net[lang]}</dd></div><div><dt>${t.upd}</dt><dd>${day(newest)}</dd></div></dl>
      ${a.note || a.drawn ? `<p class="note">${a.note ? a.note[lang] : ''}${a.drawn ? ' ' + t.drawn : ''}</p>` : ''}
      <div class="buy">${a.files.map((f) => `<a class="get" href="${url(a, f)}"><b>${t.get}${f.os ? ` <bdi>${f.os}</bdi>` : ''}</b> <span>${size(f.bytes)}</span></a>`).join('')}</div>
      <div class="small"><button type="button" data-share="${a.id}">${t.shareOne}</button><a href="https://github.com/AB0x/${a.repo}">${t.source}</a></div>
    </div></article>`;
}

const CAR = '<svg class="car" viewBox="0 0 150 56" aria-hidden="true"><path fill="var(--car)" d="M6 40c-4-14 4-18 20-19C38 8 48 5 70 5c20 0 30 6 42 16 20 2 32 6 32 19z"/><path fill="#CDEFF0" d="M38 21c8-7 14-9 27-9v9zM71 12c14 0 21 3 29 9H71z"/><path fill="#FFD66B" d="M138 27h7v7h-5z"/><g fill="#160B38"><circle cx="36" cy="41" r="13"/><circle cx="114" cy="41" r="13"/></g><g fill="#FFFDF7"><circle cx="36" cy="41" r="5"/><circle cx="114" cy="41" r="5"/></g></svg>';

function draw() {
  const t = T[lang], root = document.documentElement;
  root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $('#lang').textContent = t.other; $('#lang').lang = lang === 'ar' ? 'en' : 'ar';
  $('#share').textContent = t.share; $('#lead').textContent = t.lead; const o = lang === 'ar' ? 'en' : 'ar'; $('#lead2').textContent = T[o].lead; $('#lead2').lang = o; $('#lead2').dir = o === 'ar' ? 'rtl' : 'ltr'; $('#shut').textContent = t.close;
  $('#signs').setAttribute('aria-label', t.signs);
  $('#signs').innerHTML = APPS.map((a) => `<a href="#${a.id}"><img src="icons/${a.icon}.svg" alt="" width="72" height="72"><span>${a.name[lang]}</span></a>`).join('');
  $('#streets').innerHTML = STREETS.map((s) => `<section class="street ${s.id}"><div class="plate"><h2>${s.name[lang]}</h2><p>${s.text[lang]}</p></div>
    <div class="row">${APPS.filter((a) => a.street === s.id).map(shop).join('')}</div>
    <div class="curb" aria-hidden="true"></div><div class="road" aria-hidden="true">${CAR}</div></section>`).join('');
  $('#help').innerHTML = `<h2>${t.helpT}</h2><ol>${t.steps.map((x) => `<li>${x}</li>`).join('')}</ol><p>${t.more}</p><p>${t.code} <a href="https://github.com/AB0x">GitHub</a></p>`;
}

function say(text) { const p = $('#said'); p.textContent = text; p.className = 'on'; clearTimeout(say.t); say.t = setTimeout(() => (p.className = ''), 2400); }
async function share(id) {
  const link = location.href.split('#')[0] + (id ? '#' + id : ''), a = APPS.find((x) => x.id === id);
  const title = a ? a.name[lang] : 'Souq سوق', text = a ? a.text[lang] : T[lang].lead;
  if (navigator.share) { try { await navigator.share({ title, text, url: link }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(link); say(T[lang].copied); } catch { if (id) location.hash = id; say(T[lang].noCopy); }
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (e.target.id === 'big') return e.target.close();
  if (!b) return;
  if (b.id === 'lang') { lang = lang === 'ar' ? 'en' : 'ar'; store(local, 'lang', lang); draw(); }
  else if (b.id === 'share') share();
  else if (b.id === 'shut') $('#big').close();
  else if (b.dataset.share) share(b.dataset.share);
  else if (b.dataset.big) { const i = $('#big img'); i.src = `shots/${b.dataset.big}.webp`; i.alt = b.getAttribute('aria-label'); $('#big').showModal(); }
});

// Ask GitHub for today's sizes and dates, at most once an hour. If it does not answer, the ones in apps.js stay.
async function refresh() {
  let kept = null;
  try { kept = JSON.parse(store(session, 'releases')); } catch {}
  const got = kept && Date.now() - kept.at < 36e5 ? kept.got : {};
  const need = [...new Set(APPS.flatMap((a) => a.files.map((f) => `${a.repo}/releases/${f.tag === 'latest-release' ? 'latest' : 'tags/' + f.tag}`)))].filter((k) => !got[k]);
  await Promise.all(need.map(async (k) => {
    try {
      const r = await fetch('https://api.github.com/repos/AB0x/' + k);
      if (r.ok) got[k] = (await r.json()).assets.map((x) => [x.name, x.size, x.updated_at]);
    } catch {}
  }));
  if (need.length) store(session, 'releases', JSON.stringify({ at: Date.now(), got }));
  let changed = false;
  for (const a of APPS) for (const f of a.files) {
    const hit = (got[`${a.repo}/releases/${f.tag === 'latest-release' ? 'latest' : 'tags/' + f.tag}`] || []).find((x) => x[0] === f.file);
    if (hit && (hit[1] !== f.bytes || hit[2].slice(0, 10) !== f.date)) { f.bytes = hit[1]; f.date = hit[2].slice(0, 10); changed = true; }
  }
  if (changed) draw();
}

draw();
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
refresh();
