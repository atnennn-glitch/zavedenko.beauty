document.documentElement.classList.add('js');
// Replace this URL once the real payment link is provided.
const PAYMENT_URL = 'https://buy.stripe.com/fZudR8cAH5P1edzguJ8so01';
document.querySelectorAll('[data-buy]').forEach(a => a.href = PAYMENT_URL);
if('IntersectionObserver' in window) {
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.08});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
 const sticky=document.querySelector('.mobile-cta');
 const endObserver=new IntersectionObserver(entries=>entries.forEach(e=>sticky.classList.toggle('hidden',e.isIntersecting)),{threshold:.25});
 endObserver.observe(document.querySelector('.final-buy'));
} else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));
