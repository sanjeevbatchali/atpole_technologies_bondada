const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];

if ($('.filters')) {
  const announce = () => {
    $('.filter-status').textContent = all('[data-cat]:not([hidden])').length + ' product families';
  };
  $('.filters').hidden = false;
  announce();
  for (const button of all('[data-filter]')) {
    button.onclick = () => {
      const selected = button.dataset.filter;
      all('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      all('[data-cat]').forEach(a => a.hidden = selected !== 'all' && a.dataset.cat !== selected);
      announce();
    };
  }
}

if ($('.matrix')) {
  const table = $('.matrix table');
  const headings = [...table.rows[0].cells].slice(1);
  const container = $('.compare-controls');
  container.hidden = false;
  const controls = headings.map((heading, i) => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = true;
    label.append(input, heading.textContent);
    container.append(label);
    input.onchange = () => {
      if (!controls.some(item => item.checked)) {
        input.checked = true;
        $('.selection').textContent = 'Keep at least one model selected.';
        return;
      }
      for (const row of table.rows) row.cells[i+1].hidden = !input.checked;
      all('.model-links a')[i].hidden = !input.checked;
      const count = controls.filter(item => item.checked).length;
      table.style.setProperty('--columns', count);
      hint();
    };
    return input;
  });
  table.style.setProperty('--columns', controls.length);
}

if ($('.team')) {
  $('.arrows').hidden = false;
  $('.faces').hidden = false;
}
const form = $('.draft form');
if (form) {

  const fields = form.elements;
  const subject = new URLSearchParams(location.search).get('topic');
  if (subject?.trim()) fields.topic.value = Array.from(subject.trim()).slice(0,100).join('').replace(/[\r\n]/g,' ');
  const statusLine = form.querySelector('[role=status]');
  const fallback = form.querySelector('[readonly]');
  const body = () => [
    'Enquiry: ' + fields.topic.value,
    'Name: ' + fields.namedItem('name').value,
    'Email: ' + fields.email.value,
    'Phone: ' + (fields.phone.value || 'Not provided'),
    '', fields.message.value
  ].join('\n');
  fields.message.addEventListener('input', () => {
    fields.message.setCustomValidity(fields.message.value.trim() ? '' : 'Enter your project details.');
  });
  form.oninput = () => {
    statusLine.textContent = '';
    fallback.hidden = true;
  };
  form.addEventListener('submit', event => {
    event.preventDefault();
    const url = 'mailto:info@atpole.com?subject=' + encodeURIComponent(fields.topic.value)
      + '&body=' + encodeURIComponent(body());
    if (url.length > 1900) {
      statusLine.textContent = 'For longer messages, copy the draft and email it to info@atpole.com.';
      return;
    }
    statusLine.textContent = 'Send the draft in your email app. If it did not open, use Copy draft.';
    location.href = url;
  });
  form.hidden = false;
  $('#copy').onclick = async () => {
    if (!form.reportValidity()) return;
    try {
      await navigator.clipboard.writeText(body());
      statusLine.textContent = 'Draft copied. Paste it into an email to info@atpole.com.';
    } catch {
      fallback.value = body();
      fallback.hidden = false;
      fallback.select();
      statusLine.textContent = 'Copy the selected draft and email it to info@atpole.com.';
    }
  };
}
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
  const profiles = $('.profiles');
  profiles.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive:true});
  profiles.addEventListener('touchcancel', () => { start = null; });
  profiles.addEventListener('touchend', e => {
    if (!start) return;
    const end = e.changedTouches[0], dx = end.clientX - start.clientX;
    if (Math.abs(dx) > Math.max(45, Math.abs(end.clientY - start.clientY))) showPerson(index + (dx < 0 ? 1 : -1));
    start = null;
  }, {passive:true});
  showPerson(0);
}


const comparison = $('.matrix');
function hint() {
  const wide = comparison.scrollWidth > comparison.clientWidth + 2;
  comparison.classList.toggle('wide', wide);
  comparison.tabIndex = wide ? 0 : -1;
  const count = all('.compare-controls input:checked').length;
  $('.selection').textContent = count + (count === 1 ? ' model' : ' models') +
    (wide ? ' · Scroll sideways for more columns.' : ' selected');
}
if (comparison) {
  hint();
  if ('ResizeObserver' in window) new ResizeObserver(hint).observe(comparison.querySelector('table'));
  window.addEventListener('resize', hint);
}
