/* DigiCafe ITR deadline popup for AY 2026-27 */
(function () {
  'use strict';
  if (!/\/Digicafe\/?$/i.test(location.pathname)) return;
  if (window.__digicafeItrPopupLoaded) return;
  window.__digicafeItrPopupLoaded = true;

  const key = 'digicafe_itr_deadline_popup_dismissed_session_v1';
  const style = document.createElement('style');
  style.id = 'dc-itr-popup-style';
  style.textContent = `
    #dc-itr-popup{position:fixed;inset:0;z-index:2147482500;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(4,15,30,.80);backdrop-filter:blur(6px)}
    #dc-itr-popup.open{display:flex}
    #dc-itr-popup .dc-itr-dialog{position:relative;width:min(620px,100%);max-height:92vh;overflow:auto;background:#fff;border-radius:20px;box-shadow:0 28px 90px rgba(0,0,0,.4);color:#102f55;font-family:Inter,Arial,sans-serif}
    #dc-itr-popup .dc-itr-head{padding:25px 26px 22px;background:linear-gradient(125deg,#102f55,#174ea6);color:#fff;border-radius:20px 20px 0 0}
    #dc-itr-popup .dc-itr-brand{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#ffd15a}
    #dc-itr-popup .dc-itr-head h2{font-size:clamp(28px,6vw,40px);line-height:1.08;margin:12px 48px 7px 0;font-weight:900}
    #dc-itr-popup .dc-itr-head p{margin:0;color:#e5efff;font-size:14px}
    #dc-itr-popup .dc-itr-close{position:absolute;right:17px;top:17px;width:38px;height:38px;border:0;border-radius:50%;background:rgba(255,255,255,.18);color:#fff;font-size:25px;cursor:pointer}
    #dc-itr-popup .dc-itr-body{padding:22px 26px 24px}
    #dc-itr-popup .dc-itr-deadlines{display:grid;grid-template-columns:1fr 1fr;gap:12px}
    #dc-itr-popup .dc-itr-date{border:1px solid #d7e2ef;border-radius:13px;padding:14px;background:#f7faff}
    #dc-itr-popup .dc-itr-date span{display:block;font-size:11px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#52677e}
    #dc-itr-popup .dc-itr-date strong{display:block;margin:5px 0 2px;font-size:clamp(19px,4vw,25px);line-height:1.15;color:#174ea6}
    #dc-itr-popup .dc-itr-date small{font-size:12px;color:#52677e}
    #dc-itr-popup .dc-itr-section{margin-top:17px}
    #dc-itr-popup .dc-itr-section h3{font-size:15px;margin:0 0 8px;color:#102f55}
    #dc-itr-popup .dc-itr-fees{display:grid;grid-template-columns:1fr 1fr;gap:8px}
    #dc-itr-popup .dc-itr-fee{padding:11px 12px;border-radius:10px;background:#edf4fc;font-size:13px;color:#293b50}
    #dc-itr-popup .dc-itr-fee b{display:block;font-size:20px;color:#102f55;margin-top:3px}
    #dc-itr-popup .dc-itr-note{margin:15px 0 0;padding:11px 12px;border-left:4px solid #e5a900;background:#fff8e5;border-radius:7px;color:#5b4a1b;font-size:12px;line-height:1.55}
    #dc-itr-popup .dc-itr-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}
    #dc-itr-popup .dc-itr-actions a,#dc-itr-popup .dc-itr-actions button{display:inline-flex;align-items:center;justify-content:center;flex:1;min-width:170px;border:0;border-radius:9px;padding:12px 15px;font:700 14px Arial,sans-serif;text-decoration:none;cursor:pointer}
    #dc-itr-popup .dc-itr-official{background:#174ea6;color:#fff}
    #dc-itr-popup .dc-itr-whatsapp{background:#12834a;color:#fff}
    #dc-itr-popup .dc-itr-later{background:#edf2f7;color:#243b53}
    #dc-itr-popup .dc-itr-foot{text-align:center;color:#64748b;font-size:11px;margin:13px 0 0}
    @media(max-width:520px){#dc-itr-popup{padding:8px}#dc-itr-popup .dc-itr-head{padding:21px 18px 18px}#dc-itr-popup .dc-itr-body{padding:17px 18px 20px}#dc-itr-popup .dc-itr-deadlines{grid-template-columns:1fr}#dc-itr-popup .dc-itr-actions a,#dc-itr-popup .dc-itr-actions button{width:100%;flex-basis:100%}}
    @media(prefers-reduced-motion:no-preference){#dc-itr-popup.open .dc-itr-dialog{animation:dcItrIn .24s ease-out}@keyframes dcItrIn{from{opacity:0;transform:translateY(12px) scale(.985)}to{opacity:1;transform:none}}}
  `;
  document.head.appendChild(style);

  const overlay = document.createElement('div');
  overlay.id = 'dc-itr-popup';
  overlay.setAttribute('role','dialog');
  overlay.setAttribute('aria-modal','true');
  overlay.setAttribute('aria-labelledby','dc-itr-title');
  overlay.innerHTML = `
    <div class="dc-itr-dialog">
      <button class="dc-itr-close" type="button" aria-label="Close ITR deadline popup">×</button>
      <header class="dc-itr-head">
        <div class="dc-itr-brand">DigiCafe · Tax & Compliance Update</div>
        <h2 id="dc-itr-title">ITR Filing Deadlines 2026–27</h2>
        <p>Assessment Year 2026–27 · Financial Year 2025–26</p>
      </header>
      <div class="dc-itr-body">
        <div class="dc-itr-deadlines">
          <div class="dc-itr-date"><span>Belated ITR deadline</span><strong>31 Dec 2026</strong><small>Section 139(4)</small></div>
          <div class="dc-itr-date"><span>Revised ITR deadline</span><strong>31 Mar 2027</strong><small>Section 139(5), or earlier if assessment is completed</small></div>
        </div>
        <section class="dc-itr-section">
          <h3>Late filing fee · Section 234F</h3>
          <div class="dc-itr-fees">
            <div class="dc-itr-fee">Total income up to ₹5 lakh<b>₹1,000</b></div>
            <div class="dc-itr-fee">Total income above ₹5 lakh<b>₹5,000</b></div>
          </div>
        </section>
        <section class="dc-itr-section">
          <h3>Revised return fee · Section 234-I</h3>
          <div class="dc-itr-fees">
            <div class="dc-itr-fee">Revised return filed 1 Jan–31 Mar 2027, total income up to ₹5 lakh<b>₹1,000</b></div>
            <div class="dc-itr-fee">Revised return filed 1 Jan–31 Mar 2027, total income above ₹5 lakh<b>₹5,000</b></div>
          </div>
        </section>
        <p class="dc-itr-note"><b>Important:</b> Deadlines are subject to completion of assessment, where applicable. Interest and other tax dues may also apply. Check the latest Income Tax Department guidance before filing.</p>
        <div class="dc-itr-actions">
          <a class="dc-itr-official" href="https://www.incometax.gov.in/" target="_blank" rel="noopener noreferrer">Income Tax e-Filing Portal</a>
          <a class="dc-itr-whatsapp" href="https://wa.me/918539979271?text=Hi%20DigiCafe%2C%20I%20need%20assistance%20with%20ITR%20filing%20for%20AY%202026-27." target="_blank" rel="noopener noreferrer">WhatsApp DigiCafe</a>
          <button class="dc-itr-later" type="button">Maybe later</button>
        </div>
        <p class="dc-itr-foot">DigiCafe · digicafe.admin@gmail.com · +91 85399 79271</p>
      </div>
    </div>`;
  document.body.appendChild(overlay);

  function close() {
    overlay.classList.remove('open');
    try { sessionStorage.setItem(key,'1'); } catch (_) {}
  }
  overlay.querySelectorAll('.dc-itr-close,.dc-itr-later').forEach(el => el.addEventListener('click',close));
  overlay.addEventListener('click',e => { if(e.target===overlay) close(); });
  document.addEventListener('keydown',e => { if(e.key==='Escape' && overlay.classList.contains('open')) close(); });

  function launch() {
    try { if(sessionStorage.getItem(key)==='1') return; } catch (_) {}
    const greeting = document.querySelector('#dc-morning-popup.open,#vx-shared-greeting,#dc-gstr9-popup.open');
    if (greeting) { window.setTimeout(launch,1800); return; }
    overlay.classList.add('open');
    overlay.querySelector('.dc-itr-close')?.focus();
  }
  window.setTimeout(launch,12000);
})();
