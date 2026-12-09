// MainSeru Games — generator situs statis (tanpa dependensi). Output: public/
import fs from 'node:fs';
import path from 'node:path';

const SITE = {
  name: 'MainSeru Games',
  url: (process.env.SITE_URL || 'https://mainseru-games.appwrite.network').replace(/\/$/, ''),
  hihi: 'https://gamehihi.com/id/',
  img: 'https://gamehihi.com/wp-content/uploads/',
  gsc: process.env.GSC || '',
};
const OUT = 'public';
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slugify = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const clip = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…');

const games = fs.readFileSync('data/games.txt', 'utf8').trim().split('\n').map((l, i) => {
  const [slug, title, img, cat, desc] = l.split('|');
  return { slug, title, img: SITE.img + img, cat, catSlug: slugify(cat), desc, order: i };
});

const CAT = {
  '2048': ['Game 2048 dan merge', 'Geser, jatuhkan, atau sambungkan angka dan benda yang sama sampai menjadi lebih besar.'],
  'Asah Otak': ['Game asah otak dan puzzle', 'Teka-teki logika, menggambar, menata barang, dan tes IQ untuk melatih cara berpikir.'],
  'Simulasi': ['Game simulasi usaha dan kehidupan', 'Jalankan warung, kedai, praktik dokter, atau sawah dan rasakan serunya mengelola usaha.'],
  'Aksi': ['Game aksi dan refleks', 'Lari, bertarung, menembak, dan bertahan hidup dengan refleks cepat.'],
  'Balapan': ['Game balapan dan kendaraan', 'Adu cepat dengan motor drag, mobil terbang, dan kendaraan lain.'],
  'Hiburan': ['Game kasual dan lucu', 'Game ringan yang konyol dan seru dimainkan bersama teman.'],
  'Papan': ['Game papan klasik', 'Permainan papan seperti gomoku dan ludo yang mengandalkan strategi.'],
};
const cats = Object.keys(CAT).map((c) => ({ name: c, slug: slugify(c), list: games.filter((g) => g.cat === c) })).filter((c) => c.list.length);

const CSS = `*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#f3f4f8;color:#1d2030}a{color:inherit}
header{background:#1d2030;color:#fff;position:sticky;top:0;z-index:5}.bar{max-width:1080px;margin:auto;display:flex;align-items:center;gap:14px;padding:10px 14px}
.logo{display:flex;align-items:center;gap:8px;font-weight:800;text-decoration:none;font-size:18px}.logo b{color:#ffb020}.nav{display:flex;gap:14px;margin-left:auto;font-size:14px}.nav a{text-decoration:none;opacity:.9}
form.s{display:flex}form.s input{border:0;border-radius:6px 0 0 6px;padding:7px 10px;width:170px}form.s button{border:0;border-radius:0 6px 6px 0;background:#ffb020;padding:0 10px;cursor:pointer}
.chips{background:#fff;border-bottom:1px solid #e4e6ef}.chips div{max-width:1080px;margin:auto;display:flex;gap:8px;overflow-x:auto;padding:9px 14px}.chips a{flex:none;border:1px solid #d9dce8;border-radius:999px;padding:5px 12px;font-size:13px;text-decoration:none;background:#fff}.chips a.on{background:#1d2030;color:#fff;border-color:#1d2030}
main{max-width:1080px;margin:auto;padding:16px 14px 40px}h1{font-size:28px;margin:8px 0 10px;text-align:center}.lead{max-width:860px;margin:0 auto 20px;color:#4a4f63;line-height:1.6;font-size:15px;text-align:center}
h2.sec{font-size:15px;text-transform:uppercase;letter-spacing:.04em;margin:26px 0 10px;display:flex;gap:8px;align-items:center}h2.sec a{margin-left:auto;font-size:13px;text-transform:none;color:#d97706}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:10px}.card{display:block;background:#fff;border-radius:10px;overflow:hidden;text-decoration:none;box-shadow:0 1px 3px #0001;transition:transform .15s}.card:hover{transform:translateY(-3px)}
.card img{width:100%;height:auto;aspect-ratio:1/1;object-fit:cover;display:block;background:#dde}.card span{display:block;font-size:12.5px;font-weight:600;padding:6px 7px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.crumb{font-size:13px;color:#667;margin:4px 0}.crumb a{color:#d97706;text-decoration:none}.game{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:18px}@media(max-width:820px){.game{grid-template-columns:minmax(0,1fr)}}
.hero{position:relative;border-radius:14px;overflow:hidden;background:#1d2030;aspect-ratio:16/10}.hero img.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:blur(18px) brightness(.55);transform:scale(1.15)}
.hero .c{position:relative;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px}.hero .c img{width:170px;height:170px;border-radius:22px;object-fit:cover;box-shadow:0 8px 30px #0008}
.btn{display:inline-block;background:#ffb020;color:#1d2030;font-weight:800;text-decoration:none;padding:12px 22px;border-radius:999px;font-size:16px}.hero h1{color:#fff;margin:0;font-size:24px;text-align:center;padding:0 10px}
.box{background:#fff;border-radius:12px;padding:16px 18px;margin-top:16px;line-height:1.65}.box h2{font-size:18px;margin:10px 0 6px}.side .grid{grid-template-columns:repeat(3,1fr)}
@media(max-width:640px){.bar{flex-wrap:wrap;gap:8px}.logo span{white-space:nowrap}.nav{margin-left:auto}form.s{order:3;width:100%}form.s input{flex:1;width:auto}h1{font-size:23px}}
@media(max-width:820px){.hero{aspect-ratio:auto;height:340px}}
footer{background:#1d2030;color:#c9cbd6;font-size:13px}footer div{max-width:1080px;margin:auto;padding:18px 14px;display:flex;flex-wrap:wrap;gap:14px}footer a{color:#fff}`;

const LOGO = `<svg width="28" height="28" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#ffb020"/><path d="M17 26h30a8 8 0 0 1 8 8v4a8 8 0 0 1-8 8c-3 0-5-2-7-4H24c-2 2-4 4-7 4a8 8 0 0 1-8-8v-4a8 8 0 0 1 8-8z" fill="#1d2030"/><rect x="18" y="32" width="10" height="3" rx="1.5" fill="#ffb020"/><rect x="21.5" y="28.5" width="3" height="10" rx="1.5" fill="#ffb020"/><circle cx="42" cy="31" r="2.5" fill="#ffb020"/><circle cx="47" cy="36" r="2.5" fill="#ffb020"/></svg>`;

function layout({ title, desc, canon, body, active, ld, robots = 'index,follow', image }) {
  const url = SITE.url + canon;
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${SITE.gsc ? `<meta name="google-site-verification" content="${esc(SITE.gsc)}">` : ''}<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><meta name="robots" content="${robots}"><link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="${SITE.name}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}">${image ? `<meta property="og:image" content="${esc(image)}">` : ''}
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><meta name="theme-color" content="#1d2030"><style>${CSS}</style>${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ''}</head><body>
<header><div class="bar"><a class="logo" href="/">${LOGO}<span>MainSeru <b>Games</b></span></a><nav class="nav"><a href="/terbaru/">🆕 Terbaru</a><a href="/pilihan/">⭐ Pilihan</a></nav>
<form class="s" action="/cari/" role="search"><input name="q" placeholder="Cari game…" aria-label="Cari game"><button aria-label="Cari">🔍</button></form></div></header>
<nav class="chips" aria-label="Kategori"><div>${cats.map((c) => `<a href="/kategori/${c.slug}/"${active === c.slug ? ' class="on"' : ''}>${esc(c.name)}</a>`).join('')}</div></nav>
<main>${body}</main>
<footer><div><a href="/tentang/">Tentang</a><a href="/privasi/">Privasi</a><a href="/sitemap.xml">Sitemap</a><span>© ${new Date().getFullYear()} ${SITE.name}. Semua game dibuat dan dimainkan di <a href="${SITE.hihi}">Game HiHi</a>.</span></div></footer>
</body></html>`;
}

const card = (g) => `<a class="card" href="/game/${g.slug}/"><img src="${esc(g.img)}" alt="${esc(g.title)}" width="240" height="240" loading="lazy"><span>${esc(g.title)}</span></a>`;
const grid = (l) => `<div class="grid">${l.map(card).join('')}</div>`;
const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const pickBy = (arr, key) => arr[hash(key) % arr.length];

function write(rel, html) {
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
}

function gamePage(g) {
  const [catTitle, catText] = CAT[g.cat];
  const play = SITE.hihi + g.slug + '/';
  const intro = pickBy([
    `${g.title} adalah salah satu game di kategori ${g.cat} yang bisa kamu mainkan gratis di browser HP maupun PC.`,
    `Cari ${catTitle.toLowerCase()}? ${g.title} bisa langsung dimainkan gratis tanpa mengunduh aplikasi.`,
    `${g.title} termasuk ${catTitle.toLowerCase()} yang ringan dan bisa dimainkan kapan saja di browser.`,
  ], g.slug);
  const related = games.filter((x) => x.cat === g.cat && x.slug !== g.slug).slice(0, 9);
  const more = related.length < 9 ? games.filter((x) => x.cat !== g.cat).sort((a, b) => hash(a.slug + g.slug) - hash(b.slug + g.slug)).slice(0, 9 - related.length) : [];
  const desc = clip(`Main ${g.title} gratis di browser HP & PC. ${g.desc}`, 155);
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'VideoGame', name: g.title, description: g.desc, image: g.img, url: SITE.url + `/game/${g.slug}/`, genre: g.cat, gamePlatform: ['Web browser', 'Android', 'iOS'], applicationCategory: 'Game', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'IDR' }, inLanguage: 'id-ID' },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Beranda', item: SITE.url + '/' },
      { '@type': 'ListItem', position: 2, name: g.cat, item: SITE.url + `/kategori/${g.catSlug}/` },
      { '@type': 'ListItem', position: 3, name: g.title, item: SITE.url + `/game/${g.slug}/` }] }] };
  const body = `<div class="crumb"><a href="/">Beranda</a> › <a href="/kategori/${g.catSlug}/">${esc(g.cat)}</a> › ${esc(g.title)}</div>
<div class="game"><div><div class="hero"><img class="bg" src="${esc(g.img)}" alt="" aria-hidden="true" width="512" height="512"><div class="c"><img src="${esc(g.img)}" alt="${esc(g.title)}" width="170" height="170"><h1>${esc(g.title)}</h1><a class="btn" href="${play}" rel="noopener">▶ Main sekarang</a></div></div>
<article class="box"><h2>Tentang ${esc(g.title)}</h2><p>${esc(intro)} ${esc(g.desc)}</p>
<h2>Cara bermain</h2><ol><li>Tekan tombol <b>Main sekarang</b>. Game akan terbuka di Game HiHi.</li><li>Tunggu game selesai dimuat, lalu ikuti petunjuk di layar.</li><li>Di HP, gunakan sentuhan; di PC, gunakan mouse atau keyboard sesuai petunjuk game.</li></ol>
<h2>Kategori ${esc(g.cat)}</h2><p>${esc(catText)} Lihat semua <a href="/kategori/${g.catSlug}/">${esc(catTitle.toLowerCase())}</a>.</p>
<h2>Info game</h2><ul><li>Harga: gratis</li><li>Perangkat: browser HP, tablet, dan PC</li><li>Bahasa: Indonesia</li><li>Dimainkan di: <a href="${play}">Game HiHi</a></li></ul></article></div>
<aside class="side"><h2 class="sec">Game serupa</h2>${grid(related.concat(more))}</aside></div>`;
  return layout({ title: clip(`${g.title} – Main Gratis | ${SITE.name}`, 60), desc, canon: `/game/${g.slug}/`, body, active: g.catSlug, ld, image: g.img });
}

function listPage({ title, h1, desc, canon, list, lead, active, robots }) {
  return layout({ title, desc, canon, active, robots, body: `<h1>${esc(h1)}</h1><p class="lead">${esc(lead)}</p>${grid(list)}` });
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync('static', OUT, { recursive: true });

const latest = [...games];
const picks = cats.flatMap((c) => c.list.slice(0, 3));
const home = `<h1>MainSeru Games</h1><p class="lead">MainSeru Games adalah kumpulan game HTML5 gratis karya tim Game HiHi: game 2048, asah otak, simulasi warung dan usaha, aksi, sampai game papan klasik. Semua bisa dimainkan langsung di browser HP maupun PC, tanpa download, tanpa install, dan tanpa membuat akun. Pilih game di bawah, lalu tekan <b>Main sekarang</b>.</p>
<h2 class="sec">⭐ Pilihan editor <a href="/pilihan/">Lihat semua</a></h2>${grid(picks.slice(0, 16))}
<h2 class="sec">🆕 Game terbaru <a href="/terbaru/">Lihat semua</a></h2>${grid(latest.slice(0, 24))}
${cats.map((c) => `<h2 class="sec">${esc(c.name)} <a href="/kategori/${c.slug}/">Lihat semua</a></h2>${grid(c.list.slice(0, 8))}`).join('')}
<article class="box"><h2>Kenapa main di MainSeru Games?</h2><p>Semua game di sini dibuat oleh tim Game HiHi dan dirancang ringan untuk HP Android, iPhone, maupun laptop. Banyak di antaranya bertema Indonesia, seperti warung, kos-kosan, sawah, dan jajanan khas. Tidak ada aplikasi yang perlu dipasang: cukup buka browser dan mulai bermain.</p>
<h2>Tips bermain di browser</h2><ul><li>Gunakan Chrome, Safari, atau Firefox versi terbaru.</li><li>Aktifkan layar penuh untuk pengalaman terbaik di HP.</li><li>Koneksi stabil membantu game 3D dimuat lebih cepat.</li></ul></article>`;
write('index.html', layout({ title: 'MainSeru Games – Game HTML5 Gratis Tanpa Download', desc: 'Main game HTML5 gratis tanpa download di MainSeru Games: 2048, asah otak, simulasi warung, aksi, dan game papan. Langsung di browser HP & PC.', canon: '/', body: home,
  ld: { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: SITE.url + '/', inLanguage: 'id-ID', potentialAction: { '@type': 'SearchAction', target: SITE.url + '/cari/?q={q}', 'query-input': 'required name=q' } } }));

write('terbaru/index.html', listPage({ title: `Game Terbaru – ${SITE.name}`, h1: 'Game Terbaru', desc: 'Daftar game HTML5 terbaru dari tim Game HiHi yang bisa dimainkan gratis di browser HP dan PC tanpa download.', canon: '/terbaru/', list: latest, lead: 'Game baru ditambahkan secara rutin. Urutan dari yang paling baru dirilis.' }));
write('pilihan/index.html', listPage({ title: `Pilihan Editor – ${SITE.name}`, h1: 'Pilihan Editor', desc: 'Pilihan editor MainSeru Games: beberapa game terbaik dari setiap kategori, gratis dimainkan di browser tanpa download.', canon: '/pilihan/', list: picks, lead: 'Beberapa game dari setiap kategori yang kami rekomendasikan untuk dicoba lebih dulu.' }));
for (const c of cats) {
  const [t, txt] = CAT[c.name];
  write(`kategori/${c.slug}/index.html`, listPage({ title: clip(`${t} Gratis – ${SITE.name}`, 60), h1: t, desc: clip(`${c.list.length} ${t.toLowerCase()} gratis di MainSeru Games. ${txt}`, 158), canon: `/kategori/${c.slug}/`, list: c.list, lead: `${c.list.length} game. ${txt}`, active: c.slug, robots: c.list.length < 3 ? 'noindex,follow' : 'index,follow' }));
}
for (const g of games) write(`game/${g.slug}/index.html`, gamePage(g));

write('search.json', JSON.stringify(games.map((g) => ({ s: g.slug, t: g.title, i: g.img, c: g.cat }))));
write('cari/index.html', layout({ title: `Cari Game – ${SITE.name}`, desc: 'Cari game HTML5 gratis di MainSeru Games.', canon: '/cari/', robots: 'noindex,follow', body: `<h1>Cari game</h1><p class="lead" id="info">Ketik nama game di kotak pencarian.</p><div class="grid" id="r"></div>
<script>(async()=>{const q=new URLSearchParams(location.search).get('q')||'';document.querySelector('form.s input').value=q;if(!q)return;const d=await (await fetch('/search.json')).json();const k=q.toLowerCase();const r=d.filter(g=>(g.t+' '+g.c).toLowerCase().includes(k));document.getElementById('info').textContent=r.length+' hasil untuk "'+q+'"';document.getElementById('r').innerHTML=r.map(g=>'<a class="card" href="/game/'+g.s+'/"><img src="'+g.i+'" alt="" loading="lazy"><span>'+g.t.replace(/</g,'&lt;')+'</span></a>').join('')})()</script>` }));
const simple = (slug, h1, html, desc) => write(`${slug}/index.html`, layout({ title: `${h1} – ${SITE.name}`, desc, canon: `/${slug}/`, body: `<article class="box"><h1 style="text-align:left">${h1}</h1>${html}</article>` }));
simple('tentang', 'Tentang MainSeru Games', `<p>MainSeru Games adalah bagian dari jaringan MainSeru yang mengumpulkan game HTML5 buatan tim Game HiHi. Setiap game di sini dimainkan langsung di <a href="${SITE.hihi}">Game HiHi</a>, gratis dan tanpa download.</p><p>Kami menulis deskripsi singkat dalam bahasa Indonesia agar kamu lebih mudah memilih game yang cocok sebelum bermain.</p>`, 'Tentang MainSeru Games: kumpulan game HTML5 gratis buatan tim Game HiHi yang bisa dimainkan langsung di browser HP dan PC.');
simple('privasi', 'Kebijakan Privasi', `<p>Situs ini tidak meminta pendaftaran dan tidak mengumpulkan data pribadi. Saat kamu menekan tombol main, kamu akan diarahkan ke Game HiHi yang memiliki kebijakan privasinya sendiri.</p>`, 'Kebijakan privasi MainSeru Games: tidak ada pendaftaran dan tidak ada pengumpulan data pribadi di situs ini.');
write('404.html', layout({ title: `Halaman tidak ditemukan – ${SITE.name}`, desc: 'Halaman tidak ditemukan.', canon: '/404.html', robots: 'noindex', body: `<h1>Halaman tidak ditemukan</h1><p class="lead">Coba kembali ke <a href="/">beranda</a> atau cari game lain.</p>${grid(latest.slice(0, 12))}` }));

const urls = ['/', '/terbaru/', '/pilihan/', '/tentang/', '/privasi/', ...cats.filter((c) => c.list.length >= 3).map((c) => `/kategori/${c.slug}/`), ...games.map((g) => `/game/${g.slug}/`)];
const today = new Date().toISOString().slice(0, 10);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${SITE.url}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
console.log(`OK: ${games.length} game, ${cats.length} kategori, ${urls.length} URL di sitemap.`);
