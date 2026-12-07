const header = document.querySelector<HTMLElement>('#site-header');
const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle');
const nav = document.querySelector<HTMLElement>('#main-nav');
const closeMenu = () => {
 toggle?.setAttribute('aria-expanded', 'false');
 toggle?.setAttribute('aria-label', 'Open navigation');
 nav?.classList.remove('open');
 document.body.classList.remove('menu-open');
};
toggle?.addEventListener('click', () => {
 const open = toggle.getAttribute('aria-expanded') !== 'true';
 toggle.setAttribute('aria-expanded', String(open));
 toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
 nav?.classList.toggle('open', open);
 document.body.classList.toggle('menu-open', open);
 if (open) nav?.querySelector('a')?.focus();
});
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => {
 if (!document.body.classList.contains('menu-open')) return;
 if (e.key === 'Escape') { closeMenu(); toggle?.focus(); }
 if (e.key === 'Tab') {
  const items = [...(nav?.querySelectorAll<HTMLAnchorElement>('a') ?? []), toggle!];
  if (e.shiftKey && document.activeElement === items[0]) { e.preventDefault(); toggle?.focus(); }
  else if (!e.shiftKey && document.activeElement === toggle) { e.preventDefault(); items[0]?.focus(); }
 }
});
window.matchMedia('(min-width: 851px)').addEventListener('change', e => { if(e.matches) closeMenu(); });
let ticking = false;
const updateHeader = () => { header?.classList.toggle('scrolled', window.scrollY > 70); ticking = false; };
window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(updateHeader); ticking=true; } }, {passive:true});
updateHeader();
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const serviceItems = document.querySelectorAll<HTMLDetailsElement>('.service-item');
const activeEffects = new WeakMap<HTMLDetailsElement, Animation>();
let selected = Array.from(serviceItems).find(item => item.open);
let serviceImageAnimation: Animation | undefined;
const serviceImageCache = new Map<string, HTMLImageElement>();
const preloadServiceImage = (src: string) => {
 if (serviceImageCache.has(src)) return Promise.resolve(serviceImageCache.get(src)!);
 const preload = new Image();
 preload.decoding = 'async';
 preload.src = src;
 const ready = preload.decode?.().catch(() => undefined) ?? Promise.resolve();
 serviceImageCache.set(src, preload);
 return ready.then(() => preload);
};
serviceItems.forEach(item => { if (item.dataset.image) void preloadServiceImage('/assets/' + item.dataset.image); });
function unfold(item: HTMLDetailsElement, opening: boolean) {
 const summary = item.querySelector('summary')!;
 const panel = item.querySelector<HTMLElement>('.service-description')!;
 const start = item.getBoundingClientRect().height;
 activeEffects.get(item)?.cancel();
 item.open = true;
 panel.inert = !opening;
 const end = opening ? item.getBoundingClientRect().height : summary.offsetHeight + 1;
 const effect = item.animate([{height:start+'px'},{height:end+'px'}], {
  duration: reducedMotion.matches ? 0 : 440, easing:'cubic-bezier(.22,.8,.2,1)'
 });
 activeEffects.set(item,effect);
 effect.onfinish = () => { if(activeEffects.get(item)===effect) {item.open=opening; activeEffects.delete(item);} };
}
serviceItems.forEach(item => item.querySelector('summary')!.addEventListener('click',event => {
 event.preventDefault();
 const previous = selected;
 selected = previous === item ? undefined : item;
 if(previous) unfold(previous,false);
 if(!selected) return;
 unfold(item,true);
 const image=document.querySelector<HTMLImageElement>('#service-image');
 if(image && item.dataset.image) {
  const nextSrc='/assets/'+item.dataset.image;
  serviceImageAnimation?.cancel();
  const showImage = () => {
   image.src=nextSrc; image.alt=item.dataset.alt || ''; image.decoding='async';
   if(!reducedMotion.matches) serviceImageAnimation=image.animate([
    {opacity:.35,transform:'scale(1.035)',clipPath:'inset(0 0 0 12%)'},
    {opacity:1,transform:'scale(1)',clipPath:'inset(0)'}
   ],{duration:420,easing:'cubic-bezier(.22,.8,.2,1)',fill:'both'});
  };
  const cached=serviceImageCache.get(nextSrc);
  if(cached?.complete) showImage(); else void preloadServiceImage(nextSrc).then(showImage);
 }
 const caption=document.querySelector('#service-caption');
 if(caption) caption.textContent=item.querySelector('h3')?.textContent || '';
}));
const form=document.querySelector<HTMLFormElement>('#enquiry-form');
const serviceSelect=document.querySelector<HTMLSelectElement>('#service');
const initialService = new URLSearchParams(window.location.search).get('service');
if (serviceSelect && initialService && Array.from(serviceSelect.options).some(o => o.value === initialService)) serviceSelect.value = initialService;
document.querySelectorAll<HTMLAnchorElement>('[data-service]').forEach(a => a.addEventListener('click', () => {
 if (serviceSelect && a.dataset.service) { serviceSelect.value=a.dataset.service; serviceSelect.dispatchEvent(new Event('change')); }
}));
let inFlight=false;
let cooldownUntil=0;
form?.addEventListener('submit', async e => {
 e.preventDefault();
 if (inFlight || !form.reportValidity()) return;
 const status=document.querySelector<HTMLElement>('#form-status')!;
 const button=form.querySelector<HTMLButtonElement>('button[type=submit]')!;
 const showStatus = (message:string, state:string) => { status.textContent=message;status.dataset.state=state;status.focus(); };
 const data = new FormData(form);
 if (String(data.get('_gotcha') ?? '').trim()) { showStatus('Unable to submit this enquiry. Please call or email our team.', 'error'); return; }
 for (const name of ['name','email','message','service']) {
  const value=String(data.get(name) ?? '').trim();
  if (!value || (name==='message' && value.length<10)) {
   showStatus('Please complete all required fields. Include at least 10 characters in your message.', 'error'); return;
  }
  data.set(name,value);
 }
 if (/[\r\n]/.test(String(data.get('email'))) || /[\r\n]/.test(String(data.get('name')))) { showStatus('Please check your name and email address.', 'error'); return; }
 if (!serviceSelect || !Array.from(serviceSelect.options).some(o=>o.value === data.get('service') && o.value)) {showStatus('Please choose a listed service.', 'error');return;}
 const endpoint=form.dataset.endpoint;
 if (!endpoint) { showStatus('Online enquiry delivery is not yet activated. Please contact Rasel@desert-expert.com or +966 50 711 0832.', 'error'); return; }
 if (Date.now()<cooldownUntil) {showStatus('Please wait a moment before sending another enquiry.', 'error');return;}
 data.set('_subject',`New DECC Website Enquiry — ${data.get('service')}`);
 data.set('_replyto',String(data.get('email')));
 inFlight=true;button.disabled=true;button.textContent='Sending enquiry…';form.setAttribute('aria-busy','true');status.textContent='';
 const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),20000);
 try {
  const response=await fetch(endpoint,{method:'POST',body:data,headers:{Accept:'application/json'},signal:controller.signal});
  if (!response.ok) {throw new Error(response.status===429?'Too many enquiries have been sent. Please wait and try again, or contact us directly.':'Your enquiry could not be accepted. Please try again or contact our team by phone or email.');}
  cooldownUntil=Date.now()+30000;
  form.reset();showStatus('Thank you for contacting Desert Expert. Your enquiry has been received. Our team will get in touch with you.', 'success');
 } catch (error) {
  const message=error instanceof DOMException && error.name==='AbortError' ? 'The connection timed out. Delivery could not be confirmed. Please contact our team before resubmitting.' : error instanceof TypeError ? 'Unable to confirm delivery. Please check your connection or contact our team directly.' : error instanceof Error ? error.message : 'Unable to send your enquiry. Please contact our team directly.';
  showStatus(message,'error');
 } finally {clearTimeout(timeout);inFlight=false;button.disabled=false;button.innerHTML='Send enquiry <span aria-hidden="true">↗</span>';form.removeAttribute('aria-busy');}
});

import './scroll-motion';
