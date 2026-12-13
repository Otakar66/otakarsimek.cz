const gallery=document.querySelector('#galerie');
for(const item of opravy){
 const figure=document.createElement('figure');
 figure.innerHTML='<div class="pair"><img alt="Po opravě"><img alt="Před opravou"><input type="range" min="0" max="100" value="50" aria-label="Porovnat opravu"></div><figcaption></figcaption>';
 const [after,before]=figure.querySelectorAll('img');
 after.src=item.po;
 before.src=item.pred;
 figure.querySelector('figcaption').textContent='Před  ↔  Po  ·  '+item.nazev;
 figure.querySelector('input').oninput=e=>figure.style.setProperty('--x',e.target.value+'%');
 gallery.querySelector('.grid').append(figure);
 gallery.hidden=false;
}
const form=document.querySelector('form'),[car,damage,contact,photos]=form.elements;
const hint=document.querySelector('#hint'),statusLine=form.querySelector('[role=status]');
const email='info@moravacolor.cz';
if(navigator.share && navigator.canShare?.({files:[new File(['test'],'test.jpg',{type:'image/jpeg'})]})){
 photos.parentNode.hidden=false;
 photos.parentNode.style.display='block';
 photos.onchange=()=>{
 const attach=photos.files.length>0;
 form.querySelector('button').textContent=attach?'Sdílet poptávku s fotkami':'Připravit e-mail →';
 hint.textContent=attach?'Vyberte poštovní aplikaci, zadejte '+email+' jako příjemce a zkontrolujte text i přílohy.':'Zprávu odešlete v poštovní aplikaci.';
 };
}
form.onsubmit=async e=>{
 e.preventDefault();
 const title='Poptávka opravy laku';
 const text='Dobrý den, prosím o posouzení opravy.\n\nVůz: '+car.value+'\nPoškození: '+damage.value+'\nKontakt: '+contact.value;
 statusLine.textContent='';
 if(photos.files.length){
 try{await navigator.share({title,text,files:Array.from(photos.files)});}
 catch(err){statusLine.textContent=err.name==='AbortError'?'Sdílení bylo zrušeno.':'Fotky nelze sdílet. Zrušte výběr a přiložte je v e-mailu.';}
 return;
 }
 statusLine.textContent='Pokud se pošta neotevřela, napište přímo na '+email+'.';
 location.href='mailto:'+email+'?subject='+encodeURIComponent(title)+'&body='+encodeURIComponent(text);
};
