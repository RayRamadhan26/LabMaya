'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ===== DATA (edit di sini) ===== */
const TOOLS=[
 ['Alat','⚗️','Gelas ukur','Mengukur volume cairan dengan teliti.'],
 ['Alat','🥛','Gelas kimia','Wadah mencampur dan memanaskan cairan.'],
 ['Alat','🔻','Corong','Mengarahkan cairan ke wadah tanpa tumpah.'],
 ['Alat','📄','Kertas saring','Menyaring kotoran padat dari minyak.'],
 ['Alat','🥄','Pengaduk','Mencampur bahan hingga merata.'],
 ['Alat','🫙','Wadah penampung','Menampung hasil saringan dan produk reaksi.'],
 ['Alat','🥽','Alat pelindung diri','Jas lab, sarung tangan, dan kacamata pelindung.'],
 ['Bahan','🛢️','Minyak jelantah','Bahan baku utama yang mengandung trigliserida.'],
 ['Bahan','🧪','Metanol','Alkohol pereaksi. Beracun dan mudah terbakar.'],
 ['Bahan','⚠️','Katalis','Mempercepat reaksi sesuai prosedur lab. Dapat korosif.']
];
const STEPS=[
 ['🍳','Pengumpulan minyak jelantah','Minyak goreng bekas dikumpulkan dalam wadah bersih dan tertutup, lalu dibiarkan dingin.','Memperoleh bahan baku dari limbah rumah tangga.','Minyak jelantah terkumpul dan siap diperiksa.'],
 ['📄','Penyaringan minyak jelantah','Minyak disaring dengan kertas saring untuk memisahkan sisa makanan dan kotoran padat.','Menghilangkan kotoran agar tidak mengganggu proses selanjutnya.','Minyak tampak lebih bersih dan bebas partikel besar.'],
 ['🧰','Persiapan bahan dan peralatan','Alat dibersihkan, bahan diperiksa, dan APD dipakai. Guru memastikan area kerja aman dan berventilasi.','Memastikan praktikum siap dan aman.','Seluruh alat, bahan, dan APD lengkap.'],
 ['⚗️','Reaksi transesterifikasi','Dilakukan di laboratorium dan diawasi guru. Minyak direaksikan dengan alkohol dan katalis sesuai prosedur sekolah.','Mengubah trigliserida menjadi metil ester (biodiesel).','Campuran berubah selama reaksi berlangsung.'],
 ['🧫','Pemisahan hasil reaksi','Campuran didiamkan agar terbentuk lapisan. Lapisan diamati dan dipisahkan secara hati-hati.','Memisahkan biodiesel dari produk samping.','Terbentuk lapisan yang dapat dibedakan.'],
 ['🔍','Pengamatan hasil','Siswa mengamati warna, kejernihan, dan lapisan pada biodiesel serta produk samping (gliserol).','Mengidentifikasi hasil reaksi.','Catatan pengamatan yang jelas dan jujur.'],
 ['📝','Dokumentasi dan pencatatan','Foto dan catatan setiap tahap disusun menjadi laporan praktikum.','Menyimpan bukti dan bahan evaluasi.','Laporan dan galeri dokumentasi lengkap.']
];
const CATS=['Semua','Persiapan alat dan bahan','Penyaringan minyak jelantah','Proses praktikum','Hasil pengamatan'];
/* Ganti src:'' dengan path foto asli, mis. 'img/persiapan-1.jpg' */
const GALLERY=[
 {c:1,e:'🧰',t:'Persiapan alat dan bahan',src:'',h:180,k:'#059669'},
 {c:2,e:'📄',t:'Penyaringan minyak jelantah',src:'',h:240,k:'#b45309'},
 {c:3,e:'⚗️',t:'Proses praktikum di laboratorium',src:'',h:210,k:'#047857'},
 {c:4,e:'🔍',t:'Pengamatan hasil reaksi',src:'',h:170,k:'#a16207'},
 {c:1,e:'🥽',t:'Alat pelindung diri',src:'',h:230,k:'#065f46'},
 {c:2,e:'🛢️',t:'Minyak sebelum dan sesudah disaring',src:'',h:190,k:'#92400e'},
 {c:3,e:'🧪',t:'Pengamatan campuran',src:'',h:220,k:'#0f766e'},
 {c:4,e:'🧫',t:'Lapisan hasil pemisahan',src:'',h:180,k:'#854d0e'}
];
const SLOTS=[['🛢️','Foto sebelum praktikum'],['📄','Foto setelah penyaringan'],['⚗️','Foto proses praktikum'],['🧫','Foto hasil akhir']];
const VS={
 waste:['🚱','Minyak Jelantah yang Terbuang','Dibuang ke saluran air atau tanah.','Menyumbat pipa dan mencemari air.','Nilai guna hilang begitu saja.','Menambah beban limbah rumah tangga.'],
 use:['⛽','Minyak Jelantah yang Dimanfaatkan','Dikumpulkan lalu diolah menjadi biodiesel.','Pencemaran berkurang.','Limbah berubah menjadi produk bernilai guna.','Mendukung ekonomi sirkular dan energi alternatif.']
};

/* ===== Loader, tahun ===== */
addEventListener('load',()=>setTimeout(()=>$('#loader').classList.add('off'),500));
$('#yr').textContent=new Date().getFullYear();

/* ===== Navbar, progres, back-to-top, nav aktif ===== */
const nav=$('#nav'),menu=$('#menu'),burger=$('#burger'),topBtn=$('#top');
const links=$$('#menu a:not(.btn)'),secs=links.map(a=>$(a.getAttribute('href')));
function onScroll(){
  const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
  nav.classList.toggle('stuck',y>40);
  $('#progress').style.width=(h>0?y/h*100:0)+'%';
  topBtn.classList.toggle('show',y>600);
  let cur=-1;secs.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<innerHeight*.4)cur=i});
  links.forEach((a,i)=>a.classList.toggle('act',i===cur));
}
addEventListener('scroll',onScroll,{passive:true});onScroll();
topBtn.onclick=()=>scrollTo({top:0});
const setMenu=o=>{menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Tutup menu':'Buka menu')};
burger.onclick=()=>setMenu(!menu.classList.contains('open'));
menu.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

/* ===== Reveal saat scroll ===== */
$$('.head,.card,.tool,.benefits p,.refs>div,.tl,.tbl-wrap,.vs,.slot,.big,blockquote,.goals li').forEach(el=>el.classList.add('rv'));
const io='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12}):null;
const reveal=()=>$$('.rv:not(.in)').forEach(el=>io?io.observe(el):el.classList.add('in'));

/* ===== Kartu info ===== */
$$('#infoCards .card').forEach(c=>{
  const t=()=>c.setAttribute('aria-expanded',c.getAttribute('aria-expanded')!=='true');
  c.onclick=t;c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}};
});

/* ===== Tujuan (centang) ===== */
const gs=$$('#goals input');
gs.forEach(i=>i.onchange=()=>{const n=gs.filter(x=>x.checked).length;$('#goalText').textContent=`${n} dari ${gs.length} tujuan dipahami`;$('#goalBar').style.width=n/gs.length*100+'%'});

/* ===== Alat dan bahan ===== */
$('#tools').innerHTML=TOOLS.map(([k,e,n,f])=>`<article class="tool"><small>${k}</small><span class="te" aria-hidden="true">${e}</span><h3>${esc(n)}</h3><p>${esc(f)}</p></article>`).join('');

/* ===== Timeline ===== */
let si=0;const tn=$('#tlNav'),tb=$('#tlBody');
tn.innerHTML=STEPS.map((s,i)=>`<button role="tab" data-i="${i}"><span>${i+1}</span><b>${esc(s[1])}</b></button>`).join('');
function showStep(i){
  si=i;const s=STEPS[i];
  $$('button',tn).forEach((b,j)=>{b.classList.toggle('on',j===i);b.classList.toggle('done',j<i);b.setAttribute('aria-selected',j===i)});
  tb.innerHTML=`<p class="no">Tahap ${i+1} dari ${STEPS.length}</p><div class="ill" aria-hidden="true">${s[0]}</div><h3>${esc(s[1])}</h3><p>${esc(s[2])}</p><dl><div><dt>Tujuan tahapan</dt><dd>${esc(s[3])}</dd></div><div><dt>Hasil yang diharapkan</dt><dd>${esc(s[4])}</dd></div></dl>`;
  tb.style.animation='none';tb.offsetHeight;tb.style.animation='';
  $('#prev').disabled=i===0;$('#next').disabled=i===STEPS.length-1;
  const b=$$('button',tn)[i];if(tn.scrollWidth>tn.clientWidth)tn.scrollTo({left:b.offsetLeft-20,behavior:'smooth'});
}
tn.onclick=e=>{const b=e.target.closest('button');if(b)showStep(+b.dataset.i)};
$('#prev').onclick=()=>si>0&&showStep(si-1);$('#next').onclick=()=>si<STEPS.length-1&&showStep(si+1);
showStep(0);

/* ===== Slot foto hasil ===== */
$('#slots').innerHTML=SLOTS.map(([e,t])=>`<div class="slot"><span class="e" aria-hidden="true">${e}</span><span>${esc(t)}</span></div>`).join('');

/* ===== Galeri + lightbox ===== */
let cat=0,view=[],li=0;
$('#filters').innerHTML=CATS.map((c,i)=>`<button data-c="${i}" class="${i?'':'on'}" aria-pressed="${!i}">${esc(c)}</button>`).join('');
const media=(g,full)=>g.src?`<img src="${esc(g.src)}" alt="${esc(g.t)}" loading="lazy">`:`<div class="ph" style="${full?'':'height:'+g.h+'px;'}background:linear-gradient(135deg,${g.k},#052e22)" role="img" aria-label="Placeholder: ${esc(g.t)}">${g.e}</div>`;
function renderGal(){
  view=GALLERY.filter(g=>!cat||g.c===cat);
  $('#gallery').innerHTML=view.map((g,i)=>`<button class="shot" data-i="${i}" aria-label="Perbesar: ${esc(g.t)}" style="animation-delay:${i*50}ms">${media(g)}<figcaption>${esc(g.t)}</figcaption></button>`).join('');
}
$('#filters').onclick=e=>{const b=e.target.closest('button');if(!b)return;cat=+b.dataset.c;$$('#filters button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});renderGal()};
const lb=$('#lb');let opener=null;
function showLb(i){li=(i+view.length)%view.length;const g=view[li];$('#lbF').innerHTML=media(g,true)+`<figcaption>${esc(g.t)} (${li+1}/${view.length})</figcaption>`}
$('#gallery').onclick=e=>{const b=e.target.closest('.shot');if(!b)return;opener=b;showLb(+b.dataset.i);lb.hidden=false;document.body.style.overflow='hidden';$('#lbX').focus()};
function closeLb(){lb.hidden=true;document.body.style.overflow='';opener&&opener.focus()}
$('#lbX').onclick=closeLb;$('#lbP').onclick=()=>showLb(li-1);$('#lbN').onclick=()=>showLb(li+1);
lb.onclick=e=>{if(e.target===lb)closeLb()};
addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')closeLb();if(e.key==='ArrowLeft')showLb(li-1);if(e.key==='ArrowRight')showLb(li+1)});
renderGal();

/* ===== Perbandingan terbuang vs dimanfaatkan ===== */
function showVs(k){const v=VS[k];$('#vsBody').className='vs-body '+k;$('#vsBody').innerHTML=`<div class="big-e" aria-hidden="true">${v[0]}</div><div><h3>${v[1]}</h3><ul>${v.slice(2).map(x=>`<li>${x}</li>`).join('')}</ul></div>`;$$('.vs-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.v===k))}
$('.vs-tabs').onclick=e=>{const b=e.target.closest('button');if(b)showVs(b.dataset.v)};
showVs('waste');

/* ===== Partikel hero (ringan, berhenti saat tidak terlihat) ===== */
(()=>{
  const cv=$('#particles'),cx=cv.getContext('2d'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let w,h,ps=[],run=true;
  const size=()=>{w=cv.width=cv.offsetWidth;h=cv.height=cv.offsetHeight;ps=Array.from({length:Math.min(40,w/28|0)},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2+1,vx:(Math.random()-.5)*.3,vy:-Math.random()*.4-.1}))};
  size();addEventListener('resize',size);
  new IntersectionObserver(e=>{run=e[0].isIntersecting;if(run&&!rm)draw()}).observe(cv);
  function draw(){
    cx.clearRect(0,0,w,h);cx.fillStyle='rgba(167,243,208,.45)';
    ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.y<-5){p.y=h+5;p.x=Math.random()*w}cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.3);cx.fill()});
    for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++){const d=Math.hypot(ps[i].x-ps[j].x,ps[i].y-ps[j].y);if(d<110){cx.strokeStyle=`rgba(167,243,208,${.18*(1-d/110)})`;cx.beginPath();cx.moveTo(ps[i].x,ps[i].y);cx.lineTo(ps[j].x,ps[j].y);cx.stroke()}}
    if(run&&!rm)requestAnimationFrame(draw);
  }
  draw();
})();
reveal();