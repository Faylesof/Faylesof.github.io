// Builds the public site (app-ads.txt + privacy policy) from the game's own policy text.
import fs from 'node:fs';
const mod = await import('file:///C:/Users/esref/Projects/flip-card/src/legal/privacy.ts');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const page = (lang) => {
  const p = mod.privacyPolicy(lang);
  const title = lang === 'tr' ? 'Flip Card – Gizlilik Politikası' : 'Flip Card – Privacy Policy';
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title>
<style>body{font-family:system-ui,sans-serif;max-width:720px;margin:40px auto;padding:0 20px;line-height:1.6;color:#2b2140}h1{color:#5A3CCB}h2{margin-top:28px}</style></head><body>
<h1>${title}</h1><p><em>${esc(p.date)}</em></p>
${p.sections.map((s) => `<h2>${esc(s.title)}</h2>${s.body.map((b) => `<p>${esc(b)}</p>`).join('')}`).join('\n')}
<h2>${esc(p.contactTitle)}</h2><p><a href="mailto:${mod.CONTACT_EMAIL}">${mod.CONTACT_EMAIL}</a></p>
<p><a href="${lang === 'tr' ? 'privacy-en.html' : 'privacy.html'}">${lang === 'tr' ? 'English' : 'Türkçe'}</a></p></body></html>`;
};
const out = 'C:/Users/esref/Projects/site-faylesof';
fs.writeFileSync(`${out}/privacy.html`, page('tr'));
fs.writeFileSync(`${out}/privacy-en.html`, page('en'));
fs.writeFileSync(`${out}/app-ads.txt`, 'google.com, pub-5361880202864710, DIRECT, f08c47fec0942fa0\n');
fs.writeFileSync(`${out}/index.html`, `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Faylesof Apps</title>
<style>body{font-family:system-ui,sans-serif;max-width:720px;margin:40px auto;padding:0 20px;line-height:1.6;color:#2b2140}h1{color:#5A3CCB}</style></head><body>
<h1>Faylesof Apps</h1><h2>Flip Card – Kart Eşleştirme</h2>
<p><a href="https://play.google.com/store/apps/details?id=com.uzunez.colorgame">Google Play</a></p>
<p><a href="privacy.html">Gizlilik Politikası</a> · <a href="privacy-en.html">Privacy Policy</a></p></body></html>`);
fs.writeFileSync(`${out}/.nojekyll`, '');
console.log('built');
