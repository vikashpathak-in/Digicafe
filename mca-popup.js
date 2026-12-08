/* DigiCafe MCA annual filing popup */
(function () {
  'use strict';
  if (!/\/Digicafe\/?$/i.test(location.pathname)) return;
  if (window.__digicafeMcaPopupLoaded) return;
  window.__digicafeMcaPopupLoaded = true;

  const key = 'digicafe_mca_popup_dismissed_session_v1';
  const style = document.createElement('style');
  style.id = 'dc-mca-popup-style';
  style.textContent = `
    /* The MCA campaign replaces the older GSTR-9 automatic popup on the homepage. */
    #dc-gstr9-popup { display:none !important; }
    #dc-mca-popup{position:fixed;inset:0;z-index:2147482500;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(4,15,30,.78);backdrop-filter:blur(6px)}
    #dc-mca-popup.open{display:flex}
    #dc-mca-popup .dc-mca-dialog{position:relative;width:min(980px,100%);max-height:94vh;overflow:auto;background:#fff;border-radius:20px;box-shadow:0 28px 90px rgba(0,0,0,.4);padding:14px}
    #dc-mca-popup .dc-mca-close{position:absolute;right:20px;top:20px;z-index:2;width:42px;height:42px;border:0;border-radius:50%;background:#0b3158;color:#fff;font-size:28px;line-height:1;cursor:pointer;box-shadow:0 2px 10px #0003}
    #dc-mca-popup .dc-mca-art{display:block;width:100%;height:auto;border-radius:12px}
    #dc-mca-popup .dc-mca-actions{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;padding:12px 8px 4px}
    #dc-mca-popup .dc-mca-actions a,#dc-mca-popup .dc-mca-actions button{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:9px;padding:12px 18px;font:700 14px Arial,sans-serif;text-decoration:none;cursor:pointer}
    #dc-mca-popup .dc-mca-whatsapp{background:#12834a;color:#fff}
    #dc-mca-popup .dc-mca-later{background:#edf2f7;color:#243b53}
    #dc-mca-popup .dc-mca-note{text-align:center;color:#64748b;font:12px/1.5 Arial,sans-serif;margin:5px 8px 4px}
    @media(max-width:600px){#dc-mca-popup{padding:8px}#dc-mca-popup .dc-mca-dialog{padding:7px;border-radius:13px;max-height:92vh}#dc-mca-popup .dc-mca-close{right:12px;top:12px;width:34px;height:34px;font-size:23px}#dc-mca-popup .dc-mca-actions a,#dc-mca-popup .dc-mca-actions button{width:100%;padding:11px}}
    @media(prefers-reduced-motion:no-preference){#dc-mca-popup.open .dc-mca-dialog{animation:dcMcaIn .24s ease-out}@keyframes dcMcaIn{from{opacity:0;transform:translateY(12px) scale(.985)}to{opacity:1;transform:none}}}
  `;
  document.head.appendChild(style);

  const overlay = document.createElement('div');
  overlay.id = 'dc-mca-popup';
  overlay.setAttribute('role','dialog');
  overlay.setAttribute('aria-modal','true');
  overlay.setAttribute('aria-label','DigiCafe MCA annual filing update');
  overlay.innerHTML = `
    <div class="dc-mca-dialog">
      <button class="dc-mca-close" type="button" aria-label="Close MCA filing popup">×</button>
      <img class="dc-mca-art" src="https://vikashpathak-in.github.io/Digicafe/assets/mca-annual-filing-banner.svg" alt="MCA annual filing FY 2025-26: AOC-4 by 31 December 2026 and MGT-7 or MGT-7A by 31 January 2027 without additional fees. AGM timelines are not extended." loading="eager">
      <div class="dc-mca-actions">
        <a class="dc-mca-whatsapp" href="https://wa.me/918539979271?text=Hi%20DigiCafe%2C%20I%20need%20assistance%20with%20MCA%20annual%20filing%20for%20FY%202025-26." target="_blank" rel="noopener noreferrer">WhatsApp DigiCafe</a>
        <button class="dc-mca-later" type="button">Maybe later</button>
      </div>
      <p class="dc-mca-note">DigiCafe · digicafe.admin@gmail.com · +91 85399 79271</p>
    </div>`;
  document.body.appendChild(overlay);

  function close() {
    overlay.classList.remove('open');
    try { sessionStorage.setItem(key,'1'); } catch (_) {}
  }
  overlay.querySelectorAll('.dc-mca-close,.dc-mca-later').forEach(el => el.addEventListener('click',close));
  overlay.addEventListener('click',e => { if(e.target===overlay) close(); });
  document.addEventListener('keydown',e => { if(e.key==='Escape' && overlay.classList.contains('open')) close(); });

  function launch() {
    try { if(sessionStorage.getItem(key)==='1') return; } catch (_) {}
    const greeting = document.querySelector('#dc-morning-popup.open,#vx-shared-greeting');
    if (greeting) { window.setTimeout(launch,1800); return; }
    overlay.classList.add('open');
  }
  window.setTimeout(launch,12000);
})();