const opravy=[];
(()=>{
const g=document.querySelector('#galerie');
g.hidden=false;
g.innerHTML=`<style>#galerie{background:#1b1c20;border:1px solid #37383d;border-radius:22px;overflow:hidden;margin:38px auto;max-width:1040px;overflow-wrap:anywhere}
#galerie summary{display:grid;grid-template-columns:46% 1fr;align-items:center;cursor:pointer;list-style:none}
#galerie summary::-webkit-details-marker{display:none}
#galerie summary:focus-visible{outline:3px solid #ff947f;outline-offset:-4px}
#galerie summary>img{width:100%;height:100%;min-height:290px;max-height:420px;object-fit:cover}
#galerie .osinfo{padding:clamp(22px,4vw,48px);display:grid;gap:18px}
#galerie small{color:#ff9985;font:700 12px system-ui;letter-spacing:.14em;text-transform:uppercase}
#galerie strong{font:750 clamp(28px,4vw,48px)/1.08 system-ui;letter-spacing:-.04em}
.osinfo>span{white-space:pre-line;color:#c5c6cb;line-height:1.55}
.osinfo>b{background:#ff826b;border-radius:30px;color:#171415;font:650 15px system-ui;padding:13px 20px;justify-self:start}
#galerie summary:hover b{background:#ffa08e}
#galerie details[open] summary{grid-template-columns:1fr}
#galerie details[open] .osinfo{padding-bottom:18px}
#galerie details[open] summary>img,#galerie details[open] .osshow,#galerie details:not([open]) .oshide{display:none}
#galerie .octphotos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px;padding:12px clamp(14px,3vw,34px) 22px}
#galerie .octphotos a{display:block;color:white;text-decoration:none!important;align-self:start}
.octphotos a:only-child{grid-column:1/-1}
.octphotos img{display:block;width:100%;height:auto;max-height:560px;object-fit:contain;background:#121316;border-radius:14px}
.octphotos a:hover img{outline:2px solid #ff907a}
.octphotos a>span{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:12px;font:500 15px/1.45 system-ui}
.octphotos em{font:650 13px system-ui;padding:6px 12px;border-radius:30px;color:#eee;background:#34363c}
.octphotos .before{background:#492d29;color:#ffb19b}
.octphotos .during{background:#433823;color:#ffda8b}
.octphotos .after{background:#193e35;color:#95ebc5}
#galerie .osback,.octzoom button{background:#303137;color:white;padding:11px 18px;min-height:44px}
#galerie .osback{display:block;margin:0 auto 24px}
#galerie .osback:hover,.octzoom button:hover{background:#ff957d;color:#151619}
dialog.octzoom{border:0;border-radius:18px;background:#151619;color:white;padding:12px;width:min(1140px,96vw);max-width:96vw;max-height:96dvh;margin:auto}
.octzoom::backdrop{background:#060607ed}
.octzoom img{width:100%;max-width:100%;height:70vh;height:70dvh;max-height:none;object-fit:contain;display:block;touch-action:pan-y pinch-zoom}
.octzoom footer{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:10px 0 0;padding:0;border:0}
.octzoom output{flex:1;overflow-wrap:anywhere;font:500 15px system-ui}
body:has(.octzoom[open]){overflow:hidden}
@media(max-width:670px){#galerie summary,#galerie .octphotos{grid-template-columns:1fr}#galerie summary>img{min-height:0;height:260px}.octzoom output{flex-basis:100%}.octzoom img{height:60dvh}.octzoom footer{justify-content:center}}
#galerie .os-view{position:relative;overflow:hidden;border-radius:18px;aspect-ratio:1.3;--cut:50%;background:#27272a}
.os-view img,.os-view div,.os-view input{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:0;object-fit:cover;object-position:50% 34%}
.os-view div{clip-path:inset(0 calc(100% - var(--cut)) 0 0)}
.os-view div img{object-position:50% 64%}
.os-view input{opacity:0;cursor:ew-resize;touch-action:pan-y}
.os-view:focus-within{outline:2px solid #ff7866}
.os-view i{position:absolute;left:var(--cut);top:0;height:100%;width:2px;background:white}
.os-view i:after{content:'↔';position:absolute;top:50%;transform:translate(-50%,-50%);background:#fff;color:black;border-radius:50%;text-align:center;width:44px;font:26px/44px system-ui}
.os-view b{position:absolute;top:12px;left:12px;padding:5px 12px;border-radius:8px;font-size:12px;background:#111d}
.os-view b+b{left:auto;right:12px}

#galerie .octbody{padding:0 clamp(14px,3vw,34px) 2px}
#galerie .octbody p{font-size:16px;margin:6px 0 16px}
#galerie .os-switch{display:flex;gap:8px;margin:14px 0 24px}
#galerie .os-switch button{flex:1;padding:12px 3px;background:#303137;color:white;font-size:15px}
#galerie .os-switch button[aria-pressed=true]{background:#ff826b;color:#161619}
#galerie .octphotos{padding:0 0 22px}
#galerie .octphotos img{aspect-ratio:1.16;object-fit:cover;object-position:50% 54%}
#galerie .octphotos a[hidden]{display:none}
#galerie summary>img{object-position:50% 37%}
#galerie .os-view b:first-of-type{background:#492d29;color:#ffb19b}
#galerie .os-view b+b{background:#193e35;color:#95ebc5}
#galerie .os-view input{z-index:3}
#galerie .octfull{display:block;color:#ff9985;background:transparent;padding:10px 0;margin:0 auto 15px}
</style>
<details><summary><img src="Octavia/po.webp" loading="lazy" alt=""><span class="osinfo"><small>Autolakovna</small><strong>Škoda Octavia III</strong><span>Po havárii jsem opravil a nalakoval oba přední blatníky, kapotu a přední nárazník.</span><b class="osshow">Prohlédnout fotografie (4) ↓</b><b class="oshide">Zavřít galerii ↑</b></span></summary>
<div class="octbody"><p>Posuňte dělicí čáru nebo vyberte snímek před opravou či po ní.</p>
<div class="os-view"><img src="Octavia/po.webp" alt="Opravená přední část vozu"><div><img src="Octavia/pred.webp" alt="Poškozená kapota a odkrytá přední část"></div><b>PŘED</b><b>PO</b><i></i><input aria-label="Podíl fotografie před opravou" type="range" min="0" max="100" value="50"></div>
<div class="os-switch"><button data-x="100">Před</button><button data-x="50">Porovnat</button><button data-x="0">Po</button></div>

<button type="button" class="octfull">Zvětšit fotografie ↗</button>
<div class="octphotos"><a hidden href="Octavia/pred.webp"><img loading="lazy" src="Octavia/pred.webp" alt="Škoda Octavia III – Před opravou"><span>Před opravou</span></a><a hidden href="Octavia/po.webp"><img loading="lazy" src="Octavia/po.webp" alt="Škoda Octavia III – Po opravě"><span>Po opravě</span></a><a  href="Octavia/zepredu.webp"><img loading="lazy" src="Octavia/zepredu.webp" alt="Škoda Octavia III – Zepředu"><span><em class="after">Po opravě</em> Zepředu ↗</span></a><a  href="Octavia/zboku.webp"><img loading="lazy" src="Octavia/zboku.webp" alt="Škoda Octavia III – Z boku"><span><em class="after">Po opravě</em> Z boku ↗</span></a></div></div><button type="button" class="osback">Zavřít galerii ↑</button></details><div class="grid"></div>`;
const v=g.querySelector('.os-view'),r=v.querySelector('input'),bs=g.querySelectorAll('.os-switch button'),labels=v.querySelectorAll('b');
function update(){
 const x=+r.value;r.setAttribute('aria-valuetext',x+' % před opravou');
 v.style.setProperty('--cut',x+'%');
 v.querySelector('i').hidden=x===0||x===100;
 labels[0].hidden=x<26;labels[1].hidden=x>74;
 bs.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.x===(x&&x<100?50:x))));
}
bs.forEach(b=>b.onclick=()=>{r.value=b.dataset.x;update()});
r.oninput=update;update();

g.querySelector('.octfull').onclick=()=>g.querySelectorAll('.octphotos a')[+r.value>=50?0:1].click();
})();

(()=>{
 const d=document.createElement('dialog');
 if(!d.showModal)return;
 d.className='octzoom';d.setAttribute('aria-label','Zvětšené fotografie zakázky');
 d.innerHTML='<img alt=""><footer><output aria-live="polite"></output><button aria-label="Předchozí fotografie">←</button><button aria-label="Další fotografie">→</button><button>Zavřít ×</button></footer>';
 document.body.append(d);
 const img=d.querySelector('img'),out=d.querySelector('output'),[prev,next,close]=d.querySelectorAll('button');
 let list=[],i=0,start=null;
 function show(n){
  i=(n+list.length)%list.length;
  img.src=list[i].href;img.alt=list[i].querySelector('img').alt;
  out.textContent=(i+1)+' / '+list.length+'  ·  '+list[i].querySelector('span').textContent.trim();
  prev.disabled=next.disabled=list.length===1;
 }
 prev.onclick=()=>show(i-1);next.onclick=()=>show(i+1);close.onclick=()=>d.close();
 d.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();e.stopPropagation();show(i+(e.key==='ArrowRight'?1:-1))}};
 img.ontouchstart=e=>start=e.touches.length===1?e.touches[0]:null;
 img.ontouchcancel=()=>start=null;
 img.ontouchend=e=>{if(!start)return;const t=e.changedTouches[0],x=t.clientX-start.clientX,y=t.clientY-start.clientY;start=null;if(Math.abs(x)>50&&Math.abs(x)>Math.abs(y)*1.5)show(i+(x<0?1:-1))};
 document.querySelectorAll('#galerie').forEach(job=>{
  const links=[...job.querySelectorAll('.octphotos a')],details=job.querySelector('details');
  links.forEach((a,n)=>a.onclick=e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();list=links;show(n);d.showModal()});
  job.querySelector('.osback').onclick=()=>{details.open=false;job.querySelector('summary').focus({preventScroll:true});job.scrollIntoView({block:'start'})};
 });
})();
