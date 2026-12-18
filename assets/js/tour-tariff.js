(function () {
  'use strict';
  const data = window.PRAYAAN_TOUR_PACKAGES;
  const checkout = window.PRAYAAN_TOUR_CHECKOUT;
  if (!data || !checkout) return;
  const $ = (id) => document.getElementById(id);
  const origin = document.body.dataset.origin || 'Coimbatore';
  const tabs = Array.from(document.querySelectorAll('.package-tab[data-package]'));
  const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const currency = (v) => Number.isFinite(v) ? new Intl.NumberFormat('en-IN', { style:'currency', currency:'INR', maximumFractionDigits:0 }).format(v) : 'On Request';
  const branchText = (text) => origin === 'Coimbatore' ? String(text) : String(text).replace(/\bCoimbatore\b/gi,origin);
  const durationHash = ['one','two','three','four','five','six','seven'].reduce((o,name,i)=>(o[`${name}-day-tour-packages`]=`${i+1}D`,o),{});
  let active = '1D', selected = '', booking = null, customer = null, paymentInProgress = false, paymentReceived = false;
  const form = $('tourBookingForm');
  const modalEl = $('tourBookingModal');
  let modal;
  const summaryRow = (label,val) => `<div><span>${escape(label)}</span><strong>${escape(val)}</strong></div>`;
  const pkg = () => data[active];
  const route = () => pkg().destinations[selected];
  function updateHash(value) {
    if (!value) return;
    history.replaceState(null,'','#'+encodeURIComponent(value));
  }
  function selectHash() {
    let raw;
    try { raw=decodeURIComponent(location.hash.slice(1)).toLowerCase(); } catch { raw=''; }
    if(raw==='mysroe-coorg-3d')raw='mysore-coorg-3d';
    if(durationHash[raw]){ active=durationHash[raw];selected='';return; }
    if(raw==='all-tour-packages'){active='1D';selected='';return;}
    for(const [code,group] of Object.entries(data)){
      const match=Object.entries(group.destinations).find(([name,d])=>String(d.hash).toLowerCase()===raw || name.toLowerCase().replace(/[^a-z0-9]+/g,'-')===raw);
      if(match){active=code;selected=match[0];return;}
    }
  }
  function render() {
    const group=pkg();
    if(!group.destinations[selected]) selected=Object.keys(group.destinations)[0];
    const destination=route();
    tabs.forEach(tab=>{const current=tab.dataset.package===active;tab.classList.toggle('active',current);tab.setAttribute('aria-pressed',String(current));});
    $('destinationSidebar').innerHTML=Object.keys(group.destinations).map(name=>`<button type="button" class="tour-destination-btn${name===selected?' active':''}" data-destination="${escape(name)}" aria-pressed="${name===selected}">${escape(name)}</button>`).join('');
    $('packageHeading').textContent=group.title;
    $('routeLine').textContent=`${origin} – ${selected} – ${origin}`;
    const limit=destination.kmLimit||group.kmLimit;
    $('kmLimit').textContent=limit?`${limit} km limit`:'';
    $('itineraryTitle').textContent=`${selected} Itinerary`;
    $('tariffTableBody').innerHTML=destination.vehicles.map((vehicle,i)=>{
      const request=vehicle.enquireOnly||vehicle.price===null;
      return `<tr><td><div class="vehicle-name">${escape(vehicle.name)}</div><div class="vehicle-type">${escape(vehicle.type)}</div></td><td><div class="dynamic-tariff base-rate${request?' on-request':''}">${escape(currency(vehicle.price))}</div></td><td><button type="button" class="btn-book-table${request?' enquire-table':''}" data-select-vehicle="${i}" aria-label="${request?'Enquire about':'Select'} ${escape(vehicle.name)}">${request?'ENQUIRE':'BOOK NOW'}</button></td></tr>`;
    }).join('');
    $('itineraryContent').innerHTML=destination.itinerary.map(item=>`<tr><td>${escape(item.day)}</td><td>${escape(branchText(item.text))}</td></tr>`).join('');
    updateHash(destination.hash);
  }
  function displayStep(step) {
    form.hidden=step!=='booking';
    $('tourPaymentSummary').hidden=step!=='payment';
    $('tourPaymentResult').hidden=step!=='result';
  }
  function nowInput() {
    const date=new Date(), pad=n=>String(n).padStart(2,'0');
    return `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }
  function openBooking(index) {
    const dest=route(), vehicle=dest.vehicles[index];
    if(!vehicle) return;
    booking={duration:active,title:pkg().title,destination:selected,kmLimit:dest.kmLimit||pkg().kmLimit||'',vehicle:`${vehicle.name} – ${vehicle.type}`,price:vehicle.price,enquireOnly:vehicle.enquireOnly||vehicle.price===null};
    customer=null;paymentInProgress=false;paymentReceived=false;
    form.reset(); $('tourPickupDate').min=nowInput();
    $('tourBookingSummary').innerHTML=[['Package',booking.title],['Destination',booking.destination],['Vehicle',booking.vehicle],['KM Limit',booking.kmLimit?`${booking.kmLimit} km`:'On request'],['Total Tariff',currency(booking.price)]].map(x=>summaryRow(...x)).join('');
    $('tourPayBtn').hidden=booking.enquireOnly;
    $('tourPayBtn').disabled=booking.enquireOnly;
    $('tourEnquireBtn').parentElement.classList.toggle('single-action',booking.enquireOnly);
    $('tourFormStatus').textContent=''; $('tourPaymentStatus').textContent='';
    $('tourBookingTitle').textContent=booking.enquireOnly?'Enquire About Tour Package':'Tour Package Booking';
    displayStep('booking');
    if(window.bootstrap?.Modal){modal=bootstrap.Modal.getOrCreateInstance(modalEl);modal.show();}
    else { $('tariffSection').scrollIntoView(); alert('The booking window could not load. Please refresh or enquire on WhatsApp.'); }
  }
  function validate() {
    const dateTime=$('tourPickupDate').value, pickup=$('tourPickupLocation').value.trim();
    $('tourPickupDate').min=nowInput();
    if(!form.reportValidity()) { $('tourFormStatus').textContent='Please complete all required fields.';return null; }
    const pickupTime = new Date(dateTime).getTime();
    if(!pickup||!dateTime||!Number.isFinite(pickupTime)||pickupTime<Date.now()-60000){$('tourFormStatus').textContent='Enter a future pickup date and time, and your pickup location.';return null;}
    $('tourFormStatus').textContent='';
    return {dateTime,pickup};
  }
  function formatDate(raw) { return new Date(raw).toLocaleString('en-IN',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit',hour12:true}); }
  function message(details,payment) {
    const lines=['*PRAYAAN CABS – TOUR PACKAGE*',`Package: ${booking.title}`,`Destination: ${booking.destination}`,`Vehicle: ${booking.vehicle}`,`Pickup: ${details.pickup}`,`Pickup date & time: ${formatDate(details.dateTime)}`,`Tariff: ${currency(booking.price)}`,`KM limit: ${booking.kmLimit?booking.kmLimit+' km':'On request'}`];
    if(payment) lines.push('',`*Payment reference received*`,`Razorpay ID: ${payment.id}`,`Advance: ${currency(payment.amount)}`,`Balance: ${currency(booking.price-payment.amount)}`,'Please verify payment and confirm my booking.');
    else lines.push('','Please confirm availability and package details.');
    return lines.join('\n');
  }
  function whatsapp(text){return 'https://wa.me/'+checkout.whatsapp+'?text='+encodeURIComponent(text);}
  function openEnquiry() {
    if(!booking||!(customer=validate()))return;
    window.open(whatsapp(message(customer)), '_blank','noopener,noreferrer');
  }
  function advance(){return Math.round(booking.price*checkout.advancePercent/100);}
  function showPayment() {
    if(!booking||booking.enquireOnly||!Number.isFinite(booking.price)||!(customer=validate()))return;
    $('tourPaymentAmounts').innerHTML=[['Package tariff',currency(booking.price)],['10% advance',currency(advance())],['Balance payable',currency(booking.price-advance())]].map(x=>summaryRow(...x)).join('');
    $('tourAdvanceBtn').textContent=`Pay Advance 10% – ${currency(advance())}`;
    $('tourAdvanceBtn').disabled=false;
    $('tourPaymentStatus').textContent='';
    displayStep('payment');
  }
  function sheetSubmit(type, amount, paymentId, status) {
    const target=$('tourSheetForm');
    target.action=checkout.sheet;
    // Preserve the existing sheet column mapping without requesting contact details twice.
    const fields={name:'',phone:'',tripType:'Tour Package '+booking.duration,pickup:customer.pickup,intermediate:booking.destination,drop:origin,days:parseInt(booking.duration,10),kmLimit:booking.kmLimit,pickupDateTime:formatDate(customer.dateTime),returnDateTime:'',vehicle:booking.vehicle,baseFare:booking.price,gst:'',addons:'',totalFare:booking.price,paymentType:type,paymentAmount:amount,paymentStatus:status,paymentId};
    target.replaceChildren();
    for(const [name,value] of Object.entries(fields)){const input=document.createElement('input');input.type='hidden';input.name=name;input.value=String(value??'');target.append(input);}
    // The incumbent endpoint records payment references; it is not a verification endpoint.
    try{target.submit();}catch{ /* Payment reference remains visible to the customer. */ }
  }
  function startPayment() {
    if(!booking||!customer||booking.enquireOnly||paymentInProgress||paymentReceived)return;
    if(typeof window.Razorpay!=='function'){$('tourPaymentStatus').textContent='Payment checkout could not load. Please refresh or enquire on WhatsApp.';return;}
    const payable=advance();
    if(!Number.isSafeInteger(payable)||payable<=0){$('tourPaymentStatus').textContent='This tariff is not available for online payment.';return;}
    paymentInProgress=true;
    const button=$('tourAdvanceBtn'); button.disabled=true;
    $('tourPaymentStatus').textContent='Opening Razorpay checkout…';
    sheetSubmit('Tour Advance - Initiated',0,'','Pending');
    const clear=(status)=>{paymentInProgress=false;button.disabled=false;$('tourPaymentStatus').textContent=status;};
    try{
      const rzp=new Razorpay({key:checkout.key,amount:payable*100,currency:'INR',name:'Prayaan Cabs',description:`Tour advance – ${booking.destination} (${booking.duration})`,notes:{package:booking.title,destination:booking.destination,vehicle:booking.vehicle,pickup:customer.pickup},theme:{color:'#0d6efd'},modal:{ondismiss:()=>{if(!paymentReceived)clear('Checkout closed. You may try again or return to your booking.');}},handler:(response)=>{
        const id=String(response?.razorpay_payment_id||'');
        if(!id){clear('No payment reference was returned. Please contact Prayaan Cabs before retrying.');return;}
        paymentReceived=true;paymentInProgress=false;
        // Existing checkout uses the public key and callback, with no server verification API in this archive.
        // Do not claim that a callback alone proves capture, settlement, or booking confirmation.
        sheetSubmit('Online Tour Advance',payable,id,'Pending verification');
        $('tourResultDetails').innerHTML=[['Payment reference',id],['Advance',currency(payable)],['Balance',currency(booking.price-payable)],['Status','Awaiting verification']].map(x=>summaryRow(...x)).join('');
        $('tourResultWhatsApp').href=whatsapp(message(customer,{id,amount:payable}));
        $('tourBookingTitle').textContent='Payment Reference';
        displayStep('result');
      }});
      rzp.on('payment.failed',()=>{$('tourPaymentStatus').textContent='Payment was not completed. Please check your payment status before retrying.';});
      rzp.open();
    }catch{clear('Could not open checkout. Please try again or enquire on WhatsApp.');}
  }
  form.addEventListener('submit',e=>e.preventDefault());
  tabs.forEach(tab=>tab.addEventListener('click',()=>{active=tab.dataset.package;selected='';render();}));
  $('destinationSidebar').addEventListener('click',e=>{const button=e.target.closest('[data-destination]');if(!button)return;selected=button.dataset.destination;render();if(innerWidth<992)$('tariffSection').scrollIntoView({behavior:'smooth',block:'start'});});
  $('tariffTableBody').addEventListener('click',e=>{const button=e.target.closest('[data-select-vehicle]');if(button)openBooking(Number(button.dataset.selectVehicle));});
  $('scrollLeftBtn').addEventListener('click',()=>$('packageTabsRow').scrollBy({left:-260,behavior:'smooth'}));
  $('scrollRightBtn').addEventListener('click',()=>$('packageTabsRow').scrollBy({left:260,behavior:'smooth'}));
  $('tourEnquireBtn').addEventListener('click',openEnquiry);
  $('tourPayBtn').addEventListener('click',showPayment);
  $('tourBackBtn').addEventListener('click',()=>{if(!paymentInProgress)displayStep('booking');});
  $('tourAdvanceBtn').addEventListener('click',startPayment);
  window.addEventListener('hashchange',()=>{selectHash();render();});
  modalEl.addEventListener('hide.bs.modal',e=>{if(paymentInProgress)e.preventDefault();});
  selectHash(); render();
  const activeTab=tabs.find(t=>t.dataset.package===active);
  if(activeTab)$('packageTabsRow').scrollLeft=Math.max(0,activeTab.offsetLeft-$('packageTabsRow').offsetLeft-8);
})();
