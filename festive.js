/* Decorative only. Date windows use Pacific/Auckland, never a visitor’s local zone.
   Matariki public holidays: https://www.tepapa.govt.nz/digital-museum/explore-digital-museum/matariki-maori-new-year/dates-for-matariki-public-holiday */
(() => {
  const mDays = {2026:[7,10],2027:[6,25],2028:[7,14],2029:[7,6],2030:[6,21],2031:[7,11],2032:[7,2],2033:[6,24],2034:[7,7],2035:[6,29],2036:[7,18],2037:[7,10],2038:[6,25],2039:[7,15],2040:[7,6],2041:[7,19],2042:[7,11],2043:[7,3],2044:[6,24],2045:[7,7],2046:[6,29],2047:[7,19],2048:[7,3],2049:[6,25],2050:[7,15],2051:[6,30],2052:[6,21]};
  const nz = new Intl.DateTimeFormat('en-NZ', {timeZone:'Pacific/Auckland',year:'numeric',month:'numeric',day:'numeric'});
  const day = (y,m,d) => Date.UTC(y,m-1,d)/86400000;
  function easter(y) {
    const a=y%19,b=Math.floor(y/100),c=y%100,d=b>>2,e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3);
    const h=(19*a+b-d-g+15)%30,l=(32+2*e+2*(c>>2)-h-c%4)%7,m=Math.floor((a+11*h+22*l)/451),n=h+l-7*m+114;
    return day(y, Math.floor(n/31),n%31+1);
  }
  function themeAt(date) {
    const {year:y,month:m,day:d}=Object.fromEntries(nz.formatToParts(date).map(p=>[p.type,Number(p.value)]));
    if(m===12&&d>=14&&d<=29) return 'christmas';
    if((m===12&&d>=30)||(m===1&&d<=5)) return 'newyear';
    const today=day(y,m,d), e=easter(y);
    if(today>=e-2&&today<=e+1) return 'easter';
    if(mDays[y]) { const f=day(y,...mDays[y]); if(today>=f-3&&today<=f+2) return 'matariki'; }
    return '';
  }
  const themes={
    christmas:{label:'Merry Christmas',sub:'From our whānau to yours',color:'#193b31',edge:'#d6b16b',ink:'#fff4da',art:'<path d="M16 3l-6 8h3l-6 8h5l-6 7h20l-6-7h5l-6-8h3z"/><path d="M16 26v4"/>'},
    newyear:{label:'Happy New Year',sub:'Here’s to a good year ahead',color:'#302442',edge:'#e6b57a',ink:'#fff1d8',art:'<path d="M16 2v8m0 12v8M2 16h8m12 0h8M6 6l5 5m10 10 5 5M26 6l-5 5M11 21l-5 5"/><circle cx="16" cy="16" r="2"/>'},
    easter:{label:'Happy Easter',sub:'Wishing you a lovely long weekend',color:'#513249',edge:'#d7a5bd',ink:'#fff1f4',art:'<path d="M25 20c0 6-4 9-9 9s-9-3-9-9S12 4 16 4s9 10 9 16zM8 18l4 3 4-3 4 3 4-3"/>'},
    matariki:{label:'Mānawatia a Matariki',sub:'A time to remember, celebrate and look ahead',color:'#182b49',edge:'#d9bc7b',ink:'#fff4df',art:'<path d="M15 7v10m-5-5h10m3 6v8m-4-4h8M6 18v6m-3-3h6"/><circle cx="25" cy="7" r="1"/><circle cx="7" cy="7" r="1"/>'}
  };
  const sheet=`
  #festive-accent{--festive-font:inherit;box-sizing:border-box;margin:0;background:var(--festive-bg);color:var(--festive-text);border-block:1px solid var(--festive-edge);text-align:center;padding:.6rem max(1rem,env(safe-area-inset-left),env(safe-area-inset-right));font-family:var(--festive-font);font-size:1rem;line-height:1.3;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.25rem .7rem}
  #festive-accent strong{font-size:1em;font-weight:800;color:inherit}
  #festive-accent small{font-size:.875em;color:inherit;opacity:.93}
  #festive-accent svg{width:1.35em;height:1.35em;color:var(--festive-edge);flex:0 0 auto}
  #festive-accent.festive-dance{--festive-font:"Inter",system-ui,sans-serif;border-block-end-width:2px;letter-spacing:.025em}
  #festive-accent.festive-dance[data-season="christmas"]{background:#572736}
  `;
  function apply() {
    const id=themeAt(new Date()), main=document.querySelector('main'), existing=document.getElementById('festive-accent');
    if(!id||!main){existing?.remove();return;}
    if(existing?.dataset.season===id)return;
    existing?.remove();
    if(!document.getElementById('festive-accent-style')){
      const style=document.createElement('style');style.id='festive-accent-style';style.textContent=sheet;document.head.append(style);
    }
    const t=themes[id], el=document.createElement('div');
    el.id='festive-accent';el.dataset.season=id;
    el.className=document.currentScript?.dataset.site==='dance'||location.hostname.replace(/^www\./,'')==='scuffingmaddancers.nz'?'festive-dance':'festive-barber';
    el.style.setProperty('--festive-bg',t.color);
    el.style.setProperty('--festive-edge',t.edge);
    el.style.setProperty('--festive-text',t.ink);
    el.innerHTML='<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+t.art+'</svg><strong>'+t.label+'</strong><small>'+t.sub+'</small>';
    main.before(el);
  }
  if(typeof module==='object'&&module.exports){module.exports={themeAt};return;}
  apply();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)apply();});
  window.addEventListener('pageshow',apply);
  window.setInterval(()=>{if(!document.hidden)apply();},60000);
})();
