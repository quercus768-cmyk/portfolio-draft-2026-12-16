const caseDialog=document.querySelector('.case-zoom');
let caseOpener;
const deviceViews=[...document.querySelectorAll('.device-view')];
const deviceNames=['Компьютер','Планшет','Телефон'];
const deviceControls=document.createElement('div');
deviceControls.className='zoom-devices';deviceControls.hidden=true;
deviceControls.innerHTML='<button type="button" class="zoom-previous" aria-label="Предыдущее устройство">← Назад</button><span aria-live="polite"></span><button type="button" class="zoom-next" aria-label="Следующее устройство">Далее →</button>';
caseDialog.querySelector('.zoom-toolbar').after(deviceControls);
let deviceIndex=0;
function showDevice(index){
 deviceIndex=(index+deviceViews.length)%deviceViews.length;
 const view=deviceViews[deviceIndex];
 const image=caseDialog.querySelector('img');image.src=view.dataset.image;image.alt=view.querySelector('img').alt;
 deviceControls.querySelector('span').textContent=deviceNames[deviceIndex];
 caseDialog.querySelector('.zoom-scroll').scrollTop=0;
 document.querySelectorAll('.device-tabs button').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===deviceIndex)));
 deviceViews.forEach((element,i)=>element.hidden=i!==deviceIndex);
 document.querySelector('.device-stage').dataset.device=String(deviceIndex);
}
deviceControls.querySelector('.zoom-previous').addEventListener('click',()=>showDevice(deviceIndex-1));
deviceControls.querySelector('.zoom-next').addEventListener('click',()=>showDevice(deviceIndex+1));
function openCaseImage(source,alt,opener){
 caseOpener=opener;
 const index=deviceViews.findIndex(view=>view.dataset.image===source);
 deviceControls.hidden=index<0;
 const image=caseDialog.querySelector('img');image.src=source;image.alt=alt;
 if(index>=0)showDevice(index);
 caseDialog.showModal();caseDialog.querySelector('.zoom-scroll').scrollTop=0;caseDialog.querySelector('.zoom-close').focus();
}
document.querySelectorAll('[data-device]').forEach(button=>{
 if(button.tagName!=='BUTTON')return;
 button.addEventListener('click',()=>{
  document.querySelectorAll('.device-tabs button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  document.querySelectorAll('.device-view').forEach((el,i)=>el.hidden=String(i)!==button.dataset.device);
  document.querySelector('.device-stage').dataset.device=button.dataset.device;
 });
});
document.querySelectorAll('[data-image]').forEach(el=>el.addEventListener('click',e=>{
 e.preventDefault();openCaseImage(el.dataset.image,el.querySelector('img')?.alt||'Оригинал отзыва заказчицы',el);
}));
document.querySelector('.enlarge-current').addEventListener('click',e=>{
 const active=document.querySelector('.device-view:not([hidden])');openCaseImage(active.dataset.image,active.querySelector('img').alt,e.currentTarget);
});
caseDialog.querySelector('.zoom-close').addEventListener('click',()=>caseDialog.close());
caseDialog.addEventListener('keydown',e=>{if(deviceControls.hidden)return;if(e.key==='ArrowRight'){e.preventDefault();showDevice(deviceIndex+1)}if(e.key==='ArrowLeft'){e.preventDefault();showDevice(deviceIndex-1)}});
caseDialog.addEventListener('click',e=>{if(e.target===caseDialog)caseDialog.close()});
caseDialog.addEventListener('close',()=>caseOpener?.focus());
