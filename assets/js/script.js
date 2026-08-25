const header=document.querySelector('.site-header');
const toggle=document.querySelector('.menu-toggle');
const menu=document.querySelector('.main-nav');
const updateHeader=()=>header.classList.toggle('scrolled',window.scrollY>24);
updateHeader();window.addEventListener('scroll',updateHeader,{passive:true});

toggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',open);toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')});
document.querySelectorAll('.main-nav a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

for(const track of document.querySelectorAll('.drag-scroll')){
  let down=false,startX=0,startLeft=0;
  track.addEventListener('pointerdown',e=>{down=true;track.classList.add('dragging');track.setPointerCapture(e.pointerId);startX=e.clientX;startLeft=track.scrollLeft});
  track.addEventListener('pointermove',e=>{if(!down)return;track.scrollLeft=startLeft-(e.clientX-startX)});
  const stop=()=>{down=false;track.classList.remove('dragging')};
  track.addEventListener('pointerup',stop);track.addEventListener('pointercancel',stop);track.addEventListener('pointerleave',stop);
}

const phone=document.querySelector('#phone');
phone.addEventListener('input',()=>{let v=phone.value.replace(/\D/g,'').slice(0,11);if(v.length>2)v=`(${v.slice(0,2)}) ${v.slice(2)}`;if(v.replace(/\D/g,'').length>6){const digits=v.replace(/\D/g,'');v=`(${digits.slice(0,2)}) ${digits.slice(2,7)}-${digits.slice(7,11)}`}phone.value=v});

const form=document.querySelector('#quoteForm');
const err=document.querySelector('#formError');
form.addEventListener('submit',e=>{
  e.preventDefault();err.textContent='';
  if(!form.checkValidity()){err.textContent='Preencha todos os campos obrigatórios para continuar.';form.reportValidity();return}
  const data=new FormData(form);
  const dateVal=data.get('date');
  const date=dateVal?new Date(`${dateVal}T12:00:00`).toLocaleDateString('pt-BR'):'Não informada';
  const msg=[
    'Olá! Vim pelo site da Party Truck e gostaria de solicitar um orçamento.',
    '',
    `*Nome:* ${data.get('name')}`,
    `*Telefone:* ${data.get('phone')}`,
    `*Tipo de evento:* ${data.get('event')}`,
    `*Serviço desejado:* ${data.get('service')}`,
    `*Como nos conheceu:* ${data.get('discovery')}`,
    `*Data do evento:* ${date}`,
    `*Local:* ${data.get('place')}`,
    `*Quantidade de convidados:* ${data.get('guests')}`
  ].join('\n');
  if(typeof window.gtag==='function') window.gtag('event','lead_whatsapp',{event_category:'whatsapp_form'});
  window.open(`https://wa.me/5598989184034?text=${encodeURIComponent(msg)}`,'_blank','noopener');
});

document.querySelector('#year').textContent=new Date().getFullYear();
