const opravy=[];
(()=>{
const g=document.querySelector('#galerie');
g.hidden=false;
g.innerHTML=`<style>
#galerie{max-width:900px;margin-inline:auto}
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
#galerie button{cursor:pointer;border:none;background:#27292d;color:white;border-radius:30px;font:600 15px system-ui;padding:12px 6px}
#galerie button[aria-pressed=true]{background:#ff7966;color:#111}
.os-switch,.os-more{display:flex;gap:10px;margin:14px 0 24px}
.os-switch button,.os-more button{flex:1;min-width:0}
#galerie .os-more button{overflow:hidden;padding:0 0 12px;border-radius:14px}
.os-more img{display:block;width:100%;aspect-ratio:1.15;object-fit:cover;margin-bottom:12px}
#galerie dialog{background:#151619;color:white;padding:10px;border:none;border-radius:16px;text-align:center}
#galerie dialog::backdrop{background:#000d}
#galerie dialog img{display:block;max-height:76vh;max-width:85vw;margin:auto auto 10px}
#galerie dialog button{padding:10px 24px}
</style>
<h2>Škoda Octavia III</h2><p>Po havárii jsem opravil a nalakoval oba přední blatníky, kapotu a přední nárazník.</p>
<p>Posuňte dělicí čáru nebo vyberte celý snímek.</p>
<div class="os-view"><img src="Octavia/po.webp" alt="Opravená přední část vozu"><div><img src="Octavia/pred.webp" alt="Poškozená kapota a odkrytá přední část"></div><b>PŘED</b><b>PO</b><i></i><input aria-label="Podíl fotografie před opravou" type="range" min="0" max="100" value="50"></div>
<div class="os-switch"><button data-x="100">Před</button><button data-x="50">Porovnat</button><button data-x="0">Po</button></div>
<div class="os-more"><button><img loading="lazy" src="Octavia/zepredu.webp" alt="Octavia po opravě zepředu">Zepředu ↗</button><button><img loading="lazy" src="Octavia/zboku.webp" alt="Opravený blatník a kapota">Z boku ↗</button></div>
<dialog aria-label="Zvětšená fotografie"><img alt=""><button>Zavřít ×</button></dialog><div class="grid"></div>`;
const v=g.querySelector('.os-view'),r=v.querySelector('input'),bs=g.querySelectorAll('.os-switch button'),labels=v.querySelectorAll('b'),d=g.querySelector('dialog');
function update(){
 const x=+r.value;
 v.style.setProperty('--cut',x+'%');
 v.querySelector('i').hidden=x===0||x===100;
 labels[0].hidden=x<26;labels[1].hidden=x>74;
 bs.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.x===(x&&x<100?50:x))));
}
bs.forEach(b=>b.onclick=()=>{r.value=b.dataset.x;update()});
r.oninput=update;update();
g.querySelectorAll('.os-more button').forEach(b=>b.onclick=()=>{
 const img=b.querySelector('img');
 d.querySelector('img').src=img.src;d.querySelector('img').alt=img.alt;d.showModal();
});
d.onclick=e=>{if(e.target===d||e.target.tagName==='BUTTON')d.close()};
})();
