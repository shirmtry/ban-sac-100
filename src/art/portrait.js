import { EXPRESSIONS } from '../data/characters.js';

const escapeXml = value => String(value).replace(/[<>&"']/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c]));
function shade(hex, amount) {
  const value = parseInt(hex.slice(1),16);
  return '#' + [16,8,0].map(n => Math.max(0, Math.min(255, ((value>>n)&255)+amount)).toString(16).padStart(2,'0')).join('');
}
function hairBack(c) {
  const color = c.hair;
  switch(c.hairStyle) {
    case 'long': return `<path d="M143 192Q132 79 256 77T373 195L382 348Q340 374 321 326L186 330Q142 366 132 337Z" fill="${color}"/>`;
    case 'bob': return `<path d="M136 203Q127 78 256 76Q386 77 376 209L384 297Q351 323 327 296H177Q148 324 128 297Z" fill="${color}"/>`;
    case 'bun': return `<circle cx="267" cy="90" r="48" fill="${color}"/><path d="M239 65q40-6 50 29" stroke="${shade(color,18)}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
    case 'ponytail': return `<path d="M337 133Q427 114 407 214Q392 274 416 306Q337 313 342 205Z" fill="${color}"/><circle cx="358" cy="159" r="14" fill="${c.accent}"/>`;
    case 'pigtails': return `<path d="M160 166Q82 151 94 228Q104 263 82 291Q159 290 166 213M350 166Q429 151 417 228Q408 263 430 291Q353 290 346 213" fill="${color}"/><path d="m139 186 26 7m183 0 25-7" stroke="${c.accent}" stroke-width="12" stroke-linecap="round"/>`;
    case 'braids': return [163,349].map(x => `<path d="M${x} 191v157" stroke="${color}" stroke-width="37" stroke-linecap="round"/>${[233,259,285,311].map((y,i)=>`<ellipse cx="${x+(i%2 ? 4:-4)}" cy="${y}" rx="21" ry="18" fill="${shade(color,i%2?5:-8)}"/>`).join('')}<path d="M${x-13} 340h26" stroke="${c.accent}" stroke-width="10" stroke-linecap="round"/>`).join('');
    default: return '';
  }
}
function hairFront(c) {
  const color = c.hair, light = shade(color,16);
  const cap = `<path d="M148 203Q127 123 185 93Q243 59 313 91Q386 114 365 204L344 177Q337 128 298 135Q233 154 171 160L165 209Z" fill="${color}"/>`;
  switch(c.hairStyle) {
    case 'curls': return cap + Array.from({length:10},(_,i)=>`<circle cx="${154+i*22.5}" cy="${134-Math.sin(i/9*Math.PI)*43}" r="${25+(i%3)*3}" fill="${i%3 ? color : light}"/>`).join('');
    case 'spikes': return `<path d="M148 207 137 150 161 157 151 110 189 127 197 76 232 108 261 65 283 108 325 81 324 123 368 111 355 153 376 158 363 207 344 174 337 152 176 160 166 207Z" fill="${color}"/><path d="m201 129 29-7m38-1 31 10" stroke="${light}" stroke-width="9" stroke-linecap="round"/>`;
    case 'crop': return `<path d="M149 205Q127 133 184 98Q246 63 310 94Q382 125 364 205L346 187 342 151Q259 168 172 151L167 205Z" fill="${color}"/><path d="M183 125q67-30 137 2" stroke="${light}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    case 'part': return `<path d="M149 206Q119 125 192 92Q253 58 318 94Q388 128 364 205L344 177Q332 141 270 128Q217 157 172 157L168 207Z" fill="${color}"/><path d="m269 98-2 29M189 129q36-7 59-20" stroke="${light}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
    case 'wave': return cap + `<path d="M161 151Q167 89 225 90Q268 89 282 117Q240 167 181 165Z" fill="${color}"/><path d="M181 132q37-25 67-17" stroke="${light}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
    case 'bob': return `<path d="M148 209Q123 123 191 92Q253 63 318 95Q384 130 363 209L342 187 339 155Q277 171 211 151L173 164 168 209Z" fill="${color}"/><path d="m192 114 4 24m29-34 2 37m30-40v42" stroke="${light}" stroke-width="7" stroke-linecap="round"/>`;
    default: return cap + `<path d="M153 168Q146 107 219 88Q260 79 301 104Q251 156 171 169Z" fill="${color}"/><path d="M179 138q49-34 91-32" fill="none" stroke="${light}" stroke-width="10" stroke-linecap="round"/>`;
  }
}
function eyes(c,e) {
  const x1 = 256-c.eyeSpacing*153, x2 = 256+c.eyeSpacing*153;
  const y = 218, sleepy = e==='sleepy', laugh=e==='laugh';
  const eye=(x,left)=> {
    if (laugh || (e==='wink' && !left)) return `<path d="M${x-13} ${y+2}q13-18 26 0" stroke="#332c2c" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    if(sleepy) return `<path d="M${x-13} ${y}q13 8 26 0" stroke="#332c2c" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    return `<ellipse cx="${x}" cy="${y}" rx="${e==='surprised'?14:12}" ry="${e==='surprised'?19:15}" fill="#fffaf4"/><ellipse cx="${x+1}" cy="${y+1}" rx="7.4" ry="${e==='surprised'?10:10.5}" fill="#30292a"/><circle cx="${x+3}" cy="${y-3}" r="2.6" fill="white"/>${c.female?`<path d="M${x-11} ${y-8}l-4-5" stroke="#332c2c" stroke-width="3" stroke-linecap="round"/>`:''}`;
  };
  let brows;
  if(e==='angry') brows=`M${x1-15} 191l29 9M${x2-14} 200l29-9`;
  else if(e==='sad') brows=`M${x1-15} 199q14 0 29-12M${x2-14} 187q15 12 29 12`;
  else if(e==='surprised') brows=`M${x1-15} 182q14-9 29 0M${x2-14} 182q15-9 29 0`;
  else brows=`M${x1-15} 191q14-7 29-1M${x2-14} 190q15-6 29 1`;
  return `<path d="${brows}" stroke="${c.hair}" stroke-width="6" fill="none" stroke-linecap="round"/>${eye(x1,true)}${eye(x2,false)}${e==='sad'?`<path d="M${x2+17} 240q-15 20 0 23q15-3 0-23" fill="#74b9d3"/>`:''}`;
}
function mouth(e) {
  switch(e) {
    case 'happy': return '<path d="M232 270Q256 280 280 270Q276 300 256 300Q236 300 232 270" fill="#713e3d"/><path d="M237 274q19 6 38 0l-3 8h-32Z" fill="#fffaf0"/><path d="M245 295q11-10 22 0" fill="#db7b7e"/>';
    case 'laugh': return '<path d="M227 268Q256 280 285 268Q280 309 256 309Q232 309 227 268" fill="#713e3d"/><path d="M232 273q24 7 48 0l-4 10h-40Z" fill="#fffaf0"/><ellipse cx="256" cy="300" rx="15" ry="8" fill="#dc7d82"/>';
    case 'surprised': return '<ellipse cx="256" cy="282" rx="13" ry="20" fill="#713e3d"/><ellipse cx="256" cy="294" rx="8" ry="4" fill="#d47b80"/>';
    case 'sad': return '<path d="M239 287q17-18 34 0" fill="none" stroke="#8f5450" stroke-width="5" stroke-linecap="round"/>';
    case 'angry': return '<path d="M241 283q15-9 30 0" fill="none" stroke="#8f5450" stroke-width="5" stroke-linecap="round"/>';
    case 'sleepy': return '<ellipse cx="256" cy="279" rx="9" ry="6" fill="#935a53"/>';
    case 'wink': return '<path d="M236 276q23 22 43-4" fill="none" stroke="#8f5450" stroke-width="5" stroke-linecap="round"/>';
    default: return '<path d="M241 277q15 10 30 0" fill="none" stroke="#8f5450" stroke-width="4.5" stroke-linecap="round"/>';
  }
}

export function portraitSVG(c, expression='neutral', options={}) {
  const { transparent=false, label=false }=options;
  const id = `${c.id}-${expression}`;
  const child = c.age < 10;
  const sleeves = c.shirtStyle===1;
  const aging = c.age >= 50;
  const title = `${c.name} — ${EXPRESSIONS.find(e=>e.id===expression)?.label || expression}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="600" viewBox="0 0 512 600" role="img" aria-label="${escapeXml(title)}"><title>${escapeXml(title)}</title>
  <defs>
    <linearGradient id="skin-${id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${shade(c.skin,9)}"/><stop offset="1" stop-color="${c.skin}"/></linearGradient>
    <linearGradient id="shirt-${id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${shade(c.shirt,12)}"/><stop offset="1" stop-color="${shade(c.shirt,-10)}"/></linearGradient>
  </defs>
  ${transparent?'':`<rect width="512" height="600" rx="0" fill="${c.bg}"/><circle cx="256" cy="260" r="191" fill="#fff" opacity=".22"/>`}
  <ellipse cx="256" cy="557" rx="111" ry="15" fill="#1b2924" opacity=".09"/>
  <path d="M211 422l-7 102 43 2 9-93 9 93 43-2-8-102Z" fill="${c.pants}"/>
  <path d="M205 519h40l2 23q-17 13-53 8-8-13 11-31m61 0h41l12 16q9 19-18 18l-38-8Z" fill="#faf4e8"/>
  <path d="M196 547h48m23 0h46" stroke="#d5d4c7" stroke-width="5" stroke-linecap="round"/>
  <path d="M192 348q-29 6-38 40l-13 54q-1 20 14 22 14 2 19-17l20-50m124-49q29 6 38 40l13 54q1 20-14 22-14 2-19-17l-20-50" fill="${c.skin}"/>
  <path d="M208 329q48-14 96 0 35 4 49 52l-32 19-12-25 3 65q-56 16-112 0l3-65-12 25-32-19q14-48 49-52Z" fill="url(#shirt-${id})"/>
  ${sleeves?`<path d="m178 354 29 15m99 0 29-15M206 398h101" fill="none" stroke="${c.accent}" stroke-width="10" opacity=".9"/>`:''}
  ${c.shirtStyle===2?`<path d="M213 356h86v50h-86Z" fill="${c.accent}" opacity=".8"/><circle cx="256" cy="380" r="14" fill="${c.shirt}"/>`:''}
  ${c.shirtStyle===3?`<path d="M256 346v93M213 343l21 28 22-24 22 24 22-28" fill="none" stroke="${c.accent}" stroke-width="5" stroke-linejoin="round"/><circle cx="265" cy="386" r="3" fill="${c.accent}"/>`:''}
  <path d="M235 298v33q21 28 42 0v-33Z" fill="${shade(c.skin,-8)}"/><path d="M231 331q25 30 50 0" stroke="${c.accent}" stroke-width="9" fill="none"/>
  <g transform="translate(256 212) scale(${c.headWidth} ${child ? 1.03 : c.headHeight}) translate(-256 -212)">
    ${hairBack(c)}
    <ellipse cx="151" cy="227" rx="21" ry="28" fill="${c.skin}"/><ellipse cx="361" cy="227" rx="21" ry="28" fill="${c.skin}"/>
    <path d="M149 220q15-10 14 13m201-13q-15-10-14 13" fill="none" stroke="${shade(c.skin,-25)}" stroke-width="4" stroke-linecap="round"/>
    <path d="M150 190Q145 94 256 94Q367 94 362 190L357 251Q346 319 256 327Q166 319 155 251Z" fill="url(#skin-${id})"/>
    <ellipse cx="190" cy="255" rx="22" ry="12" fill="#d5786c" opacity="${child ? '.32':'.2'}"/><ellipse cx="322" cy="255" rx="22" ry="12" fill="#d5786c" opacity="${child ? '.32':'.2'}"/>
    ${c.freckles?`<g fill="${shade(c.skin,-45)}" opacity=".65">${[[-68,249],[-56,254],[-77,258],[68,249],[56,254],[77,258]].map(([x,y])=>`<circle cx="${256+x}" cy="${y}" r="2.5"/>`).join('')}</g>`:''}
    ${aging?`<g stroke="${shade(c.skin,-25)}" stroke-width="2" fill="none" opacity=".55"><path d="M231 170q25-5 50 0M236 178q20-4 40 0M186 225l-9 2m10 4-8 6m147-12 9 2m-10 4 8 6M218 269q-7 17 2 26m74-26q7 17-2 26"/></g>`:''}
    ${eyes(c,expression)}
    <path d="M255 231q-9 19-4 22 7 3 14-1" fill="none" stroke="${shade(c.skin,-32)}" stroke-width="4" stroke-linecap="round"/>
    ${c.beard?`<path d="M181 258q15 64 75 64t75-64l-14 17q-24 2-35-6-26-10-52 0-19 9-35 6Z" fill="${c.hair}" opacity=".83"/>`:''}
    ${mouth(expression)}
    ${c.glasses?`<g fill="none" stroke="#514f4b" stroke-width="4.5"><rect x="187" y="199" width="54" height="42" rx="17"/><rect x="271" y="199" width="54" height="42" rx="17"/><path d="M241 215q15-9 30 0M187 213l-25-6m163 6 25-6"/></g>`:''}
    ${hairFront(c)}
    ${c.earrings?`<circle cx="151" cy="251" r="7" fill="${c.accent}"/><circle cx="361" cy="251" r="7" fill="${c.accent}"/>`:''}
  </g>
  ${label?`<text x="256" y="587" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#35463c">${escapeXml(title)}</text>`:''}
  </svg>`;
}
export const svgDataURL = svg => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
export function expressionSheetSVG(c) {
  const cells=EXPRESSIONS.map((e,i)=>`<g transform="translate(${(i%4)*512} ${Math.floor(i/4)*640})">${portraitSVG(c,e.id).replace(/<svg[^>]*>/,'<g>').replace('</svg>','</g>')}<text x="256" y="625" text-anchor="middle" font-size="21" font-family="sans-serif" fill="#23372d">${escapeXml(e.label)}</text></g>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="2048" height="1280" viewBox="0 0 2048 1280"><title>${escapeXml(c.name)} — 8 biểu cảm</title><rect width="2048" height="1280" fill="${c.bg}"/>${cells}</svg>`;
}
