import './style.css';
import { CHARACTERS, CHARACTER_BY_ID, EXPRESSIONS, normalize } from './data/characters.js';
import { portraitSVG, svgDataURL } from './art/portrait.js';
import { icon } from './icons.js';

const BASE=import.meta.env.BASE_URL;
const asset=(c,kind,expression='neutral',format)=>`${BASE}characters/${c.id}/${kind==='model'?'model.glb':`${kind}/${expression}.${format||(kind==='2d'?'svg':'png')}`}`;
const repository='https://github.com/shirmtry/ban-sac-100';
const app=document.querySelector('#app');
let favorites=new Set();
try{favorites=new Set(JSON.parse(localStorage.getItem('ban-sac-favorites')||'[]'));}catch{}
const state={search:'',gender:'all',age:'all',expression:'neutral',view:'2d',favorites:false,visible:24};
let heroStage, modalStage, activeCharacter, activeExpression='neutral', modalView='2d', previousFocus, toastTimer, modalRenderVersion=0;

app.innerHTML=`
  <a class="skip-link" href="#collection">Đến bộ sưu tập</a>
  <header class="site-header shell">
    <a class="brand" href="#" aria-label="Bản Sắc — Trang chủ"><span class="brand-mark" aria-hidden="true">✳</span><span>bản sắc<span class="brand-dot">.</span></span></a>
    <nav aria-label="Điều hướng chính"><a class="nav-active" href="#collection">Bộ sưu tập <span>100</span></a><a href="#about">Chuyện của Bản Sắc</a></nav>
    <a class="source-link" href="${repository}" target="_blank" rel="noopener">${icon('github')}<span>Mã nguồn</span>${icon('arrow')}</a>
  </header>
  <main>
    <section class="hero shell" aria-labelledby="hero-title">
      <div class="hero-copy">
        <div class="eyebrow"><span class="status-dot"></span> 100 NHÂN VẬT. VÔ VÀN CẢM XÚC.</div>
        <h1 id="hero-title">Mỗi gương mặt,<br>một <span>câu chuyện.</span><svg class="title-underline" viewBox="0 0 400 20" aria-hidden="true"><path d="M5 13Q200-3 395 10"/></svg></h1>
        <p>Một thế giới nhỏ, đầy sắc thái. Khám phá 100 nhân vật Việt với hình ảnh 2D, mô hình 3D và những cảm xúc rất đời thường.</p>
        <div class="hero-actions"><a class="button primary" href="#collection">Khám phá bộ sưu tập ${icon('right')}</a><span class="license-note">${icon('check')} Tự do sáng tạo · CC0</span></div>
        <div class="hero-community"><div class="avatar-stack">${[0,3,22,69].map(i=>`<span style="background:${CHARACTERS[i].bg}"><img src="${svgDataURL(portraitSVG(CHARACTERS[i],'happy'))}" alt="" /></span>`).join('')}</div><div><strong>Khác biệt làm nên bản sắc.</strong><span>Đủ giới tính. Đủ thế hệ. Đủ cảm xúc.</span></div></div>
      </div>
      <div class="hero-art">
        <div class="art-orbit orbit-one"></div><div class="art-orbit orbit-two"></div>
        <span class="hero-art-label"><span class="status-dot"></span> CHARACTER STUDIO / 001</span>
        <div id="hero-stage" class="hero-stage" aria-label="Nhân vật 3D tương tác"></div>
        <div class="hero-2d-card"><img src="${svgDataURL(portraitSVG(CHARACTERS[3],'wink'))}" alt="Tuệ Lâm — minh họa 2D"/><span>${icon('image')} 2D illustration</span><span class="pin"></span></div>
        <span class="art-spark spark-one">✳</span><span class="art-spark spark-two">✦</span>
        <div class="hero-greeting"><span>👋</span><div>Xin chào, mình là<strong>Minh An!</strong></div><span class="greeting-age">5 tuổi</span></div>
        <div class="hero-expression-controls" aria-label="Đổi biểu cảm nhân vật nổi bật">${['happy','surprised','wink'].map(id=>{const e=EXPRESSIONS.find(e=>e.id===id);return `<button data-hero-expression="${id}" title="${e.label}" aria-label="${e.label}" class="${id==='happy'?'active':''}">${e.icon}</button>`;}).join('')}</div>
        <div class="hero-rotate-label">${icon('rotate')} Kéo để xoay 360°</div>
        <span class="art-number">01 / 100</span>
      </div>
    </section>
    <section class="stats shell" aria-label="Thông tin bộ sưu tập"><div><strong>100<span>✳</span></strong><span>nhân vật nguyên bản</span></div><div><strong>800</strong><span>biểu cảm mỗi chiều</span></div><div><strong>2D <small>+</small> 3D</strong><span>hai cách khám phá</span></div><div><strong>05</strong><span>thế hệ, cùng kết nối</span></div><div class="stats-note">Ai cũng có<br>một sắc màu riêng. ${icon('spark')}</div></section>
    <section id="collection" class="collection shell" aria-labelledby="collection-title">
      <div class="collection-heading"><div><div class="eyebrow">BỘ SƯU TẬP NHÂN VẬT</div><h2 id="collection-title">Gặp gỡ 100 bản sắc<span>.</span></h2><p>Chọn một gương mặt. Khám phá cả một thế giới.</p></div><div class="view-switch" role="group" aria-label="Chế độ hiển thị"><button data-view="2d" class="active" aria-pressed="true">${icon('image')} Minh họa 2D</button><button data-view="3d" aria-pressed="false">${icon('cube')} Mô hình 3D</button></div></div>
      <div class="filter-toolbar"><label class="search-box">${icon('search')}<input id="search" type="search" placeholder="Tìm tên, nghề nghiệp, tính cách..." aria-label="Tìm nhân vật" autocomplete="off"/><span>⌘ K</span></label><div class="gender-filter" role="group" aria-label="Giới tính"><button data-gender="all" class="active" aria-pressed="true">Tất cả</button><button data-gender="Nam" aria-pressed="false">Nam</button><button data-gender="Nữ" aria-pressed="false">Nữ</button></div><label class="age-filter"><select id="age-filter" aria-label="Lọc theo độ tuổi"><option value="all">Mọi độ tuổi</option>${['Trẻ em','Thiếu niên','Thanh niên','Trung niên','Cao tuổi'].map(a=>`<option>${a}</option>`).join('')}</select>${icon('chevron')}</label><button id="favorites-filter" class="favorites-filter" aria-label="Chỉ hiện nhân vật yêu thích" aria-pressed="false" title="Yêu thích">${icon('heart')}<span id="favorite-count">${favorites.size}</span></button></div>
      <div class="expression-toolbar"><span class="expression-label">MỘT CHÚT CẢM XÚC</span><div class="expression-chips" role="group" aria-label="Chọn biểu cảm">${EXPRESSIONS.map((e,i)=>`<button data-expression="${e.id}" aria-pressed="${i===0}" class="${i===0?'active':''}"><span>${e.icon}</span>${e.label}</button>`).join('')}</div></div>
      <div class="results-bar"><p id="results-count" aria-live="polite"></p><span>${icon('spark')} Mỗi nhân vật là một điều duy nhất</span></div>
      <div id="character-grid" class="character-grid"></div>
      <div id="load-more-area" class="load-more-area"></div>
    </section>
    <section id="about" class="about shell"><div class="about-heading"><span class="about-asterisk">✳</span><div><div class="eyebrow">DÀNH CHO NHỮNG Ý TƯỞNG CỦA BẠN</div><h2>Mang một chút bản sắc<br>vào điều bạn tạo ra.</h2></div></div><div class="about-copy"><p>Từ em bé tò mò đến người giữ ký ức. 100 nhân vật, 50 nam, 50 nữ, từ 5 đến 84 tuổi. Cùng một người, cùng nét riêng, trong cả thế giới 2D và 3D.</p><p>Tải ảnh SVG, PNG, bảng biểu cảm hoặc mô hình GLB. Dùng cho minh họa, trò chơi, bài thuyết trình hay câu chuyện tiếp theo của bạn.</p><a href="${repository}/releases/latest" target="_blank" rel="noopener" class="button dark">Tải trọn bộ tài nguyên ${icon('download')}</a><span class="about-license">${icon('check')} CC0 1.0 · Miễn phí, kể cả mục đích thương mại</span></div></section>
  </main>
  <footer class="footer shell"><a class="brand" href="#"><span class="brand-mark">✳</span><span>bản sắc.</span></a><p>100 con người. Ngàn câu chuyện.</p><a href="${repository}" target="_blank" rel="noopener">Được tạo để sẻ chia ${icon('arrow')}</a><span>© 2026 Bản Sắc · CC0</span></footer>
  <dialog id="character-dialog" class="character-dialog" aria-labelledby="dialog-name"><div id="dialog-content"></div></dialog>
  <div id="toast" class="toast" role="status" aria-live="polite"></div>
`;

function getFiltered() {
  const q=normalize(state.search);
  return CHARACTERS.filter(c=>(state.gender==='all'||c.gender===state.gender)&&(state.age==='all'||c.ageGroup===state.age)&&(!state.favorites||favorites.has(c.id))&&(!q||normalize(`${c.name} ${c.role} ${c.trait} ${c.age} ${c.id}`).includes(q)));
}
function renderGrid() {
  const filtered=getFiltered(),shown=filtered.slice(0,state.visible),expression=EXPRESSIONS.find(e=>e.id===state.expression);
  document.querySelector('#results-count').innerHTML=`<strong>${filtered.length}</strong> nhân vật <span>· ${expression.label} · ${state.view.toUpperCase()}</span>`;
  document.querySelector('#character-grid').innerHTML=shown.length?shown.map(c=>`<article class="character-card" style="--card-bg:${c.bg}"><div class="card-art"><button class="card-open" data-open="${c.id}" aria-label="Khám phá ${c.name}, ${c.age} tuổi, ${c.gender}, ${expression.label}"><img src="${asset(c,state.view,state.expression)}" alt="${c.name} — ${expression.label}, ${state.view.toUpperCase()}" loading="lazy" width="512" height="600"/></button><span class="card-id">${String(c.number).padStart(3,'0')}</span><button class="favorite-button ${favorites.has(c.id)?'is-favorite':''}" data-favorite="${c.id}" aria-label="${favorites.has(c.id)?'Bỏ yêu thích':'Yêu thích'} ${c.name}" aria-pressed="${favorites.has(c.id)}">${icon('heart')}</button><span class="card-type">${state.view.toUpperCase()}</span><span class="card-trait">${c.trait}</span></div><button class="card-info" data-open="${c.id}" aria-label="Xem chi tiết ${c.name}"><div><h3>${c.name}</h3><p>${c.age} tuổi <span>·</span> ${c.gender} <span>·</span> ${c.ageGroup}</p></div><span class="card-arrow">${icon('arrow')}</span></button></article>`).join(''):`<div class="empty-state">${icon('search')}<h3>Chưa tìm thấy gương mặt này</h3><p>Thử tên khác hoặc mở rộng bộ lọc nhé.</p><button class="button primary" id="reset-filters">Xóa bộ lọc</button></div>`;
  document.querySelector('#load-more-area').innerHTML=shown.length<filtered.length?`<button class="button load-more" id="load-more">Khám phá thêm ${Math.min(24,filtered.length-shown.length)} nhân vật ${icon('right')}</button><span>Đang hiển thị ${shown.length} / ${filtered.length} nhân vật</span>`:filtered.length?`<span class="collection-end">${icon('check')} Bạn đã gặp đủ ${filtered.length} gương mặt ${state.search||state.gender!=='all'||state.age!=='all'||state.favorites?'phù hợp':'trong bộ sưu tập'}.</span>`:'';
}
function updateFilters() {
  document.querySelectorAll('[data-gender]').forEach(b=>{const on=b.dataset.gender===state.gender;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);});
  document.querySelectorAll('[data-expression]').forEach(b=>{const on=b.dataset.expression===state.expression;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);});
  document.querySelectorAll('[data-view]').forEach(b=>{const on=b.dataset.view===state.view;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);});
  document.querySelector('#favorites-filter').classList.toggle('active',state.favorites);
  document.querySelector('#favorites-filter').setAttribute('aria-pressed',state.favorites);
  document.querySelector('#favorite-count').textContent=favorites.size;
  document.querySelector('#age-filter').value=state.age;
}
function toggleFavorite(id) {
  favorites.has(id)?favorites.delete(id):favorites.add(id);
  try{localStorage.setItem('ban-sac-favorites',JSON.stringify([...favorites]));}catch{}
  updateFilters();renderGrid();
  const modalFav=document.querySelector('#modal-favorite');
  if(modalFav&&activeCharacter?.id===id){modalFav.classList.toggle('is-favorite',favorites.has(id));modalFav.setAttribute('aria-pressed',favorites.has(id));modalFav.setAttribute('aria-label',favorites.has(id)?'Bỏ yêu thích':'Yêu thích');}
}
function toast(message) {const el=document.querySelector('#toast');el.textContent=message;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),3200);}

const dialog=document.querySelector('#character-dialog');
async function openCharacter(id,fromHash=false) {
  const c=CHARACTER_BY_ID[id];if(!c)return;
  activeCharacter=c;activeExpression=state.expression;modalView=state.view;
  if(!dialog.open)previousFocus=document.activeElement;
  modalStage?.dispose();modalStage=null;
  document.querySelector('#dialog-content').innerHTML=`<div class="dialog-layout"><div class="dialog-art" style="background:${c.bg}"><span class="dialog-art-id">BẢN SẮC / ${String(c.number).padStart(3,'0')}</span><div id="modal-art-view"></div><div class="modal-view-switch" role="group" aria-label="Chế độ xem nhân vật"><button data-modal-view="2d">${icon('image')} 2D</button><button data-modal-view="3d">${icon('cube')} 3D</button></div><span id="model-hint" class="model-hint"></span></div><div class="dialog-details"><div class="dialog-topline"><span class="eyebrow">MỘT GƯƠNG MẶT, MỘT CÂU CHUYỆN</span><div><button class="icon-button ${favorites.has(id)?'is-favorite':''}" id="modal-favorite" aria-label="${favorites.has(id)?'Bỏ yêu thích':'Yêu thích'}" aria-pressed="${favorites.has(id)}">${icon('heart')}</button><button class="icon-button close-dialog" aria-label="Đóng cửa sổ">${icon('close')}</button></div></div><h2 id="dialog-name">${c.name}<span>.</span></h2><div class="character-badges"><span>${c.age} tuổi</span><span>${c.gender}</span><span>${c.ageGroup}</span><span>${c.trait}</span></div><p class="character-role">${c.role}</p><p class="character-bio">${c.bio}</p><div class="modal-expression-heading"><strong>Hôm nay bạn cảm thấy thế nào?</strong><span>8 biểu cảm</span></div><div class="modal-expressions" role="group" aria-label="Biểu cảm của ${c.name}">${EXPRESSIONS.map(e=>`<button data-modal-expression="${e.id}" title="${e.description}"><img src="${asset(c,'2d',e.id)}" alt="" loading="lazy"/><span>${e.label}</span></button>`).join('')}</div><div class="download-section"><div><strong>Mang ${c.name} vào ý tưởng của bạn</strong><span>Miễn phí sử dụng · CC0 1.0</span></div><div class="download-options"><button class="button primary" data-download="png">${icon('download')} PNG <span id="png-mode-label">2D</span></button><button class="button secondary" data-download="svg">SVG</button><button class="button secondary" data-download="glb">${icon('cube')} GLB</button><button class="button secondary sheet-button" data-download="sheet" title="Tải bảng 8 biểu cảm 2D">${icon('grid')} 8 biểu cảm</button></div></div><div class="modal-pagination"><button id="previous-character" aria-label="Nhân vật trước">← Trước</button><span>${String(c.number).padStart(2,'0')} / 100</span><button id="next-character" aria-label="Nhân vật tiếp theo">Tiếp theo →</button></div></div></div>`;
  if(!dialog.open){dialog.showModal();document.body.classList.add('dialog-open');}
  if(!fromHash)history.replaceState(null,'',`#nhan-vat/${id}`);
  await renderModalArt();
  document.querySelector('.close-dialog')?.focus({preventScroll:true});
}
async function renderModalArt() {
  const renderVersion=++modalRenderVersion;
  const c=activeCharacter;if(!c||!dialog.open)return;
  document.querySelectorAll('[data-modal-view]').forEach(b=>{const on=b.dataset.modalView===modalView;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);});
  document.querySelectorAll('[data-modal-expression]').forEach(b=>{const on=b.dataset.modalExpression===activeExpression;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);});
  document.querySelector('#png-mode-label').textContent=modalView.toUpperCase();
  const container=document.querySelector('#modal-art-view');
  const hint=document.querySelector('#model-hint');
  if(modalView==='2d') {
    modalStage?.dispose();modalStage=null;container.innerHTML=`<img src="${asset(c,'2d',activeExpression)}" alt="${c.name} — ${EXPRESSIONS.find(e=>e.id===activeExpression).label}"/>`;hint.innerHTML='MINH HỌA VECTOR · SẮC NÉT Ở MỌI KÍCH THƯỚC';
  } else {
    hint.innerHTML=`${icon('rotate')} Kéo để xoay · Cuộn để phóng to <button id="reset-camera" aria-label="Đặt lại góc nhìn">${icon('rotate')}</button>`;
    try {
      if(!modalStage){container.innerHTML='<div class="model-loading">Đang mở thế giới 3D...</div>';const {CharacterStage}=await import('./art/stage.js');if(!dialog.open||modalView!=='3d'||activeCharacter!==c||renderVersion!==modalRenderVersion)return;container.innerHTML='';modalStage=new CharacterStage(container);}
      modalStage.setCharacter(c,activeExpression);
    }catch(error){container.innerHTML=`<img src="${asset(c,'3d',activeExpression)}" alt="Ảnh 3D ${c.name}"/>`;hint.textContent='ẢNH RENDER 3D · Thiết bị chưa hỗ trợ WebGL';console.warn('WebGL fallback',error.message);}
  }
}
function closeCharacter(){dialog.close();}
dialog.addEventListener('close',()=>{modalStage?.dispose();modalStage=null;activeCharacter=null;document.body.classList.remove('dialog-open');if(location.hash.startsWith('#nhan-vat/'))history.replaceState(null,'','#collection');previousFocus?.focus({preventScroll:true});});
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeCharacter();}});

function download(url,name){const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();}
async function downloadAsset(type) {
  const c=activeCharacter;if(!c)return;
  if(type==='svg')download(asset(c,'2d',activeExpression),`${c.id}-${activeExpression}.svg`);
  else if(type==='sheet')download(`${BASE}characters/${c.id}/expressions.svg`,`${c.id}-8-bieu-cam.svg`);
  else if(type==='glb') {
    try {
      const [{GLTFExporter},{createCharacter,disposeCharacter}]=await Promise.all([import('three/addons/exporters/GLTFExporter.js'),import('./art/model.js')]);
      const model=createCharacter(c,activeExpression);
      const binary=await new GLTFExporter().parseAsync(model,{binary:true});
      disposeCharacter(model);
      const url=URL.createObjectURL(new Blob([binary],{type:'model/gltf-binary'}));
      download(url,`${c.id}-${activeExpression}.glb`);setTimeout(()=>URL.revokeObjectURL(url),10000);
    }catch{download(asset(c,'model'),`${c.id}-neutral.glb`);toast('Đang tải mô hình GLB với biểu cảm tự nhiên.');return;}
  }
  else if(modalView==='3d'&&modalStage)download(modalStage.capture(1200),`${c.id}-${activeExpression}-3d.png`);
  else download(asset(c,modalView,activeExpression,'png'),`${c.id}-${activeExpression}-${modalView}.png`);
  toast('Đang tải tài nguyên của '+c.name+'.');
}
document.addEventListener('click',async event=> {
  const button=event.target.closest('button');if(!button)return;
  if(button.dataset.open)openCharacter(button.dataset.open);
  if(button.dataset.favorite)toggleFavorite(button.dataset.favorite);
  if(button.dataset.gender){state.gender=button.dataset.gender;state.visible=24;updateFilters();renderGrid();}
  if(button.dataset.expression){state.expression=button.dataset.expression;updateFilters();renderGrid();}
  if(button.dataset.view){state.view=button.dataset.view;updateFilters();renderGrid();}
  if(button.dataset.heroExpression){heroStage?.setCharacter(CHARACTERS[0],button.dataset.heroExpression);document.querySelectorAll('[data-hero-expression]').forEach(b=>b.classList.toggle('active',b===button));}
  if(button.dataset.modalView){modalView=button.dataset.modalView;await renderModalArt();}
  if(button.dataset.modalExpression){activeExpression=button.dataset.modalExpression;await renderModalArt();}
  if(button.dataset.download)downloadAsset(button.dataset.download);
  if(button.id==='favorites-filter'){state.favorites=!state.favorites;state.visible=24;updateFilters();renderGrid();}
  if(button.id==='load-more'){state.visible+=24;renderGrid();}
  if(button.id==='reset-filters'){Object.assign(state,{search:'',gender:'all',age:'all',favorites:false,visible:24});document.querySelector('#search').value='';updateFilters();renderGrid();}
  if(button.classList.contains('close-dialog'))closeCharacter();
  if(button.id==='modal-favorite')toggleFavorite(activeCharacter.id);
  if(button.id==='reset-camera')modalStage?.reset();
  if(button.id==='previous-character'||button.id==='next-character'){const delta=button.id==='next-character'?1:-1;openCharacter(CHARACTERS[(activeCharacter.number-1+delta+100)%100].id);}
});
document.querySelector('#search').addEventListener('input',e=>{state.search=e.target.value;state.visible=24;renderGrid();});
document.querySelector('#age-filter').addEventListener('change',e=>{state.age=e.target.value;state.visible=24;renderGrid();});
document.addEventListener('keydown',event=>{if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'){event.preventDefault();if(dialog.open)closeCharacter();document.querySelector('#search').focus();document.querySelector('#collection').scrollIntoView({behavior:'smooth'});}});
function readHash(){const id=location.hash.startsWith('#nhan-vat/')?location.hash.slice(10):null;if(CHARACTER_BY_ID[id])openCharacter(id,true);else if(dialog.open)closeCharacter();}
window.addEventListener('hashchange',readHash);
renderGrid();readHash();

async function initHero() {
  const container=document.querySelector('#hero-stage');
  try{const {CharacterStage}=await import('./art/stage.js');heroStage=new CharacterStage(container);heroStage.setCharacter(CHARACTERS[0],'happy');heroStage.controls.enableZoom=false;heroStage.controls.enablePan=false;}
  catch{container.innerHTML=`<img class="hero-fallback" src="${asset(CHARACTERS[0],'3d','happy')}" alt="Minh An — nhân vật 3D"/>`;}
}
if('requestIdleCallback' in window)requestIdleCallback(initHero,{timeout:1500});else setTimeout(initHero,100);
window.addEventListener('pagehide',()=>{heroStage?.dispose();modalStage?.dispose();});
