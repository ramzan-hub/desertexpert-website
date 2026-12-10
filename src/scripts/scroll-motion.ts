/**
 * Reversible, scroll-scrubbed motion. Every animation is paused and its progress
 * follows the element's document position, including browsers without ViewTimeline.
 */
const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
type Track = { element: HTMLElement; animation: Animation; top: number; height: number; image: boolean };
let tracks: Track[] = [];
let frame = 0;
let refreshTimer = 0;

function paint() {
  frame = 0;
  const viewport = window.innerHeight;
  const position = window.scrollY;
  for (const track of tracks) {
    const distance = viewport * (track.image ? .95 : .68);
    const start = track.top - viewport * 1.04;
    const progress = Math.max(0, Math.min(1, (position - start) / distance));
    track.animation.currentTime = progress * 1000;
  }
}
function schedule() {
  if (!frame) frame = requestAnimationFrame(paint);
}
function rebuild() {
  tracks.forEach(track => track.animation.cancel());
  tracks = [];
  if (preference.matches) return;
  const selector = [
    'main h2','main h3','main p','main blockquote',
    'main .eyebrow','main .section-meta','main .image-caption',
    'main .service-number','main .service-detail','main .industry-number',
    'main .step','main .project-index','main .download-meta',
    'main .capabilities>div','main .challenge-row','main .challenge-heading',
    'main li:not(:has(h3,p))','main .button','main .text-link',
    'main .form-grid label','main .consent','main .form-bottom',
    'main .contact-details>a','main .hero-kicker','main .hero-foot',
    'main .about-image','main .service-visual','main .industry-photo',
    'main .project-image','main .profile-book','main .quality-image img','main .workforce-image','main .why-image','main .director-image','main .process-image',
    'footer .footer-top>div','footer .footer-bottom'
  ].join(',');
  document.querySelectorAll<HTMLElement>(selector).forEach((element,index) => {
    if (!element.getClientRects().length) return;
    const image = element.matches('.about-image,.service-visual,.industry-photo,.project-image,.profile-book,.quality-image img,.workforce-image,.why-image,.director-image,.process-image');
    const heading = element.matches('h1,h2,h3,blockquote');
    const label = element.matches('.eyebrow,.section-meta,.service-number,.step,.industry-number,.project-index');
    const offset = index % 2 === 0 ? -26 : 26;
    const secondaryImage = element.dataset.motion === 'secondary';
    const frames: Keyframe[] = image
      ? (secondaryImage ? [{translate:'75px 45px',scale:.9,rotate:'-2deg',clipPath:'inset(0)'},{translate:'0 0',scale:1,rotate:'0deg',clipPath:'inset(0)'}] : [{translate:'0 85px',clipPath:'inset(12% 18% 12% 0)'},{translate:'0 -12px',clipPath:'inset(0)'}])
      : heading
      ? [{translate:'0 72px',clipPath:'inset(0 0 80% 0)'},{translate:'0 0',clipPath:'inset(0)'}]
      : label
      ? [{translate:offset+'px 0'},{translate:'0 0'}]
      : [{translate:'0 55px',opacity:.45},{translate:'0 0',opacity:1}];
    const bounds = element.getBoundingClientRect();
    const animation = element.animate(frames,{duration:1000,fill:'both',easing:secondaryImage?'cubic-bezier(.16,.8,.22,1)':'cubic-bezier(.2,.6,.3,1)'});
    animation.pause();
    element.dataset.scrollMotion = image ? 'image-mask' : heading ? 'type-mask' : label ? 'annotation' : 'body';
    tracks.push({element,animation,top:bounds.top+window.scrollY,height:bounds.height,image});
    if (image) {
      const photo = element.querySelector<HTMLElement>('img');
      if (photo) {
        const photoAnimation = photo.animate(secondaryImage ? [{transform:'scale(1.08)'},{transform:'scale(1)'}] : [{transform:'scale(1.17)'},{transform:'scale(1)'}],{duration:1000,fill:'both'});
        photoAnimation.pause();
        tracks.push({element:photo,animation:photoAnimation,top:bounds.top+window.scrollY,height:bounds.height,image:true});
      }
    }
  });
  paint();
}
function refresh() {
  clearTimeout(refreshTimer);
  refreshTimer = window.setTimeout(rebuild,80);
}
window.addEventListener('scroll',schedule,{passive:true});
window.addEventListener('resize',refresh,{passive:true});
window.addEventListener('load',refresh,{once:true});
preference.addEventListener('change',rebuild);
document.querySelectorAll('details').forEach(detail=>detail.addEventListener('toggle',refresh));
document.fonts.ready.then(rebuild);
