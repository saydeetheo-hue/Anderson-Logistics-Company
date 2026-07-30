// Mobile menu (simple)
document.getElementById('menuToggle')?.addEventListener('click',()=>{
  document.querySelector('.nav-links').style.display = 
    document.querySelector('.nav-links').style.display === 'flex' ? 'none' : 'flex';
});

// Tracker logic
document.getElementById('trackBtn').addEventListener('click',()=>{
  const val = document.getElementById('trackInput').value.trim();
  const result = document.getElementById('trackResult');
  const msg = document.getElementById('trackMsg');
  if(!val){ alert('Enter a tracking ID e.g. AND-7842-9201'); return; }
  result.classList.remove('hidden');
  msg.textContent = `Tracking ${val}: Currently at Accra Hub. Estimated delivery today by 4:30 PM.`;
  result.scrollIntoView({behavior:'smooth'});
});

// Quote calculator
const fType = document.getElementById('fType');
const dist = document.getElementById('dist');
const weight = document.getElementById('weight');
const priceEl = document.getElementById('price');
function calc(){
  const d = parseInt(dist.value);
  const w = parseInt(weight.value);
  const rate = parseFloat(fType.value);
  const price = Math.round((d*0.3 + w*rate) + 150);
  document.getElementById('distVal').textContent = d + ' km';
  document.getElementById('weightVal').textContent = w + ' kg';
  priceEl.textContent = '$' + price.toLocaleString();
}
[fType, dist, weight].forEach(el=>el.addEventListener('input',calc));
calc();

// Contact fake send
document.getElementById('sendBtn').addEventListener('click',()=>{
  const btn = document.getElementById('sendBtn');
  btn.textContent = 'Message Sent ✓';
  btn.style.background = '#16a34a';
  setTimeout(()=>{btn.textContent='Send Message'; btn.style.background='';},2000);
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    e.preventDefault();
    document.querySelector(a.getAttribute('href'))?.scrollIntoView({behavior:'smooth'});
  });
});