'use strict';
(()=>{
 // The navigation wraps on narrow screens; keep anchored headings visible.
 const header=document.querySelector('.site-header');
 if(header){
  const measure=()=>document.documentElement.style.setProperty('--header-offset',`${header.offsetHeight+20}px`);
  measure();
  if('ResizeObserver'in window)new ResizeObserver(measure).observe(header);
  else window.addEventListener('resize',measure);
 }
 // Keep the reader at the same main section when changing home-page language.
 const languageLink=document.querySelector('[data-home-language]');
 if(languageLink){
  const preserveSection=()=>{languageLink.hash=location.hash;};
  preserveSection();window.addEventListener('hashchange',preserveSection);
 }
 // Keep the article visible on small screens; both directories remain usable without JS.
 const compact=window.matchMedia?.('(max-width:1000px)');
 if(compact){
  const directories=[...document.querySelectorAll('.guide-directory,.guide-toc')];
  const arrange=()=>directories.forEach(directory=>{directory.open=!compact.matches;});
  arrange();compact.addEventListener?.('change',arrange);
 }
 // Open release entries when reached by a shared version link.
 const revealHistory=()=>{
  const id=location.hash.slice(1);
  const entry=document.getElementById(id);
  if(entry?.matches('.notes-history-version, .notes-overview, #stock-backups.collection')){
   entry.open=true;
   entry.scrollIntoView({block:'start'});
  }
 };
 revealHistory();window.addEventListener('hashchange',revealHistory);
 const key='phicomm.appearance',choices=['system','light','dark'];
 const button=document.querySelector('.directory-theme');
 if(button){
  const isDark=()=>document.documentElement.dataset.theme==='dark'||
   (!document.documentElement.dataset.theme&&matchMedia('(prefers-color-scheme: dark)').matches);
  const refresh=()=>{button.textContent=isDark()?'☀':'☾';button.setAttribute('aria-pressed',String(isDark()));};
  refresh();
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change',refresh);
  button.addEventListener('click',()=>{
   const theme=isDark()?'light':'dark';
   document.documentElement.dataset.theme=theme;
   try{localStorage.setItem(key,theme);}catch{}
   refresh();
  });
 }
 const pick=document.getElementById('themePick');
 if(pick){
  let saved='system';try{saved=localStorage.getItem(key)||'system';}catch{}
  if(!choices.includes(saved))saved='system';
  pick.value=saved;
  pick.addEventListener('change',()=>{
   const v=pick.value;
   if(v==='system')document.documentElement.removeAttribute('data-theme');
   else document.documentElement.dataset.theme=v;
   try{localStorage.setItem(key,v);}catch{}
  });
 }
 // One choice filters the entire guide. Without JS every instruction is readable.
 const osPicker=document.querySelector('.guide-os-picker');
 if(osPicker){
  const systems=['mac','windows','linux'],osKey='phicomm.guide-os';
  const radios=[...osPicker.querySelectorAll('input[name="guide-os"]')];
  const blocks=[...document.querySelectorAll('[data-guide-os]')];
  const languageLinks=[...document.querySelectorAll('.guide-language a')];
  let saved;try{saved=localStorage.getItem(osKey);}catch{}
  const platform=navigator.userAgentData?.platform||navigator.platform||'';
  const detected=/mac/i.test(platform)?'mac':/linux/i.test(platform)?'linux':'windows';
  const fromUrl=()=>new URL(location.href).searchParams.get('os');
  const show=(os)=>{
   radios.forEach(r=>{r.checked=r.value===os;});
   blocks.forEach(block=>{block.hidden=!block.dataset.guideOs.split(' ').includes(os);});
   languageLinks.forEach(link=>{
    const url=new URL(link.href);url.searchParams.set('os',os);link.href=url.href;
   });
  };
  show(systems.includes(fromUrl())?fromUrl():systems.includes(saved)?saved:detected);
  osPicker.hidden=false;
  osPicker.addEventListener('change',event=>{
   const os=event.target.value;if(!systems.includes(os))return;
   show(os);
   try{localStorage.setItem(osKey,os);}catch{}
   const url=new URL(location.href);url.searchParams.set('os',os);
   history.replaceState(null,'',url);
  });
  window.addEventListener('popstate',()=>{
   const os=fromUrl();if(systems.includes(os))show(os);
  });
 }
 // Highlight the section currently in view. Progressive: without this the nav
 // still works as plain anchors.
 const links=[...document.querySelectorAll('.site-nav a[href^="#"]')];
 if(!links.length||!('IntersectionObserver'in window))return;
 const byId=new Map(links.map(a=>[a.getAttribute('href').slice(1),a]));
 const seen=new Set();
 const io=new IntersectionObserver(entries=>{
  for(const e of entries){if(e.isIntersecting)seen.add(e.target.id);else seen.delete(e.target.id);}
  for(const [id,a] of byId)a.toggleAttribute('aria-current',seen.has(id));
 },{rootMargin:'-88px 0px -65% 0px'});
 for(const id of byId.keys()){const el=document.getElementById(id);if(el)io.observe(el);}
})();

// Only the published documentation site reports anonymous traffic. Platform and
// device consoles have their own origins/scopes and never share this identity.
(() => {
  if (location.origin !== 'https://phicomm-io.github.io' || window.top !== window.self ||
      navigator.doNotTrack === '1' || navigator.globalPrivacyControl || /bot|crawler|spider|lighthouse/i.test(navigator.userAgent)) return;
  const page = location.pathname.replace(/\/index\.html$/, '/');
  const key = 'openiot.pages.visit';
  const randomID = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join('');
  let identity;
  function identify() {
    const now = Date.now();
    try { identity = JSON.parse(localStorage.getItem(key)) || identity; } catch { /* Private browsing */ }
    if (!/^[a-f0-9]{32}$/.test(identity?.visitor)) identity = {visitor: randomID()};
    if (!/^[a-f0-9]{32}$/.test(identity.session) || !Number.isFinite(identity.at) || now - identity.at >= 1800000) {
      identity.session = randomID();
      identity.referrer = '';
      if (document.referrer) {
        const source = new URL(document.referrer);
        const host = source.hostname;
        if (source.origin !== location.origin && /^https?:$/.test(source.protocol) &&
            /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(host) && !/^[0-9.]+$/.test(host)) {
          identity.referrer = host;
        }
      }
    }
    identity.at = now;
    try { localStorage.setItem(key, JSON.stringify(identity)); } catch { /* Keep the in-page identity. */ }
    return identity;
  }
  function report(event, fields = {}) {
    try {
      const {visitor, session, referrer} = identify();
      const screen = innerWidth < 768 ? 'mobile' : innerWidth < 1200 ? 'tablet' : 'desktop';
      fetch('https://mqtt.fjrcn.cn/api/analytics/pages', {
        method: 'POST', credentials: 'omit', keepalive: true, referrerPolicy: 'origin',
        body: JSON.stringify({visitor, session, referrer, page, screen, event, ...fields}),
      }).catch(() => {});
    } catch { /* A blocked collector must never interrupt navigation or downloads. */ }
  }
  function trackLink(event) {
    if (event.defaultPrevented || (event.type === 'auxclick' && event.button !== 1)) return;
    const link = event.target.closest('a[href]');
    if (!link) return;
    if (link.dataset.package) {
      report('download', {
        version: link.closest('[data-tag]').dataset.tag,
        variant: link.closest('[data-variant]').dataset.variant,
        kind: link.dataset.package,
      });
      return;
    }
    if (link.origin === location.origin) {
      const section = link.pathname.replace(/^\/en\//, '/').split('/')[1];
      if (['iotcloud', 'local', 'demos', 'community'].includes(section)) report(section);
    } else if (link.hostname === 'qm.qq.com') report('qq');
    else if (link.hostname === 'github.com' && link.pathname.startsWith('/phicomm-io/') && !link.pathname.includes('/releases/download/')) report('github');
  }
  if (document.prerendering) document.addEventListener('prerenderingchange', () => report('pageview'), {once: true});
  else report('pageview');
  window.addEventListener('pageshow', event => { if (event.persisted) report('pageview'); });
  document.addEventListener('click', trackLink);
  document.addEventListener('auxclick', trackLink);
})();
