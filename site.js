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

if ($('.team')) {
  const people = [...document.querySelectorAll('.person')];
  const faces = [...document.querySelectorAll('[data-person]')];
  let index = 0;
  function showPerson(n) {
    index = (n + people.length) % people.length;
    people.forEach((person, i) => {
      person.hidden = i !== index;
      faces[i].setAttribute('aria-pressed', String(i === index));
    });
    $('#count').textContent = (index + 1) + ' / ' + people.length;
  }
  faces.forEach((face, i) => face.onclick = () => showPerson(i));
  $('#next').onclick = () => showPerson(index + 1);
  $('#prev').onclick = () => showPerson(index - 1);
  $('.team').onkeydown = e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      showPerson(index + (e.key === 'ArrowLeft' ? -1 : 1));
      if (e.target.hasAttribute('data-person')) faces[index].focus();
    }
  };
  let start;
  $('.profiles').ontouchstart = e => { start = e.touches[0]; };
  $('.profiles').ontouchend = e => {
    if (!start) return;
    const end = e.changedTouches[0], dx = end.clientX - start.clientX;
    if (Math.abs(dx) > Math.max(45, Math.abs(end.clientY - start.clientY))) showPerson(index + (dx < 0 ? 1 : -1));
    start = null;
  };
  showPerson(0);
}
