const $ = s => document.querySelector(s);
$('#menu').onclick = e => e.currentTarget.setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
if ($('.hero')) {
 const slides = [
  ['Engineering','motion.',$('.copy p').textContent,'motor','Illustrative motor cutaway','products','Explore products'],
  ['Motor','technology.','Compare asynchronous, permanent magnet and direct drive designs for your application.','132','Motor assembly','technology','View technology'],
  ['Custom','solutions.','Work with our team on drive design, application support and test bench validation.','102','Drive components','services','View services']
 ];
 let current = 0;
 document.querySelectorAll('.controls button').forEach((button,i)=>button.onclick=()=>{
  current=(current+(i?1:2))%3;
  const [title,end,text,image,alt,page,action]=slides[current];
  $('.copy h1').innerHTML=title+'<br><em>'+end+'</em>';
  $('.copy p').textContent=text;
  $('.actions a').href=page+'.html';
  $('.actions a').textContent=action+' →';
  $('.visual').classList.toggle('extra',current!==0);
  $('.visual').innerHTML='<img alt="'+alt+'" src="assets/'+image+'.webp">';
  $('.controls span').textContent='0'+(current+1);
  $('.controls i').style.setProperty('--progress',(current+1)*100/3+'%');
 });
}
if ($('form')) $('form').onsubmit=e=>{
 e.preventDefault();
 const body=Array.from(new FormData(e.target),([key,value])=>key+': '+value).join('\n');
 location.href='mailto:info@atpole.com?subject=Motor%20enquiry&body='+encodeURIComponent(body);
};
