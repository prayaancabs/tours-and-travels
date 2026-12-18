(function () {
  'use strict';
  const packages = window.PRAYAAN_PILGRIMAGE_PACKAGES || [];
  const config = window.PRAYAAN_PILGRIMAGE_CONFIG || {};
  const origin = config.origin || 'Coimbatore';
  const imagePath = value => String(value || '').replace(/^\/images\//, (origin === 'Coimbatore' ? './' : '../') + 'images/');
  const brand = config.brand || 'Prayaan Cabs';
  const WHATSAPP_NUMBER = '919500530043';
  const byId = id => document.getElementById(id);
  const grid = byId('packageGrid');
  const filters = document.querySelectorAll('.duration-pill');
  const packageModalEl = byId('packageModal');
  const packageModal = packageModalEl && window.bootstrap ? new bootstrap.Modal(packageModalEl) : null;
  const form = byId('packageEnquiryForm');
  let selectedPackage = null;

  const durationMeta = {
    ALL: {label:'All Packages', title:`All pilgrimage routes from ${origin}`, hash:'all-pilgrimage-packages'},
    '1D': {label:'1 Day', title:'Nearby same-day pilgrimage trips', hash:'1day'},
    '2D': {label:'2 Days / 1 Night', title:'Major pilgrimage destinations', hash:'2days1night'},
    '3D': {label:'3 Days / 2 Nights', title:'Temple combinations and circuits', hash:'3days2nights'},
    '4D': {label:'4 Days / 3 Nights', title:'Extended pilgrimage circuits', hash:'4days3nights'}
  };
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
  const setText = (id,value) => {const el=byId(id);if(el) el.textContent=String(value??'');};
  const setHtml = (id,value) => {const el=byId(id);if(el) el.innerHTML=value;};
  const countLabel = n => `${n} ${n===1?'package':'packages'}`;
  const getPackage = id => packages.find(item=>item.id===id);

  function updateCounts(){
    Object.keys(durationMeta).forEach(d=>setText(`count-${d}`,countLabel(d==='ALL'?packages.length:packages.filter(p=>p.duration===d).length)));
  }
  function setActive(duration){
    filters.forEach(btn=>{const active=btn.dataset.duration===duration;btn.classList.toggle('active',active);btn.setAttribute('aria-pressed',String(active));});
    const meta=durationMeta[duration]||durationMeta.ALL;
    setText('activeDurationLabel',meta.label);setText('activeDurationTitle',meta.title);
  }
  function render(duration='ALL'){
    if(!grid)return;
    const filtered=duration==='ALL'?packages:packages.filter(p=>p.duration===duration);
    setText('packageCount',countLabel(filtered.length));
    grid.innerHTML=filtered.map(item=>`
      <article class="tour-mini-card pilgrimage-card" id="${escapeHtml(item.id)}" data-package-id="${escapeHtml(item.id)}" tabindex="-1">
        <div class="mini-card-image"><img src="${escapeHtml(imagePath(item.image))}" alt="${escapeHtml(item.title)}" loading="lazy" onerror="this.onerror=null;this.src='${escapeHtml(imagePath('/images/bg.jpg'))}';"><span class="mini-duration">${escapeHtml(item.nights)}</span></div>
        <div class="mini-card-content">
          <h3>${escapeHtml(item.title)}</h3>
          <p class="mini-route"><i class="bi bi-geo-alt-fill" aria-hidden="true"></i><span>${escapeHtml(item.route)}</span></p>
          <div class="mini-actions"><button class="quick-enquire-btn" type="button" data-open-package="${escapeHtml(item.id)}" aria-label="Enquire now about ${escapeHtml(item.title)}">Enquire Now</button></div>
        </div>
      </article>`).join('');
    grid.querySelectorAll('[data-open-package]').forEach(btn=>btn.addEventListener('click',()=>{
      const id=btn.dataset.openPackage;
      history.pushState(null,'',`#${encodeURIComponent(id)}`);
      openPackage(id);
    }));
  }
  function localMin(){const d=new Date(),p=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;}
  function formatDT(raw){return new Date(raw).toLocaleString('en-IN',{day:'2-digit',month:'short',year:'numeric',hour:'numeric',minute:'2-digit',hour12:true});}
  function openPackage(id){
    selectedPackage=getPackage(id);if(!selectedPackage||!packageModal||!form)return;
    form.reset();byId('packagePickupDateTime').min=localMin();
    setText('pilgrimageFormStatus','');
    setText('modalPackageDuration',selectedPackage.nights);
    setText('modalPackageTitle',selectedPackage.title);
    setText('modalPackageRoute',selectedPackage.route);
    setHtml('modalItinerary',(selectedPackage.itinerary||[]).map((step,i)=>`<div class="itinerary-item"><strong>Day ${i+1}</strong><span>${escapeHtml(step)}</span></div>`).join(''));
    packageModal.show();
  }
  function showFromHash(){
    let hash;
    try{hash=decodeURIComponent((window.location.hash||'').replace(/^#/,''));}catch{return false;}
    if(!hash)return false;
    const duration=Object.keys(durationMeta).find(d=>durationMeta[d].hash===hash);
    if(duration){setActive(duration);render(duration);setTimeout(()=>{const t=byId(hash)||document.querySelector('.tour-browser-section');if(t)t.scrollIntoView({behavior:'smooth',block:'start'});},160);return true;}
    const found=getPackage(hash);if(!found)return false;
    setActive(found.duration);render(found.duration);
    setTimeout(()=>{const t=byId(hash);if(t){t.scrollIntoView({behavior:'smooth',block:'center'});t.classList.add('highlight-package');setTimeout(()=>t.classList.remove('highlight-package'),2200);}},160);
    return true;
  }
  filters.forEach(btn=>btn.addEventListener('click',()=>{
    const duration=btn.dataset.duration;const hash=btn.dataset.durationHash||durationMeta[duration]?.hash;
    setActive(duration);render(duration);if(hash)history.pushState(null,'',`#${hash}`);
  }));

  function sendEnquiry(event){
    event.preventDefault();
    if(!selectedPackage||!form)return;
    const pickup=byId('packageFrom').value.trim();
    const drop=byId('packageDrop').value.trim();
    const pickupInput=byId('packagePickupDateTime');
    const pickupDateTime=pickupInput.value;
    const pickupTime=new Date(pickupDateTime).getTime();
    const passengers=Number(byId('passengerCount').value);
    pickupInput.min=localMin();
    if(!form.reportValidity()) {setText('pilgrimageFormStatus','Please complete the required trip details.');return;}
    if(!pickup||!drop||!pickupDateTime||!Number.isFinite(pickupTime)||pickupTime<Date.now()-60000||!Number.isSafeInteger(passengers)||passengers<1){
      setText('pilgrimageFormStatus','Please enter valid pickup and drop locations, a future pickup time, and the passenger count.');return;
    }
    setText('pilgrimageFormStatus','');
    const itinerary=(selectedPackage.itinerary||[]).map((step,i)=>`Day ${i+1}: ${step}`).join('\n');
    const message=[`*${brand.toUpperCase()} – PILGRIMAGE TOUR ENQUIRY*`,'',`Package: ${selectedPackage.title}`,`Duration: ${selectedPackage.nights}`,`Route: ${selectedPackage.route}`,'',`Pickup: ${pickup}`,`Drop: ${drop}`,`Pickup Date & Time: ${formatDT(pickupDateTime)}`,`Passenger Count: ${passengers}`,'','*Itinerary*',itinerary,'','Please confirm availability and share the quotation.'].join('\n');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');
  }
  if(form){form.addEventListener('submit',sendEnquiry);form.addEventListener('input',()=>setText('pilgrimageFormStatus',''));}
  updateCounts();
  if(!showFromHash()){setActive('ALL');render('ALL');}
  window.addEventListener('hashchange',showFromHash);
})();
