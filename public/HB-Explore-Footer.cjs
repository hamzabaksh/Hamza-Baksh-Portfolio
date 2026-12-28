/* Hamza Baksh portfolio: refine shared Explore navigation without changing other footer content. */
const fs = require('node:fs');
const path = require('node:path');
const page = 'src/HBHome.tsx';
const style = 'src/HBHome.css';
if (!fs.existsSync('package.json') || !fs.existsSync(page) || !fs.existsSync(style)) {
  throw Error('Run inside the main portfolio folder. No changes made.');
}
const before = fs.readFileSync(page, 'utf8');
const beforeCSS = fs.readFileSync(style, 'utf8');
const navPattern = /<nav\b[^>]*\baria-label=["']Footer navigation["'][^>]*>[\s\S]*?<\/nav>/;
const oldNav = before.match(navPattern);
if (!oldNav || !before.includes('hbFinalSignature')) {
  throw Error('Expected shared final footer not found. No changes made.');
}
const entries = [
  ['home', '#home', 'Home'],
  ['projects', '#development', 'Projects'],
  ['about', '#about', 'About me'],
  ['contact', '#contact', 'Contact']
];
const actual = [...oldNav[0].matchAll(/\bhref=["']([^"']+)["']/g)].map(m => m[1]);
if (actual.length !== 4 || entries.some((entry, i) => actual[i] !== entry[1])) {
  throw Error('Footer navigation links differ from expected version. No changes made.');
}

let updated = before;
const marker = '/* HB EXPLORE ACTIVE STATE */';
const nav = '<nav className="hfNav hfExplore" aria-label="Footer navigation">\n' +
  '    <h3><span aria-hidden="true">\u2014</span><span>Explore</span></h3>\n' +
  entries.map(([key, href, label]) => {
    const click = key === 'home' ? ' onClick={()=>window.scrollTo(0,0)}' : '';
    return '    <a href="' + href + '"' + click + ' aria-current={hbFooterActive === "' + key +
      '" ? "page" : undefined}><span>' + label +
      '</span><span className="hfExploreIndicator" aria-hidden="true">{hbFooterActive === "' + key +
      '" ? <i/> : "\u2197"}</span></a>';
  }).join('\n') + '\n   </nav>';
updated = updated.replace(navPattern, () => nav);
if (!updated.includes(marker)) {
  const signature = /export\s+function\s+HBSignature\s*\(\s*\)\s*\{/;
  if (!signature.test(updated)) throw Error('Shared footer component differs. No changes made.');
  const hooks = `
 ${marker}
 const [hbFooterHash,setHbFooterHash] = hbFooterUseState(() => typeof window === "undefined" ? "" : window.location.hash.toLowerCase())
 hbFooterUseEffect(() => {
  const sync = () => setHbFooterHash(window.location.hash.toLowerCase())
  sync()
  window.addEventListener("hashchange",sync)
  window.addEventListener("popstate",sync)
  return () => {
   window.removeEventListener("hashchange",sync)
   window.removeEventListener("popstate",sync)
  }
 },[])
 const hbFooterActive = hbFooterHash === "" || hbFooterHash === "#home" ? "home"
  : hbFooterHash === "#about" ? "about"
  : hbFooterHash === "#contact" ? "contact"
  : ["#work","#development","#graphic-design","#photography","#films","#projects"].includes(hbFooterHash) ? "projects" : ""
`;
  updated = 'import { useState as hbFooterUseState, useEffect as hbFooterUseEffect } from "react"\n' +
    updated.replace(signature, m => m + hooks);
}

const start = '/* HB EXPLORE NAVIGATION START */';
const end = '/* HB EXPLORE NAVIGATION END */';
const newCSS = `
${start}
.hbFinalSignature .hfExplore {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0;
  min-width: 0;
}
.hbFinalSignature .hfExplore h3 {
  display: flex;
  align-items: baseline;
  gap: 7px;
  color: #8b6500;
  font-size: clamp(14px, 1.13vw, 20px);
  font-weight: 850;
  margin: 0 0 16px;
  line-height: 1.25;
}
.hbFinalSignature .hfExplore h3 > span:last-child {
  text-decoration: underline;
  text-decoration-thickness: 1.5px;
  text-underline-offset: 4px;
}
.hbFinalSignature .hfExplore > a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 36px;
  box-sizing: border-box;
  gap: 8px;
  padding: 5px 0;
  color: #111;
  font-size: clamp(16px, 1.3vw, 23px);
  font-weight: 600;
  line-height: 1.18;
  text-decoration: none;
}
.hbFinalSignature .hfExplore > a + a {
  border-top: 1px solid #1112;
}
.hbFinalSignature .hfExploreIndicator {
  display: grid;
  place-items: center;
  flex: none;
  width: 20px;
  color: #6a675e;
  font-family: Arial, sans-serif;
  font-weight: 500;
  font-size: 16px;
  line-height: 1;
}
.hbFinalSignature .hfExploreIndicator i {
  display: block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #2635ff;
}
.hbFinalSignature .hfExplore > a[aria-current="page"],
.hbFinalSignature .hfExplore > a:hover,
.hbFinalSignature .hfExplore > a:focus-visible,
.hbFinalSignature .hfExplore > a:hover .hfExploreIndicator {
  color: #2635ff;
}
@media(max-width:760px) {
  .hbFinalSignature .hfExplore h3 { margin-bottom: 12px; }
  .hbFinalSignature .hfExplore > a { min-height: 40px; padding: 4px 0; font-size: 15px; }
  .hbFinalSignature .hfExploreIndicator { width: 16px; font-size: 15px; }
}
${end}
`;
let base = beforeCSS;
const s = base.indexOf(start);
const e = base.indexOf(end);
if ((s < 0) !== (e < 0) || (s >= 0 && e < s)) throw Error('Existing style block incomplete. No files changed.');
if (s >= 0) base = base.slice(0,s) + base.slice(e + end.length);
const nextCSS = base.trimEnd() + '\n\n' + newCSS.trim() + '\n';
if (updated === before && nextCSS === beforeCSS) {
  console.log('Explore footer already updated.'); process.exit(0);
}

const backup = path.join('hb-footer-backup-' + Date.now());
fs.mkdirSync(backup,{recursive:true});
fs.copyFileSync(page,path.join(backup,'HBHome.tsx'));
fs.copyFileSync(style,path.join(backup,'HBHome.css'));
try {
  fs.writeFileSync(page,updated,'utf8');
  fs.writeFileSync(style,nextCSS,'utf8');
} catch (error) {
  fs.writeFileSync(page,before);
  fs.writeFileSync(style,beforeCSS);
  throw error;
}
console.log('Explore footer updated for Home and Contact. Backup: ' + backup);
