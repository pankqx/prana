{
const T=window.THEME,KEY='prana-v2-'+T.id,D=864e5;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad=n=>String(n).padStart(2,'0');
const ymd=t=>{const d=new Date(t);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const fdate=t=>new Date(t).toLocaleDateString('en-IN',{day:'numeric',month:'short'});
const ftime=t=>new Date(t).toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit'});
const ago=t=>{const m=Math.round((Date.now()-t)/6e4);return m<1?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':Math.round(m/1440)+' d ago'};
const ini=n=>String(n).split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();

const I={bag:'<path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',chart:'<path d="M4 20V11M10 20V5M16 20v-6M21 20H3"/>',box:'<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="m3 7.5 9 4.5 9-4.5M12 12v9"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',plus:'<path d="M12 5v14M5 12h14"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',check:'<path d="m5 12 5 5 9-10"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',shelf:'<path d="M3 4v16M21 4v16M3 9h18M3 15h18"/>',truck:'<path d="M2 6h12v10H2zM14 10h4l3 3v3h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',swap:'<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',reset:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',out:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',warn:'<path d="M12 3 2 21h20z"/><path d="M12 10v5M12 18h.01"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'};
const ic=(n,s=20)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;

const ART={
apple:'<path d="M60 38c-8-8-31-6-33 18-2 23 14 44 27 44 4 0 4-2 6-2s2 2 6 2c13 0 29-21 27-44-2-24-25-26-33-18z" fill="#e63946"/><path d="M45 48c-6 5-8 12-7 20" stroke="#fff" stroke-opacity=".5" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M60 38c0-8 2-14 6-18" stroke="#6b3e1e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M64 28c6-10 18-10 22-8-4 8-14 12-22 8z" fill="#52b043"/>',
banana:'<path d="M22 38c4 36 36 56 72 42 5-2 5-7 0-7-31 7-54-8-62-37-2-6-11-5-10 2z" fill="#ffd23f"/><path d="M29 43c8 23 31 37 57 35" stroke="#e0a800" stroke-width="3" fill="none"/><path d="M20 34c26 10 40 26 50 40" stroke="#fff" stroke-opacity=".4" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M22 38l-5-9 9-2z" fill="#6b4f1d"/>',
orange:'<circle cx="60" cy="64" r="35" fill="#ff8c1a"/><circle cx="47" cy="51" r="9" fill="#fff" opacity=".35"/><g fill="#e06f00"><circle cx="72" cy="70" r="1.6"/><circle cx="62" cy="82" r="1.6"/><circle cx="80" cy="56" r="1.6"/><circle cx="50" cy="74" r="1.6"/></g><path d="M60 30c4-9 15-11 21-8-4 8-13 11-21 8z" fill="#3aa346"/>',
grapes:'<path d="M60 22v12" stroke="#6b4f1d" stroke-width="4" stroke-linecap="round"/><path d="M62 26c8-6 18-4 20 0-8 4-14 4-20 0z" fill="#52b043"/><g fill="#7b2d8b"><circle cx="46" cy="44" r="11"/><circle cx="66" cy="42" r="11"/><circle cx="56" cy="58" r="11"/><circle cx="76" cy="58" r="10"/><circle cx="40" cy="62" r="10"/><circle cx="62" cy="74" r="10"/><circle cx="46" cy="80" r="9"/><circle cx="56" cy="92" r="8"/></g><g fill="#fff" opacity=".35"><circle cx="43" cy="40" r="3"/><circle cx="63" cy="38" r="3"/><circle cx="53" cy="54" r="3"/></g>',
strawberry:'<path d="M60 102C33 85 25 60 33 46c6-10 21-12 27-6 6-6 21-4 27 6 8 14 0 39-27 56z" fill="#e8344e"/><g fill="#ffe08a"><ellipse cx="48" cy="56" rx="2" ry="3"/><ellipse cx="62" cy="58" rx="2" ry="3"/><ellipse cx="74" cy="56" rx="2" ry="3"/><ellipse cx="54" cy="72" rx="2" ry="3"/><ellipse cx="68" cy="72" rx="2" ry="3"/><ellipse cx="60" cy="86" rx="2" ry="3"/></g><path d="M42 42l18-14 18 14-11 3-7-9-7 9z" fill="#3aa346"/>',
avocado:'<path d="M60 16c15 0 21 23 29 41 10 23-4 47-29 47S21 80 31 57c8-18 14-41 29-41z" fill="#3d6b22"/><path d="M60 25c10 0 16 21 23 35 8 18-4 37-23 37S29 78 37 60c6-14 13-35 23-35z" fill="#c8e27a"/><circle cx="60" cy="72" r="14" fill="#8a5a2b"/><circle cx="56" cy="68" r="4" fill="#fff" opacity=".3"/>',
mango:'<ellipse cx="60" cy="66" rx="31" ry="38" transform="rotate(-25 60 66)" fill="#ffb627"/><ellipse cx="72" cy="56" rx="15" ry="19" transform="rotate(-25 60 66)" fill="#ff6b35" opacity=".55"/><path d="M72 30c6-10 18-12 24-8-6 8-16 10-24 8z" fill="#3aa346"/><ellipse cx="46" cy="72" rx="5" ry="10" transform="rotate(-25 46 72)" fill="#fff" opacity=".3"/>',
tomato:'<circle cx="60" cy="67" r="35" fill="#e5383b"/><ellipse cx="46" cy="56" rx="8" ry="6" fill="#fff" opacity=".35"/><path d="M60 36l6 8 11-4-4 10 10 4-12 2-11 6-11-6-12-2 10-4-4-10 11 4z" fill="#2d9a3a"/>',
carrot:'<path d="M40 46c8-8 26-6 30 4 2 6-30 52-38 56-4 2-6 0-4-4 4-8 6-48 12-56z" fill="#ff7f11"/><path d="M44 60h8M40 74h8M38 88h6" stroke="#c95f00" stroke-width="3" stroke-linecap="round"/><path d="M58 44c-2-14 4-24 12-28M62 46c6-12 16-16 26-14M60 44c-10-10-12-20-8-28" stroke="#3aa346" stroke-width="6" stroke-linecap="round" fill="none"/>',
broccoli:'<path d="M52 66h16l5 36H47z" fill="#9bd16b"/><g fill="#2f8a3a"><circle cx="42" cy="52" r="16"/><circle cx="78" cy="52" r="16"/><circle cx="60" cy="38" r="18"/><circle cx="60" cy="60" r="16"/></g><g fill="#4fae4a"><circle cx="54" cy="34" r="6"/><circle cx="74" cy="48" r="5"/><circle cx="40" cy="48" r="5"/></g>',
onion:'<path d="M60 20c4 10 31 27 31 52 0 18-14 31-31 31S29 90 29 72c0-25 27-42 31-52z" fill="#9b4dca"/><path d="M60 26c-10 16-18 30-18 46s8 28 18 30M60 26c10 16 18 30 18 46s-8 28-18 30" stroke="#c78ae6" stroke-width="2.5" fill="none"/><path d="M54 103l6 6 6-6" stroke="#c8a" stroke-width="3" fill="none"/>',
potato:'<path d="M24 66c0-21 18-33 39-33s33 14 31 31-17 33-37 33-33-12-33-31z" fill="#c8915a"/><g fill="#9a6a3a"><circle cx="46" cy="58" r="2.5"/><circle cx="70" cy="52" r="2.5"/><circle cx="76" cy="74" r="2.5"/><circle cx="52" cy="80" r="2.5"/></g><ellipse cx="46" cy="48" rx="10" ry="5" fill="#fff" opacity=".25"/>',
milk:'<path d="M36 40l10-17h28l10 17v63H36z" fill="#fff" stroke="#c9d6e6" stroke-width="2"/><path d="M46 23l-10 17h48L74 23z" fill="#e4ecf6"/><path d="M36 64h48v26H36z" fill="#3a86ff"/><path d="M60 70c-5 7-7 10-7 13a7 7 0 0 0 14 0c0-3-2-6-7-13z" fill="#fff"/>',
cheese:'<path d="M18 82l72-44 12 22v28H18z" fill="#ffc93c"/><path d="M18 82h84v8H18z" fill="#e8a800"/><g fill="#e8a800"><circle cx="70" cy="62" r="6"/><circle cx="44" cy="78" r="4"/><circle cx="88" cy="74" r="5"/></g>',
eggs:'<ellipse cx="42" cy="72" rx="17" ry="22" fill="#f4e3c8"/><ellipse cx="62" cy="64" rx="17" ry="22" fill="#fbf0dd"/><ellipse cx="81" cy="74" rx="15" ry="20" fill="#e8cfa8"/><ellipse cx="56" cy="54" rx="5" ry="8" fill="#fff" opacity=".6"/>',
yogurt:'<path d="M34 44h52l-6 58H40z" fill="#fff" stroke="#e1e6ef" stroke-width="2"/><path d="M30 36h60v10H30z" fill="#ff6fa3"/><path d="M37 64h46l-2 18H39z" fill="#ffd6e5"/><g fill="#e8344e"><circle cx="52" cy="73" r="4"/><circle cx="64" cy="71" r="4"/></g>',
bread:'<path d="M20 60c0-19 19-27 40-27s40 8 40 27c0 6-4 9-6 9v27H26V69c-2 0-6-3-6-9z" fill="#d9954a"/><path d="M26 69h68v27H26z" fill="#c27a33"/><path d="M40 46l8 10M56 42l8 10M72 44l8 10" stroke="#f2c38a" stroke-width="4" stroke-linecap="round"/>',
croissant:'<path d="M16 76c8-28 31-40 44-40s36 12 44 40c-8 4-17 2-23-4-6 8-15 10-21 10s-15-2-21-10c-6 6-15 8-23 4z" fill="#e0a046"/><path d="M44 44l6 30M60 38v36M76 44l-6 30" stroke="#b9772a" stroke-width="3" stroke-linecap="round"/>',
rice:'<path d="M34 34c8 6 44 6 52 0l6 10c6 21 6 43-2 58H30c-8-15-8-37-2-58z" fill="#f2e8d5"/><path d="M34 34l-4-9h60l-4 9" fill="#d8c8a8"/><rect x="34" y="58" width="52" height="24" rx="4" fill="#2a9d8f"/><path d="M50 70h20" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
oil:'<rect x="52" y="14" width="16" height="12" rx="3" fill="#2d6a4f"/><path d="M50 26h20l6 16v58a6 6 0 0 1-6 6H50a6 6 0 0 1-6-6V42z" fill="#f5c542"/><rect x="44" y="58" width="32" height="26" fill="#fff" opacity=".85"/><path d="M60 64c-4 6-6 9-6 11a6 6 0 0 0 12 0c0-2-2-5-6-11z" fill="#e8a800"/>',
honey:'<rect x="34" y="28" width="52" height="12" rx="4" fill="#8a5a2b"/><path d="M32 40h56v54a10 10 0 0 1-10 10H42a10 10 0 0 1-10-10z" fill="#ffb01f"/><path d="M32 52h56" stroke="#e08a00" stroke-width="3"/><path d="M42 40v18a5 5 0 0 0 10 0V40" fill="#ffcf5a"/><rect x="44" y="66" width="32" height="22" rx="4" fill="#fff" opacity=".85"/>',
coffee:'<path d="M34 30h52l-4 74H38z" fill="#4a2c1f"/><path d="M34 30l6-11h40l6 11z" fill="#6b4130"/><circle cx="60" cy="66" r="15" fill="#e9c46a"/><ellipse cx="60" cy="66" rx="5" ry="8" fill="#4a2c1f"/><path d="M60 59v14" stroke="#e9c46a" stroke-width="2"/>',
juice:'<rect x="50" y="14" width="20" height="12" rx="3" fill="#2d9a3a"/><path d="M48 26h24l8 18v56a6 6 0 0 1-6 6H46a6 6 0 0 1-6-6V44z" fill="#ffefd6"/><path d="M40 56h40v44a6 6 0 0 1-6 6H46a6 6 0 0 1-6-6z" fill="#ff9f1c"/><circle cx="60" cy="78" r="10" fill="#ffd166"/><path d="M60 68v20M50 78h20" stroke="#ff9f1c" stroke-width="2"/>',
cookies:'<circle cx="46" cy="64" r="24" fill="#d39b57"/><circle cx="76" cy="72" r="22" fill="#c98b45"/><g fill="#4a2c1f"><circle cx="40" cy="58" r="3.5"/><circle cx="52" cy="70" r="3.5"/><circle cx="48" cy="54" r="2.5"/><circle cx="74" cy="66" r="3.5"/><circle cx="84" cy="78" r="3.5"/><circle cx="70" cy="80" r="2.5"/></g>',
chips:'<path d="M32 20h56l-5 10 5 10-2 52 2 10H32l2-10-2-52 5-10-5-10z" fill="#ff3d68"/><path d="M32 30h56M32 92h56" stroke="#c9184a" stroke-width="3" stroke-dasharray="4 4"/><path d="M48 56c8-10 24-8 26 2 2 12-24 20-28 12-2-4-1-9 2-14z" fill="#ffd166"/>',
chocolate:'<g transform="rotate(-12 60 62)"><rect x="28" y="22" width="64" height="80" rx="6" fill="#5b2c1a"/><path d="M28 48h64M28 74h64M60 22v80" stroke="#3d1c10" stroke-width="3"/><path d="M28 70h64v32H28z" fill="#e63946"/><rect x="40" y="80" width="40" height="12" rx="3" fill="#fff" opacity=".85"/></g>',
box:'<path d="M22 44l38-16 38 16v42L60 102 22 86z" fill="#e3b26b"/><path d="M22 44l38 16 38-16M60 60v42" stroke="#a8743a" stroke-width="3" fill="none"/><path d="M42 36l38 16v12" stroke="#fff" stroke-opacity=".6" stroke-width="5" fill="none"/>'
};
Object.assign(I,{pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',leaf:'<path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15"/><path d="M5 19l8-8"/>',shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',left:'<path d="M15 6l-6 6 6 6"/>',right:'<path d="M9 6l6 6-6 6"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',home:'<path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"/>',card:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/>',cash:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>',phone:'<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',grid:'<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',ret:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',farm:'<path d="M3 21h18M5 21V11l7-5 7 5v10"/><path d="M10 21v-5h4v5"/>',down:'<path d="M6 9l6 6 6-6"/>'});
Object.assign(ART,{
pomegranate:'<circle cx="60" cy="68" r="36" fill="#c81d3a"/><path d="M49 34l3-12 8 7 8-7 3 12z" fill="#9e1230"/><ellipse cx="46" cy="56" rx="9" ry="13" fill="#fff" opacity=".22"/><path d="M60 104a36 36 0 0 0 30-56" fill="none" stroke="#7d0c23" stroke-width="5" opacity=".25"/>',
coconut:'<path d="M60 18c22 0 38 20 38 46s-16 42-38 42-38-16-38-42 16-46 38-46z" fill="#6aa84f"/><path d="M60 18c-9 10-13 26-13 46s4 34 13 42" stroke="#4e8a37" stroke-width="3" fill="none"/><ellipse cx="60" cy="24" rx="12" ry="6" fill="#d8e6b3"/><ellipse cx="42" cy="54" rx="7" ry="17" fill="#fff" opacity=".2"/>',
spinach:'<path d="M60 100C38 82 26 52 42 26c12 8 20 32 18 74z" fill="#2f7d32"/><path d="M60 100C82 82 94 52 78 26c-12 8-20 32-18 74z" fill="#3d9142"/><path d="M60 102c-6-30-2-60 0-84 8 24 10 54 0 84z" fill="#4caf50"/><path d="M42 26c6 20 12 46 18 74M78 26c-6 20-12 46-18 74" stroke="#1f5e23" stroke-width="1.5" fill="none" opacity=".5"/><rect x="51" y="88" width="18" height="7" rx="2" fill="#c9a26b"/>',
okra:'<g transform="rotate(-24 60 60)"><path d="M53 22c6-4 11 0 11 4l3 70c0 6-10 8-12 2z" fill="#5fa83a"/><path d="M58 26l3 70" stroke="#3f7d22" stroke-width="2"/><rect x="53" y="15" width="11" height="9" rx="3" fill="#7a9b3a"/></g><g transform="rotate(14 60 60)"><path d="M57 24c6-4 11 0 11 4l3 70c0 6-10 8-12 2z" fill="#73c049"/><path d="M62 28l3 70" stroke="#3f7d22" stroke-width="2"/><rect x="57" y="17" width="11" height="9" rx="3" fill="#7a9b3a"/></g>',
lemon:'<ellipse cx="60" cy="66" rx="37" ry="28" fill="#f7d838" transform="rotate(-20 60 66)"/><path d="M92 52l8-6-2 11z" fill="#e3c21f"/><ellipse cx="47" cy="58" rx="11" ry="6" fill="#fff" opacity=".35" transform="rotate(-20 47 58)"/><path d="M62 36c6-10 17-12 23-10-4 8-13 12-23 10z" fill="#4c9a2a"/>'
});
const LB=(x,y,w,h,l)=>{const cx=x+w/2,tl=l.length*5.4>w-6?` textLength="${w-6}" lengthAdjust="spacingAndGlyphs"`:'';return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#fffdf6"/><text x="${cx}" y="${y+10}" text-anchor="middle" class="pkb">PRANA</text><path d="M${cx-5} ${y+14}h10" stroke-width="1.2" style="stroke:var(--pk)"/><text x="${cx}" y="${y+h-7}" text-anchor="middle" class="pkl"${tl}>${l}</text>`};
const SHN='<path d="M%x 0" />';
const PK={
pouch:(c,l)=>`<path d="M32 30h56l3 70q0 6-6 6H35q-6 0-6-6z" fill="${c}"/><rect x="31" y="21" width="58" height="11" rx="2" fill="${c}"/><rect x="31" y="21" width="58" height="11" rx="2" fill="#000" opacity=".16"/><path d="M33 37h54" stroke="#000" opacity=".2" stroke-width="1.5" stroke-dasharray="2 2"/><path d="M37 32v70" stroke="#fff" stroke-width="5" opacity=".2"/>${LB(39,50,42,36,l)}<rect x="30" y="94" width="61" height="5" style="fill:var(--pk)"/>`,
jar:(c,l)=>`<rect x="37" y="19" width="46" height="15" rx="3" style="fill:var(--pk)"/><rect x="37" y="19" width="46" height="4" rx="2" fill="#fff" opacity=".25"/><rect x="31" y="32" width="58" height="74" rx="13" fill="${c}"/><rect x="37" y="38" width="6" height="60" rx="3" fill="#fff" opacity=".35"/>${LB(40,54,40,36,l)}`,
bottle:(c,l)=>`<rect x="50" y="9" width="20" height="11" rx="2" style="fill:var(--pk)"/><path d="M50 20h20v10l12 14v58q0 6-6 6H44q-6 0-6-6V44l12-14z" fill="${c}"/><path d="M44 46v56" stroke="#fff" stroke-width="4" opacity=".3"/>${LB(41,58,38,34,l)}`,
carton:(c,l)=>`<rect x="46" y="14" width="28" height="8" rx="1" fill="${c}"/><path d="M36 38l10-17h28l10 17z" fill="${c}"/><path d="M60 21l-14 17h28z" fill="#fff" opacity=".18"/><rect x="36" y="38" width="48" height="68" rx="2" fill="#fbfbf8"/><rect x="36" y="92" width="48" height="14" fill="${c}"/><rect x="36" y="38" width="5" height="68" fill="#000" opacity=".05"/>${LB(39,46,42,36,l)}`,
tub:(c,l)=>`<path d="M30 42h60l-6 61q-1 5-6 5H42q-5 0-6-5z" fill="#fbfbf8"/><path d="M33 74h54l-2 20H35z" fill="${c}"/><rect x="27" y="32" width="66" height="11" rx="4" style="fill:var(--pk)"/>${LB(40,46,40,26,l)}`,
box:(c,l)=>`<path d="M90 28l8-9v80l-8 9z" fill="${c}"/><path d="M90 28l8-9v80l-8 9z" fill="#000" opacity=".2"/><path d="M30 28l8-9h60l-8 9z" fill="${c}"/><path d="M30 28l8-9h60l-8 9z" fill="#fff" opacity=".25"/><rect x="30" y="28" width="60" height="80" rx="2" fill="${c}"/>${LB(36,48,48,40,l)}<rect x="30" y="98" width="60" height="5" style="fill:var(--pk)"/>`,
bag:(c,l)=>`<path d="M30 30q30-6 60 0l6 70q-36 10-72 0z" fill="${c}"/><path d="M34 22q26-6 52 0l-4 9q-22-4-44 0z" fill="${c}"/><path d="M34 22q26-6 52 0l-4 9q-22-4-44 0z" fill="#000" opacity=".16"/><path d="M38 36l-4 58" stroke="#fff" stroke-width="5" opacity=".22"/>${LB(38,46,44,40,l)}<path d="M25 92q35 9 70 0l1 8q-36 10-72 0z" style="fill:var(--pk)"/>`,
block:(c,l)=>`<path d="M22 56l14-11h62l-14 11z" fill="#fff6e0"/><path d="M84 56l14-11v36l-14 11z" fill="#e7d4ab"/><rect x="22" y="56" width="62" height="36" rx="2" fill="#fff9ea"/><rect x="22" y="63" width="62" height="22" fill="${c}"/><text x="53" y="72" text-anchor="middle" class="pkb" style="fill:#fff">PRANA</text><text x="53" y="81.5" text-anchor="middle" class="pkl" style="fill:#fff">${l}</text>`,
tin:(c,l)=>`<rect x="37" y="28" width="46" height="78" rx="5" fill="${c}"/><rect x="37" y="23" width="46" height="9" style="fill:var(--pk)"/><ellipse cx="60" cy="23" rx="23" ry="6" style="fill:var(--pk)"/><ellipse cx="60" cy="23" rx="23" ry="6" fill="#fff" opacity=".22"/><path d="M42 36v64" stroke="#fff" stroke-width="4" opacity=".22"/>${LB(41,52,38,36,l)}`
};
const CATS=['Fruits','Vegetables','Dairy & eggs','Bakery','Staples','Masalas','Beverages','Snacks'];
const CREP={Fruits:'mng',Vegetables:'tom','Dairy & eggs':'pnr',Bakery:'brd',Staples:'ric',Masalas:'hld',Beverages:'cof',Snacks:'mkh'};
const SUP=['Ratnagiri Growers','Kaveri Agro Farms','Coastal Dairy Co.','Daybreak Bakehouse','Malnad Estates','Spice Route Traders','Hilltop Orchards'];
const P0=[
['mng','Alphonso Mangoes','Prana Farms',0,'mango','1 kg',449,549,'#fff1cc',0,8,'The king of mangoes from Ratnagiri, ripened in hay and never with carbide.','b'],
['ban','Yelakki Bananas','Prana Farms',0,'banana','12 pcs',72,80,'#fff5c9',1,6,'Small, fragrant and naturally sweet. The Bengaluru favourite.','b'],
['apl','Shimla Apples','Prana Farms',0,'apple','1 kg',189,220,'#ffe3e0',6,14,'Crisp hill apples, hand-picked and graded for size.',''],
['pom','Bhagwa Pomegranate','Prana Farms',0,'pomegranate','1 kg',219,260,'#ffdfe3',6,12,'Deep ruby seeds, sweet with a gentle tang.',''],
['grp','Black Seedless Grapes','Prana Farms',0,'grapes','500 g',99,119,'#ece0f5',1,6,'From Nashik vineyards, chilled from field to shelf.',''],
['stw','Mahabaleshwar Strawberries','Prana Farms',0,'strawberry','200 g',149,180,'#ffdde3',6,4,'Plump berries picked at peak sweetness.',''],
['avo','Hass Avocados','Prana Farms',0,'avocado','2 pcs',249,299,'#e5f1d3',4,7,'Creamy and buttery. Ready to eat in two days.',''],
['coc','Tender Coconut','Prana Farms',0,'coconut','1 pc',55,60,'#e3f1d6',1,7,'Sweet water from Maddur coconuts, opened in seconds.',''],
['tom','Farm Tomatoes','Prana Farms',1,'tomato','1 kg',42,48,'#ffe2dc',1,7,'Firm and tangy, for curries, rasam and salads.','b'],
['onn','Nashik Red Onions','Prana Farms',1,'onion','1 kg',45,52,'#f1e1f4',1,25,'Pungent, long-keeping onions. The base of every good curry.','b'],
['pot','Baby Potatoes','Prana Farms',1,'potato','1 kg',52,60,'#f3e6d6',1,20,'Thin-skinned and creamy, lovely roasted whole.',''],
['car','Ooty Carrots','Prana Farms',1,'carrot','500 g',38,45,'#ffe8d3',6,9,'Sweet hill carrots with a proper crunch.',''],
['spn','Palak Spinach','Prana Farms',1,'spinach','250 g',29,35,'#dff0d8',1,3,'Tender leaves, washed twice, for palak paneer and dal.','o'],
['okr','Tender Bhindi','Prana Farms',1,'okra','500 g',36,42,'#e3f2d8',1,4,'Young, snap-fresh okra picked this morning.',''],
['brc','Green Broccoli','Prana Farms',1,'broccoli','250 g',69,85,'#dff1d6',6,5,'Tight green florets, ready to steam or stir-fry.','o'],
['lem','Juicy Lemons','Prana Farms',1,'lemon','250 g',30,35,'#fbf4c4',1,14,'Thin-skinned lemons, heavy with juice.',''],
['mlk','A2 Cow Milk','Prana Select',2,'carton:#2f7fc1:A2 Milk','1 L',72,78,'#e2edf9',2,3,'From grass-fed desi cows, pasteurised and chilled within hours.','sb'],
['crd','Set Curd','Prana Select',2,'tub:#3d8fd6:Curd','400 g',45,50,'#e4effa',2,7,'Thick, creamy dahi set the slow, traditional way.','s'],
['pnr','Malai Paneer','Prana Select',2,'block:#d99a2b:Paneer','200 g',95,110,'#fbf1dc',2,6,'Soft paneer made every morning from whole milk.','sb'],
['ghe','Desi Cow Ghee','Prana Select',2,'jar:#f0bb3c:Ghee','500 ml',399,460,'#fdf0cf',2,270,'Slow-cooked bilona ghee with a rich, nutty aroma.','s'],
['egg','Free-range Eggs','Prana Farms',2,'eggs','12 pcs',120,132,'#f7ecda',2,14,'From hens raised outdoors on open pasture.',''],
['chs','Aged Cheddar','Coastal Dairy Co.',2,'cheese','200 g',210,245,'#fff1c4',2,45,'Sharp and nutty, aged for nine months.',''],
['brd','Sourdough Loaf','Daybreak Bakehouse',3,'bread','400 g',140,160,'#f6e4cd',3,3,'Slow-fermented for 36 hours and baked every morning.','b'],
['crs','Butter Croissants','Daybreak Bakehouse',3,'croissant','2 pcs',110,125,'#fbe9cf',3,2,'Flaky, golden and made with pure butter.',''],
['ric','Aged Basmati Rice','Prana Select',4,'bag:#c9a46a:Basmati','5 kg',699,799,'#f4ecdc',4,300,'Extra-long grains, aged two years for aroma.','s'],
['smr','Sona Masoori Rice','Prana Select',4,'bag:#7fa77a:Sona Masoori','5 kg',389,430,'#e8f0e2',4,300,'Light, everyday rice from the Raichur belt.','sb'],
['att','Chakki Fresh Atta','Prana Select',4,'bag:#d98c3e:Atta','5 kg',259,290,'#f9e9d6',4,90,'Whole-wheat flour stone-ground in small batches.','s'],
['dal','Toor Dal','Prana Select',4,'pouch:#e0a426:Toor Dal','1 kg',159,180,'#fbefd2',5,240,'Unpolished pigeon peas that cook soft and creamy.','s'],
['oil','Cold-pressed Groundnut Oil','Prana Select',4,'bottle:#d9b33f:Groundnut','1 L',289,320,'#fbf3d2',4,240,'Wood-pressed the traditional way, with nothing added.','s'],
['jag','Organic Jaggery','Prana Select',4,'pouch:#a0622d:Jaggery','500 g',79,90,'#f3e3d2',5,180,'Chemical-free jaggery from Mandya sugarcane.','so'],
['hny','Wild Forest Honey','Prana Select',4,'jar:#e39a1f:Honey','500 g',349,399,'#ffecca',4,400,'Raw honey gathered from the Western Ghats.','s'],
['hld','Lakadong Turmeric','Prana Select',5,'pouch:#e8a317:Haldi','200 g',119,140,'#fdf0c8',5,300,'High-curcumin turmeric from the Meghalaya hills.','so'],
['chl','Byadgi Chilli Powder','Prana Select',5,'pouch:#c8372d:Byadgi','200 g',89,100,'#fbdcd6',5,300,'Deep red colour with a gentle, warm heat.','s'],
['gms','Garam Masala','Prana Select',5,'tin:#7a3b2e:Garam Masala','100 g',99,115,'#f1e0da',5,300,'Twelve whole spices, roasted and ground in-house.','s'],
['cof','Coorg Filter Coffee','Prana Select',6,'pouch:#5b3a29:Filter Coffee','250 g',299,340,'#efe2d8',4,180,'80:20 coffee and chicory, roasted in Chikmagalur.','sb'],
['tea','Assam CTC Tea','Prana Select',6,'box:#b8442f:Assam Tea','500 g',249,280,'#f7ded8',5,365,'Strong, malty leaves for the perfect cutting chai.','s'],
['jce','Cold-pressed Orange Juice','Prana Select',6,'bottle:#f08a1c:Orange','1 L',159,180,'#ffeccf',2,5,'Only oranges. No sugar, no water, nothing else.','s'],
['mkh','Roasted Makhana','Prana Select',7,'pouch:#6c8f5c:Makhana','100 g',149,175,'#e7efe0',5,120,'Fox nuts slow-roasted with Himalayan pink salt.','s'],
['bch','Kerala Banana Chips','Prana Select',7,'pouch:#e9b92f:Banana Chips','200 g',89,99,'#fcf1cc',5,90,'Thin nendran slices fried in pure coconut oil.','sb'],
['cok','Ragi Choco Cookies','Prana Select',7,'box:#6b4e8a:Ragi Cookies','250 g',99,115,'#ece4f3',3,120,'Finger-millet cookies with dark chocolate chips.','s'],
['dch','Dark Chocolate 70%','Malnad Estates',7,'chocolate','100 g',180,210,'#f1dfd8',4,200,'Single-origin cocoa from Idukki, smooth and rich.','']
];
const USERS={admin:{name:'Ananya Rao',title:'Store admin'},employee:{name:'Kiran Shetty',title:'Warehouse & fulfilment'},shopper:{name:'Diya Menon',title:'Shopper'}};
const ROLE={admin:{label:'Admin',desc:'Live dashboard, inventory, pricing and the team.',icon:'chart'},employee:{label:'Employee',desc:'Receive deliveries, stock the shelves, pick and pack orders.',icon:'box'},shopper:{label:'Shopper',desc:'Browse the store, fill a cart and track the order home.',icon:'bag'}};
const NAV={admin:[['dash','Dashboard'],['inv','Inventory'],['orders','Orders'],['team','Team']],employee:[['recv','Receive stock'],['shelve','Shelve'],['orders','Fulfil orders']],shopper:[['home','Home'],['myorders','Orders']]};
const STEPS=['placed','picking','packed','dispatched','delivered'];
const LBL={placed:'Order placed',picking:'Picking',packed:'Packed',dispatched:'Out for delivery',delivered:'Delivered'};
const NEXT={placed:'picking',picking:'packed',packed:'dispatched',dispatched:'delivered'};
const NL={placed:'Start picking',picking:'Mark packed',packed:'Dispatch',dispatched:'Mark delivered'};
const STAFF=[['Ananya Rao','Store admin','9 am – 6 pm',1],['Kiran Shetty','Receiving & fulfilment','7 am – 4 pm',1],['Farhan Ali','Shelf associate','10 am – 7 pm',1],['Lavanya Bhat','Order picker','2 pm – 11 pm',0],['Joel Pinto','Delivery rider','4 pm – 11 pm',0]];
const ADDR=[['Home','Flat 4B, Palm Grove Apartments, 12th Main, Indiranagar, Bengaluru 560038'],['Work','3rd floor, Galaxy Towers, Residency Road, Bengaluru 560025']];
const SLOTS=['Express, in 30 min','Today, 6 – 7 pm','Today, 8 – 9 pm','Tomorrow, 7 – 9 am'];
const PAYS=[['UPI','Pay with any UPI app','phone'],['Card','Credit or debit card','card'],['Cash on delivery','Pay when it arrives','cash']];

function seed(){
 const now=Date.now();
 const products=P0.map((r,i)=>{const[id,name,brand,c,art,weight,price,mrp,tint,s,life,desc,tags]=r;
  const wh=24+(i*37)%70, shelf=i%9===4?2:i%11===7?0:6+(i*13)%30, f=.25+((i*29)%70)/100;
  const pk=art.includes(':')?art.split(':'):null;
  return{id,name,brand,cat:CATS[c],art:pk?'box':art,pk,weight,price,mrp,tint,desc,tags,rating:(4+((i*7)%9)/10).toFixed(1),reviews:140+((i*977)%4100),wh,shelf,
   batches:[{no:'B-'+(2401+i*3),qty:wh+shelf,exp:now+Math.max(1,life*f)*D,sup:SUP[s],at:now-((i%5)+1)*D-i*36e5}]}});
 const S={products,orders:[],sales:[48400,52150,49800,56400,61200,58900,54100,57600,63900,60200,59400,66800,64100,41650],ordersToday:137,next:2048,log:[],cart:{},q:'',cat:'All',sort:'pop',iq:'',nb:3480,f:{max:1000,r:0,sel:0,off:0,stock:0},coupon:0,co:{addr:0,slot:0,pay:0}};
 const mk=(id,cust,items,status,mins,mine,slot)=>{const its=items.map(([pid,q])=>{const p=products.find(x=>x.id===pid);return{id:pid,q,price:p.price}});const sub=its.reduce((a,b)=>a+b.price*b.q,0);const t=now-mins*6e4;const tl={};STEPS.slice(0,STEPS.indexOf(status)+1).forEach((s,j)=>tl[s]=t+j*9*6e4);return{id,customer:cust,items:its,total:sub+(sub>=499?0:29),status,created:t,tl,picked:status==='picking'?[its[0].id]:[],mine,slot,addr:'Indiranagar, Bengaluru'}};
 S.orders=[mk(2047,'Rohan D\'Costa',[['mlk',2],['brd',1],['egg',1]],'placed',4,0,'Express, in 30 min'),mk(2046,'Sana Khan',[['mng',1],['crd',2],['cof',1]],'placed',11,0,'Today, 6 – 7 pm'),mk(2045,'Arjun Pai',[['tom',2],['onn',1],['pot',1],['spn',1]],'picking',22,0,'Express, in 30 min'),mk(2044,'Diya Menon',[['avo',1],['jce',1],['crs',2]],'packed',38,1,'Express, in 30 min'),mk(2043,'Neha Kamath',[['ric',1],['oil',1],['dal',2]],'dispatched',64,0,'Today, 6 – 7 pm'),mk(2042,'Diya Menon',[['apl',1],['ban',1],['pnr',1],['dch',2]],'delivered',1500,1,'Today, 8 – 9 pm'),mk(2041,'Varun Hegde',[['bch',3],['cok',1]],'delivered',190,0,'Express, in 30 min')];
 const L=(m,who,role,text)=>S.log.push({t:now-m*6e4,who,role,text});
 L(3,'Rohan D\'Costa','shopper','placed order #2047');L(9,'Farhan Ali','employee','shelved 12 × A2 Cow Milk');L(11,'Sana Khan','shopper','placed order #2046');L(18,'Kiran Shetty','employee','started picking order #2045');L(31,'Kiran Shetty','employee','packed order #2044');L(46,'Kiran Shetty','employee','received 60 × Aged Basmati Rice from Malnad Estates');L(62,'Joel Pinto','employee','dispatched order #2043');L(95,'Ananya Rao','admin','updated the price of Alphonso Mangoes');
 return S;
}
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!S.products||!S.f)S=seed();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const byId=id=>S.products.find(p=>p.id===id);
const nextExp=p=>{const b=p.batches.filter(b=>b.qty>0).sort((a,b)=>a.exp-b.exp)[0];return b&&b.exp};
const sup=p=>p.batches.at(-1)?.sup||'—';
const pic=p=>p.img?`<img src="${esc(p.img)}" alt="">`:`<svg viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="110" rx="32" ry="5" fill="#000" opacity=".12"/>${p.pk?(PK[p.pk[0]]||PK.box)(p.pk[1],esc(p.pk[2])):ART[p.art]||ART.box}</svg>`;
const who=()=>USERS[role]||USERS.shopper;
const log=text=>{S.log.unshift({t:Date.now(),who:who().name,role,text});S.log=S.log.slice(0,40)};
const W=new Map(),C=new Map();
let role=null,view=null,pq=1,photo=null,flash=null,shOrder=[],pid=null,hi=0,gal=0,lastOrder=null;
const off=p=>p.mrp>p.price?Math.round((1-p.price/p.mrp)*100):0;
const sel=p=>(p.tags||'').includes('s');
const stars=p=>`<span class="stars" aria-label="Rated ${p.rating} out of 5">${ic('star',13)}<b>${p.rating}</b><small>(${(p.reviews||24).toLocaleString('en-IN')})</small></span>`;

/* ---------- shell ---------- */
document.body.insertAdjacentHTML('beforeend',`<div id="decor" aria-hidden="true">${T.decor||''}</div><div id="loader">${T.loader}</div><div id="login" hidden></div><div id="app" hidden><header id="top"></header><main id="main"></main></div><div id="drawer"></div><div id="modal"></div><div id="toasts" aria-live="polite"></div><canvas id="fx" aria-hidden="true"></canvas><div id="swipe" aria-hidden="true"><div>${T.logo(96)}</div></div>`);
const SL=[
 {kick:'Season\'s first',title:'Alphonso, straight from Ratnagiri.',sub:'Ripened in hay, never with carbide. ₹449 a kilo this week only.',cta:'Shop mangoes',act:'pdp',a:'data-id="mng"',ids:['mng','mng','mng']},
 {kick:'Prana Select',title:'Our own label. An honest pantry.',sub:'Bilona ghee, aged basmati and single-origin masalas, packed by us and priced fairly.',cta:'Explore the pantry',act:'shopcat',a:'data-c="Staples"',ids:['ghe','ric','hld']},
 {kick:'30-minute delivery',title:'Farm fresh at your door in thirty minutes.',sub:'From our Indiranagar store to homes across Bengaluru, every day from 6 am.',cta:'Start shopping',act:'shopcat',a:'data-c="All"',ids:['tom','mlk','brd']}
];
function showLogin(){
 const l=$('#login');l.hidden=false;l.className='enter';
 l.innerHTML=`<div class="lg2"><section class="lg-side rise"><div class="lg-logo">${T.logo(64)}</div><h1 class="wm">${T.word||'Prana'}</h1><p class="lg-tag">${T.tagline}</p><ul class="lg-facts"><li><b>30 min</b><span>doorstep delivery</span></li><li><b>24 h</b><span>farm to shelf</span></li><li><b>41</b><span>curated products</span></li></ul><small class="lg-foot">Bengaluru · Demo build</small></section><section class="lg-roles"><span class="kick rise" style="--i:1">Enter the demo</span><h2 class="rise" style="--i:1">Who's signing in?</h2><p class="muted rise" style="--i:2">Each role sees its own part of the store. You can log out and switch at any time.</p><div class="roles2">${['shopper','employee','admin'].map((r,i)=>`<button class="role2 rise tilt" style="--i:${i+3}" data-act="login" data-role="${r}"><span class="ricon">${ic(ROLE[r].icon,24)}</span><span class="rt2"><b>${ROLE[r].label}</b><span>${ROLE[r].desc}</span><small>Signed in as ${USERS[r].name}</small></span><i class="go">${ic('arrow',20)}</i></button>`).join('')}</div><p class="lg-note rise" style="--i:7">Sample products and orders. Everything you do is saved in this browser.</p></section></div>`;
}
const cartN=()=>Object.values(S.cart).reduce((a,b)=>a+b,0);
function top(){
 const u=who(),waiting=S.orders.filter(o=>o.status==='placed').length,n=cartN();
 const menu=`<div class="menu"><small>Switch role</small>${['shopper','employee','admin'].map(r=>`<button data-act="role" data-role="${r}" class="${r===role?'on':''}">${ic(ROLE[r].icon,18)} ${ROLE[r].label}<span>${USERS[r].name}</span></button>`).join('')}<hr><button data-act="reset">${ic('reset',18)} Reset demo data</button><button data-act="logout">${ic('out',18)} Log out</button></div>`;
 const whoB=`<div class="whow"><button class="who" data-act="menu" aria-label="Account and roles"><span class="av">${ini(u.name)}</span><span class="wn"><small>Hello, ${u.name.split(' ')[0]}</small><b>${role==='shopper'?'Account':u.title} ${ic('down',14)}</b></span></button>${menu}</div>`;
 const out=`<button class="logout" data-act="logout" aria-label="Log out">${ic('out',18)}<span>Log out</span></button>`;
 const brand=`<a class="brand" data-act="home" href="#">${T.logo(34)}<span>${T.word||'Prana'}</span></a>`;
 if(role!=='shopper')return `<div class="hd1 staff">${brand}<span class="rolechip">${ROLE[role].label}</span><nav class="tabs">${NAV[role].map(([v,l])=>`<button class="tab ${view===v?'on':''}" data-act="go" data-v="${v}">${l}${v==='orders'&&waiting?`<em>${waiting}</em>`:''}</button>`).join('')}</nav>${whoB}${out}</div>`;
 return `<div class="hd1">${brand}<button class="loc" data-act="loc">${ic('pin',18)}<span><small>Deliver to Diya</small><b>Indiranagar 560038</b></span></button><form class="sbar" id="sform" role="search"><select id="scat" aria-label="Category"><option>All</option>${CATS.map(c=>`<option ${S.cat===c?'selected':''}>${c}</option>`).join('')}</select><input id="q" type="search" placeholder="Search mangoes, atta, paneer…" value="${esc(S.q)}" autocomplete="off" aria-label="Search Prana"><button aria-label="Search">${ic('search',20)}</button></form><button class="hlink" data-act="go" data-v="myorders"><small>Returns</small><b>& Orders</b></button>${whoB}<button class="cartbtn" id="cartbtn" data-act="go" data-v="cart" aria-label="Cart">${ic('bag',24)}<span class="cnt" ${n?'':'hidden'}>${n}</span><b>Cart</b></button>${out}</div><nav class="hd2"><button data-act="shopcat" data-c="All">${ic('grid',16)} All</button>${CATS.map(c=>`<button data-act="shopcat" data-c="${c}" class="${view==='list'&&S.cat===c?'on':''}">${c}</button>`).join('')}<span class="sp"></span><button data-act="deals" class="hot">${ic('tag',16)} Today's deals</button><button data-act="selonly">${ic('leaf',16)} Prana Select</button></nav>`;
}
function render(enter){
 $('#top').innerHTML=top();$('#top').className=role==='shopper'?'shop':'';
 const m=$('#main');m.className=enter?'enter':'';m.innerHTML=(V[view]||V[NAV[role][0][0]])()+(role==='shopper'?footer():'');
 after();
}
function after(){
 $$('[data-count]').forEach(count);
 requestAnimationFrame(()=>requestAnimationFrame(()=>$$('[data-w]').forEach(el=>{el.style.width=el.dataset.w+'%';W.set(el.dataset.k,el.dataset.w)})));
 const c=$('#chart');if(c){drawChart(c,true);ro.observe(c)}
 tick();
}
const bar=(k,w,cls='')=>`<div class="bar"><i class="${cls}" data-k="${k}" data-w="${Math.max(0,Math.min(100,w)).toFixed(1)}" style="width:${W.get(k)??0}%"></i></div>`;
function count(el){
 const to=+el.dataset.count,k=el.dataset.k,f=el.dataset.fmt==='inr'?inr:n=>Math.round(n).toLocaleString('en-IN'),from=C.get(k)??0;C.set(k,to);
 if(RM||from===to){el.textContent=f(to);return}
 const t0=performance.now(),dur=1200;const step=t=>{const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,4);el.textContent=f(from+(to-from)*e);if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step);
}

/* ---------- views ---------- */
const V={
myorders(){
 const os=S.orders.filter(o=>o.mine);
 if(!os.length)return `<div class="empty card rise">${ic('bag',48)}<h2>No orders yet</h2><p>Your orders and their live status show up here.</p><button class="btn pri" data-act="home">Start shopping</button></div>`;
 return `<section class="phead rise"><div><h2 class="layer sm">My orders</h2><p>Follow each order from the shelf to your door.</p></div></section>`+os.map((o,i)=>{const si=STEPS.indexOf(o.status);return `<article class="card mo rise ${flash===o.id?'arrive':''}" style="--i:${i+1}"><div class="mo-h"><div><b>Order #${o.id}</b><small>${fdate(o.created)}, ${ftime(o.created)} · ${o.items.reduce((a,b)=>a+b.q,0)} items · ${esc(o.slot)}</small></div><b class="price">${inr(o.total)}</b></div><div class="tl"><div class="tl-f">${bar('t'+o.id,si/4*100)}</div>${STEPS.map((s,j)=>`<div class="st ${j<=si?'on':''} ${j===si&&s!=='delivered'?'cur':''}"><span>${j<si||s==='delivered'&&j===si?ic('check',14):''}</span><small>${LBL[s]}</small>${o.tl[s]?`<em>${ftime(o.tl[s])}</em>`:''}</div>`).join('')}</div><div class="othumbs">${o.items.map(it=>{const p=byId(it.id);return p?`<span class="th" style="--tint:${p.tint}" title="${esc(p.name)}">${pic(p)}<b>${it.q}</b></span>`:''}).join('')}</div></article>`}).join('');
},
recv(){
 const ps=S.products,exp=ymd(Date.now()+10*D),arr=ps.flatMap(p=>p.batches.map(b=>({p,b}))).sort((a,b)=>b.b.at-a.b.at).slice(0,7);
 return `<section class="dock rise"><div class="dock-t"><span class="kick">Receiving dock · ${fdate(Date.now())}</span><h2 class="layer sm">Log a delivery</h2><p>Record goods the moment the truck arrives. They go straight into warehouse stock with their batch and expiry.</p></div><div class="road">${TRUCK}<div class="lane"></div></div></section>
 <div class="two"><form class="card form rise" style="--i:2" id="rform" autocomplete="off"><h3>New delivery</h3>
 <label>Product<select name="pid" id="pid"><option value="new">+ A new product</option>${ps.map(p=>`<option value="${p.id}">${esc(p.name)} · ${esc(p.weight)}</option>`).join('')}</select></label>
 <div class="newp"><div class="row2"><label>Product name<input name="name" placeholder="Kashmiri Walnuts"></label><label>Category<select name="cat">${CATS.map(c=>`<option>${c}</option>`).join('')}</select></label></div><label>Selling price (₹)<input name="price" type="number" min="1" value="299" inputmode="numeric"></label></div>
 <div class="photo"><label class="drop" for="ph"><span class="prev" id="phprev">${ic('cam',34)}</span><span><b>Product photo</b><small>Tap to upload a picture from your phone or laptop</small></span></label><input type="file" id="ph" accept="image/*" hidden></div>
 <div class="row3"><label>Pack size<input name="weight" id="wt" value="500 g"></label><label>Quantity<input name="qty" type="number" min="1" value="24" inputmode="numeric"></label><label>Expiry<input name="exp" type="date" value="${exp}"></label></div>
 <div class="row2"><label>Supplier<select name="sup">${SUP.map(s=>`<option>${s}</option>`).join('')}</select></label><label>Batch number<input name="batch" value="B-${S.nb}"></label></div>
 <button class="btn pri big">${ic('truck',20)} Record delivery</button></form>
 <section class="card rise" style="--i:3"><h3>Latest arrivals</h3><ul class="arrivals">${arr.map(({p,b})=>`<li class="${flash===b.no?'hl':''}"><span class="th" style="--tint:${p.tint}">${pic(p)}</span><div><b>${esc(p.name)}</b><small>${b.qty} units · ${esc(b.sup)} · ${esc(b.no)}</small></div><span class="pill">${ago(b.at)}</span></li>`).join('')}</ul></section></div>`;
},
shelve(){
 const CAP=40,ids=[...shOrder,...S.products.map(p=>p.id).filter(i=>!shOrder.includes(i))],l=ids.map(byId).filter(Boolean),need=S.products.filter(p=>p.shelf<=8&&p.wh>0).length;
 return `<section class="phead rise"><div><h2 class="layer sm">Shelf replenishment</h2><p>Move stock from the warehouse onto the store floor. Shoppers only see what is on the shelf.</p></div><div class="stat"><b data-count="${need}" data-k="need">0</b><span>shelves need stock</span></div></section>
 <div class="card sh rise" style="--i:2">${l.map(p=>{const st=p.shelf<=5?['low','Low']:p.shelf>=CAP?['full','Full']:['ok','Stocked'],dis=p.wh<=0||p.shelf>=CAP?'disabled':'';return `<div class="sh-row ${flash===p.id?'hl':''}"><span class="th" style="--tint:${p.tint}">${pic(p)}</span><div class="sh-n"><b>${esc(p.name)}</b><small>${esc(p.weight)} · ${esc(p.cat)}</small></div><div class="sh-c wh"><small>Warehouse</small><b>${p.wh}</b>${bar('w'+p.id,p.wh/1.2,'whb')}</div><div class="sh-a">${ic('arrow',18)}</div><div class="sh-c sf"><small>On shelf</small><b>${p.shelf}<span>/${CAP}</span></b>${bar('s'+p.id,p.shelf/CAP*100,st[0])}</div><div class="sh-b"><span class="pill ${st[0]}">${st[1]}</span><button class="btn sm" data-act="shelve" data-id="${p.id}" data-n="10" ${dis}>+10</button><button class="btn sm pri" data-act="shelve" data-id="${p.id}" data-n="99" ${dis}>Fill</button></div></div>`}).join('')}</div>`;
},
orders(){
 const cols=[['placed','New'],['picking','Picking'],['packed','Packed'],['dispatched','Out for delivery'],['delivered','Delivered']],n=k=>S.orders.filter(o=>o.status===k);
 return `<section class="phead rise"><div><h2 class="layer sm">Order fulfilment</h2><p>Every storefront order lands here. Pick it, pack it, send it out.</p></div><div class="stat"><b data-count="${n('placed').length}" data-k="newo">0</b><span>new orders waiting</span></div></section>
 <div class="board rise" style="--i:2">${cols.map(([k,l])=>`<div class="col c-${k}"><h4><span class="dot"></span>${l}<em>${n(k).length}</em></h4>${n(k).slice(0,k==='delivered'?5:99).map(ocard).join('')||'<div class="cempty">Nothing here</div>'}</div>`).join('')}</div>`;
},
dash(){
 const ps=S.products,shelf=ps.reduce((a,p)=>a+p.shelf,0),wh=ps.reduce((a,p)=>a+p.wh,0),val=ps.reduce((a,p)=>a+(p.wh+p.shelf)*p.price,0),low=ps.filter(p=>p.shelf<=5),soon=ps.filter(p=>{const e=nextExp(p);return e&&e-Date.now()<3*D}),t=S.sales.at(-1),y=S.sales.at(-2),pend=S.orders.filter(o=>o.status==='placed'||o.status==='picking').length;
 const cat={};S.orders.forEach(o=>o.items.forEach(it=>{const p=byId(it.id);if(p)cat[p.cat]=(cat[p.cat]||0)+it.price*it.q}));CATS.forEach((c,i)=>cat[c]=(cat[c]||0)+([52e3,34e3,41e3,14e3,36e3,12e3,22e3,16e3][i]||9e3));const cmax=Math.max(...Object.values(cat));
 const k=[['Revenue today',t,'inr',`${t>=y?'+':''}${Math.round((t/y-1)*100)}% vs yesterday`],['Orders today',S.ordersToday,'',`${pend} waiting to be packed`],['Units on shelf',shelf,'',`${wh.toLocaleString('en-IN')} more in the warehouse`],['Stock value',val,'inr',`${ps.length} products live`]];
 const hr=new Date().getHours(),g=hr<12?'Good morning':hr<17?'Good afternoon':'Good evening';
 return `<section class="phead rise"><div><span class="kick">${g}, Ananya</span><h2 class="layer sm">Store at a glance</h2></div><button class="btn" data-act="go" data-v="inv">Open inventory ${ic('arrow',18)}</button></section>
 <div class="kpis">${k.map((x,i)=>`<div class="card kpi rise tilt" style="--i:${i+1}"><span>${x[0]}</span><b class="v" data-count="${x[1]}" data-fmt="${x[2]}" data-k="k${i}">0</b><small>${x[3]}</small></div>`).join('')}</div>
 <div class="dgrid"><section class="card rise" style="--i:5"><div class="ch"><h3>Revenue, last 14 days</h3><b>${inr(S.sales.reduce((a,b)=>a+b,0))}</b></div><svg id="chart" class="chart" role="img" aria-label="Revenue chart"></svg></section><section class="card rise" style="--i:6"><h3>Sales by category</h3><div class="cbars">${Object.entries(cat).sort((a,b)=>b[1]-a[1]).map(([c,v])=>`<div class="cb"><span>${c}</span><b>${inr(v)}</b>${bar('c'+c,v/cmax*100)}</div>`).join('')}</div></section></div>
 <div class="dgrid b"><section class="card rise" style="--i:7"><h3>Needs attention <em class="pill low">${low.length+soon.length}</em></h3><ul class="alerts">${low.map(p=>`<li><span class="th" style="--tint:${p.tint}">${pic(p)}</span><div><b>${esc(p.name)}</b><small>Only ${p.shelf} on the shelf · ${p.wh} in warehouse</small></div><span class="pill low">Low</span></li>`).join('')}${soon.map(p=>`<li><span class="th" style="--tint:${p.tint}">${pic(p)}</span><div><b>${esc(p.name)}</b><small>Batch expires ${fdate(nextExp(p))}</small></div><span class="pill warn">Expiring</span></li>`).join('')||'<li>All good. Nothing needs you right now.</li>'}</ul></section><section class="card rise" style="--i:8"><h3>Live activity <span class="live"></span></h3><ul class="feed">${S.log.slice(0,8).map(l=>`<li><span class="av sm">${ini(l.who)}</span><div><b>${esc(l.who)}</b> ${esc(l.text)}<small>${ago(l.t)}</small></div></li>`).join('')}</ul></section></div>`;
},
inv(){
 return `<section class="phead rise"><div><h2 class="layer sm">Inventory</h2><p>${S.products.length} products. Tap a row to see its batches and change its price.</p></div><label class="search">${ic('search',18)}<input id="iq" type="search" placeholder="Search stock" value="${esc(S.iq)}" aria-label="Search stock"></label></section><div class="card rise tblw" style="--i:2"><table class="tbl stack"><thead><tr><th>Product</th><th>Category</th><th>Warehouse</th><th>Shelf</th><th>Price</th><th>Next expiry</th><th>Status</th></tr></thead><tbody id="invb">${invRows()}</tbody></table></div>`;
},
team(){
 return `<section class="phead rise"><div><h2 class="layer sm">Team & suppliers</h2><p>Who is on shift today and who keeps the shelves full.</p></div><button class="btn" data-act="invite">${ic('plus',18)} Add staff</button></section>
 <div class="staff">${STAFF.map(([n,r,s,on],i)=>`<div class="card sc rise tilt" style="--i:${i+1}"><span class="av lg">${ini(n)}</span><b>${n}</b><small>${r}</small><span class="shift"><i class="${on?'on':''}"></i>${on?'On shift':'Off shift'} · ${s}</span><span class="acts"><b>${S.log.filter(l=>l.who===n).length}</b> actions logged</span></div>`).join('')}</div>
 <section class="card rise" style="--i:7"><h3>Suppliers</h3><ul class="arrivals">${SUP.map(s=>{const bs=S.products.flatMap(p=>p.batches).filter(b=>b.sup===s);const last=Math.max(...bs.map(b=>b.at),0);return `<li><span class="av sm">${ini(s)}</span><div><b>${s}</b><small>${bs.length} deliveries on record${last?` · last ${ago(last)}`:''}</small></div><span class="pill ok">Active</span></li>`}).join('')}</ul></section>`;
},
home(){
 const P=S.products,deals=[...P].filter(p=>off(p)>=12).sort((a,b)=>off(b)-off(a)).slice(0,10),fresh=P.filter(p=>p.cat==='Fruits'||p.cat==='Vegetables').slice(0,12),under=P.filter(p=>p.price<100).slice(0,12),best=P.filter(p=>(p.tags||'').includes('b')),selp=P.filter(sel).slice(0,5);
 return `<section class="hero2 rise"><div class="slides">${SL.map((s,i)=>`<div class="slide s${i} ${i===hi?'on':''}"><div class="sl-t"><span class="kick">${s.kick}</span><h1 class="layer">${s.title}</h1><p>${s.sub}</p><button class="btn pri" data-act="${s.act}" ${s.a}>${s.cta} ${ic('arrow',18)}</button></div><div class="sl-art">${s.ids.map((id,j)=>`<span class="sa sa${j}" style="--tint:${byId(id)?.tint||'#eee'}">${byId(id)?pic(byId(id)):''}</span>`).join('')}<span class="sl-ring"></span></div></div>`).join('')}</div><button class="hnav l" data-act="slide" data-d="-1" aria-label="Previous">${ic('left',20)}</button><button class="hnav r" data-act="slide" data-d="1" aria-label="Next">${ic('right',20)}</button><div class="dots">${SL.map((_,i)=>`<button class="${i===hi?'on':''}" data-act="dot" data-i="${i}" aria-label="Slide ${i+1}"></button>`).join('')}</div></section>
 <section class="cats rise" style="--i:2">${CATS.map(c=>{const p=byId(CREP[c]);return `<button class="cat" data-act="shopcat" data-c="${c}" style="--tint:${p?.tint}"><span class="ci2">${p?pic(p):''}</span><b>${c}</b></button>`}).join('')}</section>
 ${rail('Deals of the day',`Ends in <span class="cd" data-cd>--</span>`,deals.map(p=>pc(p,{deal:1})).join(''),'data-act="deals"')}
 <section class="duo rise"><div class="promo p1"><span class="kick">How Prana works</span><h3>From the farm to your shelf in under 24 hours.</h3><ol class="flow">${[['farm','Picked at the farm'],['truck','Received at our warehouse'],['shelf','Checked and shelved'],['bag','At your door in 30 min']].map(([i,t],j)=>`<li style="--j:${j}"><span>${ic(i,20)}</span>${t}</li>`).join('')}</ol><button class="btn" data-act="pdp" data-id="tom">See a product's journey ${ic('arrow',16)}</button></div><div class="promo p2"><span class="kick">First order</span><h3>10% off with code <em>FRESH10</em></h3><p>Plus free delivery on every order over ₹499.</p><button class="btn pri" data-act="shopcat" data-c="All">Shop now ${ic('arrow',16)}</button></div></section>
 ${rail('Fresh from the farm','Fruits and vegetables picked in the last 24 hours',fresh.map(p=>pc(p)).join(''),'data-act="shopcat" data-c="Fruits"')}
 <section class="selband rise"><div class="sb-t"><span class="kick">${ic('leaf',14)} Prana Select</span><h2>Our own label. Priced honestly.</h2><p>Staples we source, test and pack ourselves, so you pay for the food and not the brand.</p><button class="btn pri" data-act="selonly">Shop Prana Select ${ic('arrow',16)}</button></div><div class="sb-art">${selp.map((p,i)=>`<button class="sbp" style="--i:${i}" data-act="pdp" data-id="${p.id}" aria-label="${esc(p.name)}">${pic(p)}</button>`).join('')}</div></section>
 ${rail('Everyday under ₹99','Small prices on the things you buy every week',under.map(p=>pc(p)).join(''),'data-act="shopcat" data-c="All"')}
 <section class="best rise"><div class="rh"><div><h2>Bengaluru's bestsellers</h2><p>What your neighbours are ordering this week</p></div></div><div class="pgrid">${best.map(p=>pc(p)).join('')}</div></section>`;
},
list(){
 const f=S.f,big=typeof matchMedia==='function'&&matchMedia('(min-width:900px)').matches;
 return `<nav class="crumbs rise"><button data-act="home">Home</button>${ic('right',14)}<span>${S.cat==='All'?'All products':esc(S.cat)}</span></nav><div class="lwrap"><details class="fpanel card rise" ${big?'open':''}><summary>${ic('filter',18)} Filters</summary><div class="fg"><h4>Category</h4>${['All',...CATS].map(c=>`<button class="fopt ${S.cat===c?'on':''}" data-act="fcat" data-c="${c}">${c}<small>${c==='All'?S.products.length:S.products.filter(p=>p.cat===c).length}</small></button>`).join('')}</div><div class="fg"><h4>Price</h4><input type="range" id="fmax" min="30" max="1000" step="10" value="${f.max}" aria-label="Maximum price"><span class="fv">Up to <b id="fmv">${inr(f.max)}</b></span></div><div class="fg"><h4>Customer rating</h4>${[4.5,4].map(r=>`<button class="fopt ${f.r===r?'on':''}" data-act="frate" data-v="${r}">${ic('star',14)} ${r} and above</button>`).join('')}</div><div class="fg"><h4>More</h4><label class="chk"><input type="checkbox" id="fsel" ${f.sel?'checked':''}> Prana Select only</label><label class="chk"><input type="checkbox" id="foff" ${f.off?'checked':''}> 10% off or more</label><label class="chk"><input type="checkbox" id="fstock" ${f.stock?'checked':''}> In stock</label></div><button class="btn sm" data-act="fclear">Clear all filters</button></details><section><div class="lhead rise"><div><h1 class="layer sm">${S.q?`Results for “${esc(S.q)}”`:S.cat==='All'?'All products':esc(S.cat)}</h1><p id="lcount">${filtered().length} products · prices include all taxes</p></div><label class="sortl">Sort by <select id="sort" class="sel">${[['pop','Popularity'],['lo','Price: low to high'],['hi','Price: high to low'],['off','Biggest discount'],['rate','Customer rating']].map(([v,l])=>`<option value="${v}" ${S.sort===v?'selected':''}>${l}</option>`).join('')}</select></label></div><div class="pgrid" id="pgrid">${pgrid()}</div></section></div>`;
},
pdp(){
 const p=byId(pid)||S.products[0],d=off(p),e=nextExp(p),b=[...p.batches].sort((a,b)=>b.at-a.at)[0],sim=S.products.filter(x=>x.cat===p.cat&&x.id!==p.id);pq=1;
 const steps=[['farm','Sourced',b?`${esc(b.sup)}`:'Our growers',b?fdate(b.at-D):''],['truck','Received at warehouse',b?`Batch ${esc(b.no)}`:'',b?fdate(b.at):''],['shield','Quality checked','Weighed, graded, dated',b?fdate(b.at):''],['shelf','On the shelf',`${p.shelf} packs available`,'Now'],['bag','At your door','Express delivery','30 min']];
 return `<nav class="crumbs rise"><button data-act="home">Home</button>${ic('right',14)}<button data-act="shopcat" data-c="${p.cat}">${esc(p.cat)}</button>${ic('right',14)}<span>${esc(p.name)}</span></nav>
 <div class="pdp rise"><div class="gal"><div class="thumbs">${['Front','Close-up','Pack'].map((t,i)=>`<button class="tb ${gal===i?'on':''}" data-act="gal" data-i="${i}" style="--tint:${p.tint}" aria-label="${t}">${pic(p)}</button>`).join('')}</div><div class="pdm g${gal}" style="--tint:${p.tint}"><div class="pdz">${pic(p)}</div>${d>=10?`<span class="badge lg">${d}% off</span>`:''}<small class="zhint">Hover to zoom</small></div></div>
 <div class="pinfo"><button class="pc-br" data-act="shopcat" data-c="${p.cat}">${esc(p.brand||'Prana')}</button><h1>${esc(p.name)}</h1>${stars(p)}<hr><div class="pprice">${d?`<em class="offt">−${d}%</em>`:''}<b>${inr(p.price)}</b></div><div class="mrp">${d?`M.R.P. <s>${inr(p.mrp)}</s> · `:''}Inclusive of all taxes</div><div class="fg2"><h4>Pack size</h4><span class="chipx on">${esc(p.weight)}<small>${inr(p.price)}</small></span></div><p class="pdesc">${esc(p.desc)}</p><ul class="hl2"><li>${ic('leaf',16)} ${sel(p)?'Packed by Prana under our own label':'Sourced direct from the grower'}</li><li>${ic('clock',16)} Best before ${e?fdate(e):'the date on the pack'}</li><li>${ic('ret',16)} Not fresh? Refund at the doorstep</li></ul></div>
 <aside class="buybox card"><div class="pprice sm"><b>${inr(p.price)}</b>${d?`<s>${inr(p.mrp)}</s>`:''}</div><p class="dl">${ic('bolt',16)} <span><b>Delivery in 30 minutes</b> to Indiranagar 560038</span></p><p class="stock ${p.shelf<=0?'no':p.shelf<=5?'low':''}">${p.shelf<=0?'Out of stock. Restocking from the warehouse.':p.shelf<=5?`Only ${p.shelf} left on the shelf`:'In stock'}</p><div class="qty"><button data-act="pq" data-d="-1" aria-label="Less">−</button><b id="pq">1</b><button data-act="pq" data-d="1" aria-label="More">+</button></div><button class="btn pri big" data-act="addq" data-id="${p.id}" ${p.shelf<=0?'disabled':''}>Add to cart</button><button class="btn big alt" data-act="buy" data-id="${p.id}" ${p.shelf<=0?'disabled':''}>Buy now</button><ul class="bb">${[['shield','Secure payment'],['ret','Easy returns'],['farm','Farm sourced']].map(([i,t])=>`<li>${ic(i,16)} ${t}</li>`).join('')}</ul></aside></div>
 <section class="journey card rise"><div><span class="kick">Traceable</span><h2>This pack's journey</h2><p class="muted">Every batch is logged by our receiving team, so you can see where your food has been.</p></div><ol class="jt">${steps.map(([i,a,s,t],j)=>`<li style="--j:${j}"><span class="jd">${ic(i,18)}</span><b>${a}</b><small>${s}</small><em>${t}</em></li>`).join('')}</ol></section>
 ${sim.length?rail('You might also like',`More from ${esc(p.cat)}`,sim.map(x=>pc(x)).join(''),`data-act="shopcat" data-c="${p.cat}"`):''}`;
},
cart(){
 const t=totals();
 if(!t.it.length)return `<div class="empty card rise">${ic('bag',52)}<h2>Your cart is empty</h2><p>Fresh fruit, honest staples and 30-minute delivery are a tap away.</p><button class="btn pri" data-act="home">Continue shopping</button></div>`;
 return `<div class="cartw"><section class="card cl rise"><div class="clh"><h1 class="layer sm">Shopping cart</h1><span class="muted">${t.n} item${t.n===1?'':'s'}</span></div>${t.it.map(({p,q})=>`<div class="crow"><button class="cimg" style="--tint:${p.tint}" data-act="pdp" data-id="${p.id}">${pic(p)}</button><div class="cinfo"><button class="cname" data-act="pdp" data-id="${p.id}">${esc(p.name)}</button><small>${esc(p.brand||'Prana')} · ${esc(p.weight)}</small><span class="instock">${p.shelf>=q?'In stock':'Only '+p.shelf+' left'}</span><div class="crow-a"><div class="ctl">${ctl(p)}</div><button class="lnk" data-act="rm" data-id="${p.id}">${ic('trash',16)} Remove</button></div></div><div class="cprice"><b>${inr(p.price*q)}</b>${off(p)?`<s>${inr(p.mrp*q)}</s>`:''}</div></div>`).join('')}</section><div class="side">${sumCard(t,`<button class="btn pri big" data-act="go" data-v="checkout">Proceed to checkout ${ic('arrow',18)}</button>`)}<form class="card coupon" id="cpform"><label>Have a coupon?<span class="cpr"><input name="code" placeholder="Try FRESH10" value="${S.coupon?'FRESH10':''}" autocomplete="off"><button class="btn sm">${S.coupon?'Applied':'Apply'}</button></span></label></form></div></div>`;
},
checkout(){
 const t=totals();if(!t.it.length)return V.cart();const co=S.co;
 return `<div class="stepper rise">${['Cart','Delivery','Payment','Done'].map((s,i)=>`<span class="${i<=2?'on':''}"><i>${i+1}</i>${s}</span>`).join('<b></b>')}</div><div class="cartw"><div class="cosec"><section class="card rise" style="--i:1"><h3>${ic('pin',18)} Delivery address</h3><div class="opts2">${ADDR.map(([n,a],i)=>`<button class="opt2 ${co.addr===i?'on':''}" data-act="co" data-k="addr" data-i="${i}"><b>${n}</b><span>${a}</span><small>Diya Menon · 98450 12345</small></button>`).join('')}</div></section><section class="card rise" style="--i:2"><h3>${ic('clock',18)} Delivery slot</h3><div class="opts2 slots">${SLOTS.map((s,i)=>`<button class="opt2 ${co.slot===i?'on':''}" data-act="co" data-k="slot" data-i="${i}"><b>${s.split(', ')[0]}</b><span>${s.split(', ')[1]}</span>${i===0?'<small class="gn">Free above ₹499</small>':''}</button>`).join('')}</div></section><section class="card rise" style="--i:3"><h3>${ic('card',18)} Payment</h3><div class="opts2">${PAYS.map(([n,s,i2],i)=>`<button class="opt2 row ${co.pay===i?'on':''}" data-act="co" data-k="pay" data-i="${i}">${ic(i2,22)}<span><b>${n}</b><span>${s}</span></span></button>`).join('')}</div><p class="fine">Demo checkout. No payment is taken.</p></section></div><div class="side">${sumCard(t,`<button class="btn pri big" data-act="place">Place order · ${inr(t.tot)}</button>`)}<div class="card mini">${t.it.slice(0,6).map(({p,q})=>`<span class="th" style="--tint:${p.tint}" title="${esc(p.name)}">${pic(p)}<b>${q}</b></span>`).join('')}</div></div></div>`;
},
placed(){
 const o=S.orders.find(o=>o.id===lastOrder)||S.orders.find(o=>o.mine);if(!o)return V.home();
 return `<section class="placed card rise"><div class="tick"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="m15 27 7 7 15-16"/></svg></div><span class="kick">Thank you, Diya</span><h1 class="layer sm">Your order is placed</h1><p><b>Order #${o.id}</b> · ${inr(o.total)} · ${esc(o.pay||'UPI')}</p><p class="muted">${esc(o.slot)} to ${esc(o.addr)}</p><div class="othumbs c">${o.items.map(it=>{const p=byId(it.id);return p?`<span class="th" style="--tint:${p.tint}">${pic(p)}<b>${it.q}</b></span>`:''}).join('')}</div><p class="muted sm">The store team can see this order right now. Switch to Employee to pick and pack it, then come back to watch it move.</p><div class="rowb"><button class="btn pri" data-act="track">Track my order</button><button class="btn" data-act="role" data-role="employee" data-v="orders">See it as Employee</button><button class="btn" data-act="home">Keep shopping</button></div></section>`;
}

};
function ocard(o){
 const all=o.picked.length>=o.items.length;
 return `<article class="ocard ${flash===o.id?'arrive':''}"><div class="oh"><b>#${o.id}</b><span>${ago(o.tl[o.status]||o.created)}</span></div><div class="ocust">${ic('user',15)} ${esc(o.customer)} · ${esc(o.slot)}</div><div class="othumbs">${o.items.map(it=>{const p=byId(it.id);return p?`<span class="th" style="--tint:${p.tint}" title="${esc(p.name)}">${pic(p)}<b>${it.q}</b></span>`:''}).join('')}</div>${o.status==='picking'?`<ul class="pick">${o.items.map(it=>{const p=byId(it.id),on=o.picked.includes(it.id);return `<li class="${on?'done':''}"><label><input type="checkbox" data-act="pick" data-oid="${o.id}" data-pid="${it.id}" ${on?'checked':''}> ${it.q} × ${esc(p?.name)}</label></li>`}).join('')}</ul>`:''}<div class="of"><b>${inr(o.total)}</b>${NEXT[o.status]?`<button class="btn sm pri" data-act="adv" data-oid="${o.id}" ${o.status==='picking'&&!all?'disabled':''}>${NL[o.status]}</button>`:`<span class="pill ok">${ic('check',14)} Delivered</span>`}</div></article>`;
}
function invRows(){
 const q=S.iq.trim().toLowerCase();
 return S.products.filter(p=>!q||(p.name+' '+p.cat).toLowerCase().includes(q)).map(p=>{const e=nextExp(p),st=p.wh+p.shelf===0?['low','Out of stock']:p.shelf<=5?['low','Low on shelf']:e&&e-Date.now()<3*D?['warn','Expiring soon']:['ok','Healthy'];return `<tr data-act="batch" data-id="${p.id}"><td><div class="tp"><span class="th" style="--tint:${p.tint}">${pic(p)}</span><b>${esc(p.name)}</b></div></td><td>${esc(p.cat)}</td><td>${p.wh}</td><td>${p.shelf}</td><td>${inr(p.price)}</td><td>${e?fdate(e):'—'}</td><td><span class="pill ${st[0]}">${st[1]}</span></td></tr>`}).join('');
}
const TRUCK=`<svg class="truck" viewBox="0 0 230 112" aria-hidden="true"><g class="tb"><rect x="8" y="16" width="136" height="66" rx="9" style="fill:var(--truck)" stroke="#1d1d24" stroke-width="3"/><rect x="22" y="30" width="82" height="12" rx="6" fill="#fff" opacity=".75"/><rect x="22" y="50" width="50" height="8" rx="4" fill="#fff" opacity=".45"/><path d="M144 38h44l26 24v20h-70z" style="fill:var(--truck2)" stroke="#1d1d24" stroke-width="3"/><path d="M154 45h30l16 15h-46z" fill="#d6f2ff" stroke="#1d1d24" stroke-width="2"/></g><g class="wheel" style="transform-origin:46px 88px"><circle cx="46" cy="88" r="15" fill="#1d1d24"/><circle cx="46" cy="88" r="6" fill="#e5e5e5"/><path d="M46 76v24M34 88h24" stroke="#6b6b75" stroke-width="2"/></g><g class="wheel" style="transform-origin:180px 88px"><circle cx="180" cy="88" r="15" fill="#1d1d24"/><circle cx="180" cy="88" r="6" fill="#e5e5e5"/><path d="M180 76v24M168 88h24" stroke="#6b6b75" stroke-width="2"/></g><g class="crate"><rect x="90" y="-26" width="34" height="30" rx="3" fill="#e3b26b" stroke="#1d1d24" stroke-width="2.5"/><path d="M90 -14h34" stroke="#a8743a" stroke-width="2"/></g></svg>`;

/* ---------- chart ---------- */
function drawChart(svg,anim){
 const w=Math.max(280,svg.clientWidth||600),h=240,pl=50,pr=14,pt=18,pb=30,d=S.sales,mx=Math.max(...d)*1.15,x=i=>pl+i*(w-pl-pr)/(d.length-1),y=v=>pt+(h-pt-pb)*(1-v/mx),pts=d.map((v,i)=>[x(i),y(v)]);
 let ln=`M${pts[0]}`;for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;ln+=` C${[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6]} ${[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6]} ${p2}`}
 const days=d.map((_,i)=>new Date(Date.now()-(d.length-1-i)*D).toLocaleDateString('en-IN',{weekday:'short'}));
 svg.setAttribute('viewBox',`0 0 ${w} ${h}`);svg.style.height=h+'px';
 svg.innerHTML=`<defs><linearGradient id="ga" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:var(--chart);stop-opacity:.42"/><stop offset="1" style="stop-color:var(--chart);stop-opacity:0"/></linearGradient></defs>${[0,.5,1].map(f=>{const v=mx/1.15*f;return `<line x1="${pl}" x2="${w-pr}" y1="${y(v)}" y2="${y(v)}" class="gl"/><text x="${pl-8}" y="${y(v)+4}" text-anchor="end" class="ax">₹${Math.round(v/1000)}k</text>`}).join('')}<path class="ar" d="${ln} L${x(d.length-1)},${h-pb} L${pl},${h-pb}Z" fill="url(#ga)"/><path class="ln" d="${ln}" fill="none" style="stroke:var(--chart)" stroke-width="3.5" stroke-linecap="round"/>${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${i===d.length-1?7:3.5}" class="dot${i===d.length-1?' last':''}"><title>${days[i]}: ${inr(d[i])}</title></circle>`).join('')}${days.map((t,i)=>i%2===(d.length-1)%2?`<text x="${x(i)}" y="${h-8}" text-anchor="middle" class="ax">${i===d.length-1?'Today':t}</text>`:'').join('')}`;
 if(anim&&!RM){const p=$('.ln',svg),L=p.getTotalLength();p.style.strokeDasharray=L;p.animate([{strokeDashoffset:L},{strokeDashoffset:0}],{duration:1600,easing:'cubic-bezier(.6,0,.2,1)',fill:'backwards'});$('.ar',svg).animate([{opacity:0},{opacity:1}],{duration:900,delay:700,fill:'backwards'});$$('.dot',svg).forEach((c,i)=>c.animate([{opacity:0},{opacity:1}],{duration:300,delay:400+i*80,fill:'backwards'}))}
}
const ro=new ResizeObserver(()=>{const c=$('#chart');if(c)drawChart(c,false)});

/* ---------- effects ---------- */
function fly(from,to,html){
 if(RM||!from||!to)return;const a=from.getBoundingClientRect(),b=to.getBoundingClientRect(),el=document.createElement('div');el.className='flyer';el.innerHTML=html;
 el.style.left=a.left+a.width/2-34+'px';el.style.top=a.top+a.height/2-34+'px';document.body.append(el);
 const dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2);
 el.animate([{transform:'translate(0,0) scale(1) rotate(0)',opacity:1},{transform:`translate(${dx*.55}px,${Math.min(dy,0)-110}px) scale(.85) rotate(-14deg)`,opacity:1,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(.22) rotate(10deg)`,opacity:.5}],{duration:820,easing:'cubic-bezier(.45,0,.4,1)'}).onfinish=()=>{el.remove();to.animate([{transform:'scale(1)'},{transform:'scale(1.3)'},{transform:'scale(.95)'},{transform:'scale(1)'}],{duration:420})};
}
function confetti(){
 if(RM)return;const c=$('#fx'),x=c.getContext('2d'),r=devicePixelRatio||1,W2=innerWidth,H=innerHeight;c.width=W2*r;c.height=H*r;
 const ps=Array.from({length:170},()=>({x:W2/2+(Math.random()-.5)*80,y:H*.42,vx:(Math.random()-.5)*16,vy:-Math.random()*15-5,s:6+Math.random()*7,a:Math.random()*6,va:(Math.random()-.5)*.35,c:T.confetti[Math.random()*T.confetti.length|0]}));
 const t0=performance.now();const f=t=>{x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,W2,H);ps.forEach(p=>{p.vy+=.36;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});if(t-t0<2600)requestAnimationFrame(f);else x.clearRect(0,0,W2,H)};requestAnimationFrame(f);
}
function swipe(cb){
 const s=$('#swipe');if(RM){cb();return}
 s.animate([{transform:'translateX(-101%)'},{transform:'translateX(0)'}],{duration:420,easing:'cubic-bezier(.75,0,.25,1)',fill:'forwards'}).onfinish=()=>{cb();setTimeout(()=>s.animate([{transform:'translateX(0)'},{transform:'translateX(101%)'}],{duration:480,easing:'cubic-bezier(.75,0,.25,1)',fill:'forwards'}),140)};
}
function toast(m){const t=document.createElement('div');t.className='toast';t.innerHTML=`${ic('check',18)}<span></span>`;t.lastChild.textContent=m;$('#toasts').append(t);setTimeout(()=>{t.classList.add('bye');setTimeout(()=>t.remove(),400)},2600)}
function modal(html,cls=''){const m=$('#modal');m.innerHTML=`<div class="scrim" data-act="close"></div><div class="sheet ${cls}" role="dialog" aria-modal="true">${html}<button class="x" data-act="close" aria-label="Close">${ic('x')}</button></div>`;m.classList.add('on');document.body.classList.add('lock')}
function closeM(){const m=$('#modal');m.classList.remove('on');m.innerHTML='';if(!$('#drawer.on'))document.body.classList.remove('lock')}
/* ---------- shopper pieces ---------- */
const ctl=p=>{const q=S.cart[p.id]||0;return p.shelf<=0?`<button class="addb" disabled>Out of stock</button>`:q?`<div class="stp"><button data-act="cq" data-id="${p.id}" data-d="-1" aria-label="Remove one">−</button><b>${q}</b><button data-act="cq" data-id="${p.id}" data-d="1" aria-label="Add one">+</button></div>`:`<button class="addb" data-act="add" data-id="${p.id}">Add</button>`};
function pc(p,o={}){
 const d=off(p),cl=Math.min(94,38+(p.id.charCodeAt(0)*7+p.id.charCodeAt(1)*3)%55);
 return `<article class="pc rise" style="--tint:${p.tint}" data-act="pdp" data-id="${p.id}"><div class="pc-img">${pic(p)}${d>=10?`<span class="badge">${d}% off</span>`:''}${sel(p)?`<span class="selb">${ic('leaf',12)} Select</span>`:''}${p.shelf>0&&p.shelf<=3?`<span class="few">Only ${p.shelf} left</span>`:''}</div><div class="pc-b"><span class="pc-br">${esc(p.brand||'Prana')}</span><h3>${esc(p.name)}</h3><span class="pc-w">${esc(p.weight)}</span>${stars(p)}<div class="pc-p"><b class="pr">${inr(p.price)}</b>${d?`<s>${inr(p.mrp)}</s>`:''}</div>${o.deal?`<div class="claim"><i style="width:${cl}%"></i></div><small class="clt">${cl}% claimed</small>`:''}<div class="ctl" data-ctl="${p.id}">${ctl(p)}</div></div></article>`;
}
function rail(title,sub,list,see,extra=''){
 return `<section class="rail rise"><div class="rh"><div><h2>${title}</h2>${sub?`<p>${sub}</p>`:''}</div><div class="rbtn">${extra}<button class="rb" data-act="rail" data-d="-1" aria-label="Scroll left">${ic('left',18)}</button><button class="rb" data-act="rail" data-d="1" aria-label="Scroll right">${ic('right',18)}</button>${see?`<button class="see" ${see}>See all</button>`:''}</div></div><div class="rt">${list}</div></section>`;
}
function filtered(){
 const q=S.q.trim().toLowerCase(),f=S.f;let l=S.products.filter(p=>(S.cat==='All'||p.cat===S.cat)&&(!q||(p.name+' '+p.cat+' '+(p.brand||'')).toLowerCase().includes(q))&&p.price<=f.max&&+p.rating>=f.r&&(!f.sel||sel(p))&&(!f.off||off(p)>=10)&&(!f.stock||p.shelf>0));
 const so={lo:(a,b)=>a.price-b.price,hi:(a,b)=>b.price-a.price,off:(a,b)=>off(b)-off(a),rate:(a,b)=>b.rating-a.rating,pop:(a,b)=>(b.isNew?9:0)+(b.reviews||0)/1e3-((a.isNew?9:0)+(a.reviews||0)/1e3)};return l.sort(so[S.sort]||so.pop);
}
function pgrid(){const l=filtered();return l.length?l.map(p=>pc(p)).join(''):`<div class="empty2">${ic('search',40)}<h3>Nothing matches yet</h3><p>Try another word or clear the filters.</p><button class="btn" data-act="fclear">Clear filters</button></div>`}
function totals(){const it=Object.entries(S.cart).map(([id,q])=>({p:byId(id),q})).filter(x=>x.p&&x.q>0),sub=it.reduce((s,x)=>s+x.p.price*x.q,0),mrp=it.reduce((s,x)=>s+x.p.mrp*x.q,0),cp=S.coupon?Math.min(100,Math.round(sub*.1)):0,fee=!sub||sub>=499?0:29;return{it,sub,mrp,cp,fee,tot:sub-cp+fee,n:it.reduce((a,x)=>a+x.q,0)}}
function sumCard(t,btn){
 return `<aside class="sum card"><h3>Price details</h3>${t.sub<499?`<div class="free"><span>Add <b>${inr(499-t.sub)}</b> more for free delivery</span><div class="bar"><i style="width:${t.sub/499*100}%"></i></div></div>`:`<div class="free ok">${ic('check',16)} You've unlocked free delivery</div>`}<div class="sumr"><span>Price (${t.n} item${t.n===1?'':'s'})</span><b>${inr(t.mrp)}</b></div><div class="sumr"><span>Discount on MRP</span><b class="gn">− ${inr(t.mrp-t.sub)}</b></div>${t.cp?`<div class="sumr"><span>Coupon FRESH10</span><b class="gn">− ${inr(t.cp)}</b></div>`:''}<div class="sumr"><span>Delivery</span><b>${t.fee?inr(t.fee):'<span class="gn">Free</span>'}</b></div><div class="sumr tot"><span>Total</span><b>${inr(t.tot)}</b></div><p class="saved">You save ${inr(t.mrp-t.sub+t.cp+(t.fee?0:29))} on this order</p>${btn}</aside>`;
}
function footer(){
 return `<footer class="foot"><div class="trust">${[['farm','Farm to shelf in 24 h','Sourced direct from growers'],['bolt','30-minute delivery','6 am to midnight, every day'],['ret','No-questions returns','Refund at the doorstep'],['shield','Secure payments','UPI, cards and cash']].map(([i,a,b])=>`<div>${ic(i,26)}<b>${a}</b><small>${b}</small></div>`).join('')}</div><div class="fcols"><div class="fbrand">${T.logo(40)}<b>${T.word||'Prana'}</b><p>${T.footline||'Fresh food, honestly priced. Made in Bengaluru.'}</p></div><div><h4>Shop</h4>${CATS.slice(0,5).map(c=>`<button data-act="shopcat" data-c="${c}">${c}</button>`).join('')}</div><div><h4>Stores</h4><span>Indiranagar</span><span>Koramangala</span><span>HSR Layout</span><span>Whitefield · opening soon</span></div><div><h4>Help</h4><span>Track an order</span><span>Returns and refunds</span><span>Contact us</span></div></div><p class="legal">© 2026 Prana Fresh Foods · Demo build for presentation</p></footer>`;
}
function setSlide(i){hi=(i+SL.length)%SL.length;$$('.slide').forEach((s,j)=>s.classList.toggle('on',j===hi));$$('.dots button').forEach((s,j)=>s.classList.toggle('on',j===hi))}
function tick(){const e=$$('[data-cd]');if(!e.length)return;const n=new Date(),m=new Date(n);m.setHours(24,0,0,0);const s=Math.floor((m-n)/1e3);const t=`${pad(s/3600|0)}h ${pad(s/60%60|0)}m ${pad(s%60)}s`;e.forEach(x=>x.textContent=t)}
setInterval(tick,1000);
setInterval(()=>{if(view==='home'&&role==='shopper'&&!document.hidden&&!RM)setSlide(hi+1)},6000);
function refreshCtl(id){const p=byId(id);$$(`[data-ctl="${id}"]`).forEach(el=>el.innerHTML=ctl(p));updCart()}
function updCart(){const n=cartN(),c=$('.cnt');if(c){c.textContent=n;c.hidden=!n}}
function addCart(id,n,from){
 const p=byId(id),cur=S.cart[id]||0,can=p.shelf-cur;if(can<=0){toast('That is all we have on the shelf right now');return false}
 n=Math.min(n,can);S.cart[id]=cur+n;save();fly(from,$('#cartbtn'),pic(p));refreshCtl(id);setTimeout(updCart,RM?0:700);toast(`${p.name} added to your cart`);return true;
}
function placeOrder(){
 const t=totals();if(!t.it.length)return;
 const items=t.it.map(({p,q})=>({id:p.id,q:Math.min(q,p.shelf),price:p.price})).filter(i=>i.q>0);
 items.forEach(i=>{const p=byId(i.id);p.shelf-=i.q;let r=i.q;p.batches.filter(b=>b.qty>0).sort((a,b)=>a.exp-b.exp).forEach(b=>{const k=Math.min(r,b.qty);b.qty-=k;r-=k})});
 const o={id:S.next++,customer:USERS.shopper.name,items,total:t.tot,status:'placed',created:Date.now(),tl:{placed:Date.now()},picked:[],mine:1,slot:SLOTS[S.co.slot],addr:ADDR[S.co.addr][1],pay:PAYS[S.co.pay][0]};
 S.orders.unshift(o);S.sales[S.sales.length-1]+=o.total;S.ordersToday++;log(`placed order #${o.id} · ${inr(o.total)}`);S.cart={};S.coupon=0;lastOrder=o.id;save();go('placed');confetti();
}

/* ---------- employee and admin ---------- */
/* ---------- employee ---------- */
function receive(f){
 const d=Object.fromEntries(new FormData(f)),qty=Math.max(1,parseInt(d.qty)||1);let p;
 if(d.pid==='new'){const name=(d.name||'').trim();if(!name){toast('Add a product name first');f.name.focus();return}const pr=Math.max(1,+d.price||99);
  p={id:'n'+Date.now(),name,cat:d.cat,art:'box',weight:d.weight||'1 pc',price:pr,mrp:Math.round(pr*1.15),tint:T.newTint,desc:'Just added to the catalogue by the receiving team.',rating:'4.6',wh:0,shelf:0,batches:[],isNew:1};S.products.unshift(p);
 }else p=byId(d.pid);
 if(photo)p.img=photo;if(d.weight)p.weight=d.weight;
 const exp=d.exp?new Date(d.exp+'T12:00').getTime():Date.now()+30*D,no=d.batch||'B-'+S.nb;
 p.batches.push({no,qty,exp,sup:d.sup,at:Date.now()});p.wh+=qty;S.nb++;log(`received ${qty} × ${p.name} from ${d.sup}`);flash=no;photo=null;save();
 const r=$('.road');r.classList.remove('go');void r.offsetWidth;r.classList.add('go');
 toast(`${qty} × ${p.name} added to the warehouse`);setTimeout(()=>{if(view==='recv')render()},RM?0:1500);
}
function readImg(file,cb){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(im.width,im.height),c=document.createElement('canvas');c.width=c.height=Math.min(480,s);c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.82))};im.src=r.result};r.readAsDataURL(file)}
function advance(id,btn){
 const o=S.orders.find(o=>o.id===id);if(!o||!NEXT[o.status])return;btn.closest('.ocard')?.classList.add('leave');
 setTimeout(()=>{o.status=NEXT[o.status];o.tl[o.status]=Date.now();log(`moved order #${o.id} to ${LBL[o.status].toLowerCase()}`);flash=o.id;save();render();toast(`Order #${o.id}: ${LBL[o.status]}`);if(o.status==='delivered')confetti()},RM?0:280);
}

/* ---------- admin ---------- */
function openBatch(id){
 const p=byId(id);
 modal(`<div class="bm"><div class="bm-h"><span class="th xl" style="--tint:${p.tint}">${pic(p)}</span><div><span class="pcat">${esc(p.cat)}</span><h2>${esc(p.name)}</h2><p class="muted">${esc(p.weight)} · ${p.wh} in warehouse · ${p.shelf} on the shelf</p></div></div><h3>Batches</h3><div class="scroll"><table class="tbl"><thead><tr><th>Batch</th><th>Supplier</th><th>Received</th><th>Left</th><th>Expiry</th></tr></thead><tbody>${[...p.batches].reverse().map(b=>`<tr><td><b>${esc(b.no)}</b></td><td>${esc(b.sup)}</td><td>${fdate(b.at)}</td><td>${b.qty}</td><td>${fdate(b.exp)}</td></tr>`).join('')||'<tr><td colspan="5">No batches yet</td></tr>'}</tbody></table></div><form id="pform" class="pf" data-id="${p.id}"><label>Selling price (₹)<input name="price" type="number" min="1" value="${p.price}"></label><label>MRP (₹)<input name="mrp" type="number" min="1" value="${p.mrp}"></label><button class="btn pri">Save price</button></form></div>`,'wide');
}
function savePrice(f){const p=byId(f.dataset.id),d=Object.fromEntries(new FormData(f));p.price=Math.max(1,+d.price||p.price);p.mrp=Math.max(p.price,+d.mrp||p.mrp);log(`updated the price of ${p.name} to ${inr(p.price)}`);save();closeM();toast(`${p.name} now costs ${inr(p.price)}`);render()}
/* ---------- navigation ---------- */
function closeD(){}
function enter(r,v){swipe(()=>{role=r;view=v||NAV[r][0][0];if(view==='shelve')sortShelf();$('#login').hidden=true;$('#app').hidden=false;closeM();render(true);scrollTo(0,0)})}
function go(v){view=v;flash=null;if(v==='shelve')sortShelf();$('.menu.on')?.classList.remove('on');render(true);scrollTo({top:0,behavior:'auto'})}
function sortShelf(){shOrder=[...S.products].sort((a,b)=>a.shelf-b.shelf).map(p=>p.id)}
function relist(){const g=$('#pgrid');if(!g)return;g.innerHTML=pgrid();const c=$('#lcount');if(c)c.textContent=`${filtered().length} products · prices include all taxes`}
const F0=()=>({max:1000,r:0,sel:0,off:0,stock:0});
const A={
 login:e=>enter(e.dataset.role),role:e=>enter(e.dataset.role,e.dataset.v),go:e=>go(e.dataset.v),home:()=>go(NAV[role][0][0]),
 menu:()=>$('.menu')?.classList.toggle('on'),
 logout:()=>swipe(()=>{role=null;$('#app').hidden=true;closeM();showLogin();scrollTo(0,0)}),
 reset:()=>{S=seed();save();W.clear();C.clear();flash=null;toast('Demo data is back to the start');if(view==='shelve')sortShelf();render(true)},
 loc:()=>toast('Delivering across Indiranagar, Koramangala and HSR Layout'),
 shopcat:e=>{S.cat=e.dataset.c;S.q='';S.f=F0();go('list')},
 deals:()=>{S.cat='All';S.q='';S.f={...F0(),off:1};S.sort='off';go('list')},
 selonly:()=>{S.cat='All';S.q='';S.f={...F0(),sel:1};go('list')},
 pdp:e=>{pid=e.dataset.id;gal=0;go('pdp')},
 add:e=>addCart(e.dataset.id,1,e.closest('.pc')?.querySelector('.pc-img svg,.pc-img img')),
 cq:e=>{const id=e.dataset.id,p=byId(id),q=(S.cart[id]||0)+ +e.dataset.d;if(q>p.shelf){toast('That is all we have on the shelf');return}if(q<=0)delete S.cart[id];else S.cart[id]=q;save();if(view==='cart'||view==='checkout')render();else refreshCtl(id)},
 rm:e=>{delete S.cart[e.dataset.id];save();render()},
 pq:e=>{const p=byId(pid);pq=Math.max(1,Math.min(Math.max(1,p.shelf),pq+ +e.dataset.d));$('#pq').textContent=pq},
 addq:e=>addCart(e.dataset.id,pq,$('.pdz svg,.pdz img')),
 buy:e=>{const p=byId(e.dataset.id);if(!S.cart[p.id])S.cart[p.id]=Math.min(pq,p.shelf);save();go('checkout')},
 gal:e=>{gal=+e.dataset.i;$('.pdm').className='pdm g'+gal;$$('.tb').forEach((t,i)=>t.classList.toggle('on',i===gal))},
 rail:e=>{const r=e.closest('.rail').querySelector('.rt');r.scrollBy?.({left:+e.dataset.d*r.clientWidth*.8,behavior:RM?'auto':'smooth'})},
 slide:e=>setSlide(hi+ +e.dataset.d),dot:e=>setSlide(+e.dataset.i),
 fcat:e=>{S.cat=e.dataset.c;$$('.fopt[data-act=fcat]').forEach(b=>b.classList.toggle('on',b===e));const h=$('.lhead h1');if(h&&!S.q)h.textContent=S.cat==='All'?'All products':S.cat;relist()},
 frate:e=>{const v=+e.dataset.v;S.f.r=S.f.r===v?0:v;$$('[data-act=frate]').forEach(b=>b.classList.toggle('on',+b.dataset.v===S.f.r));relist()},
 fclear:()=>{S.cat='All';S.q='';S.f=F0();go('list')},
 co:e=>{S.co[e.dataset.k]=+e.dataset.i;save();$$(`[data-k="${e.dataset.k}"]`).forEach(b=>b.classList.toggle('on',b===e))},
 place:placeOrder,
 close:closeM,
 track:()=>{flash=lastOrder||S.orders[0].id;view='myorders';render(true);scrollTo(0,0)},
 adv:e=>advance(+e.dataset.oid,e),
 pick:e=>{const o=S.orders.find(o=>o.id===+e.dataset.oid),pid=e.dataset.pid;o.picked=e.checked?[...new Set([...o.picked,pid])]:o.picked.filter(x=>x!==pid);save();e.closest('li').classList.toggle('done',e.checked);const b=e.closest('.ocard').querySelector('[data-act=adv]');if(b)b.disabled=o.picked.length<o.items.length},
 shelve:e=>{const p=byId(e.dataset.id),n=Math.min(+e.dataset.n,p.wh,40-p.shelf);if(n<=0)return;const row=e.closest('.sh-row');fly($('.wh b',row),$('.sf b',row),`<svg viewBox="0 0 120 120">${ART.box}</svg>`);p.wh-=n;p.shelf+=n;log(`shelved ${n} × ${p.name}`);flash=p.id;save();setTimeout(render,RM?0:520)},
 batch:e=>openBatch(e.dataset.id),
 invite:()=>toast('Staff invites arrive in the full build')
};
document.addEventListener('click',e=>{
 const m=$('.menu.on');if(m&&!e.target.closest('.menu,.who'))m.classList.remove('on');
 const el=e.target.closest('[data-act]');if(!el||el.disabled)return;
 if(el.tagName!=='INPUT')e.preventDefault();A[el.dataset.act]?.(el,e);
});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;
 if(f.id==='sform'){S.q=$('#q').value.trim();S.cat=$('#scat').value;S.f=F0();go('list');return}
 if(f.id==='cpform'){const c=(new FormData(f).get('code')||'').trim().toUpperCase();if(c==='FRESH10'){S.coupon=1;save();render();toast('FRESH10 applied. 10% off, up to ₹100')}else toast('That code is not valid. Try FRESH10');return}
 ({rform:receive,pform:savePrice})[f.id]?.(f)});
document.addEventListener('input',e=>{const t=e.target;
 if(t.id==='q'&&view==='list'){S.q=t.value;relist();const h=$('.lhead h1');if(h)h.textContent=S.q?`Results for “${S.q}”`:S.cat==='All'?'All products':S.cat}
 if(t.id==='iq'){S.iq=t.value;$('#invb').innerHTML=invRows()}
 if(t.id==='fmax'){S.f.max=+t.value;$('#fmv').textContent=inr(S.f.max);relist()}
});
document.addEventListener('change',e=>{const t=e.target;
 if(t.id==='sort'){S.sort=t.value;relist()}
 if(t.id==='fsel'||t.id==='foff'||t.id==='fstock'){S.f[t.id.slice(1)]=t.checked?1:0;relist()}
 if(t.id==='pid'){const p=byId(t.value);$('.newp').hidden=!!p;if(p){$('#wt').value=p.weight;$('#phprev').innerHTML=pic(p)}else $('#phprev').innerHTML=photo?`<img src="${photo}" alt="">`:ic('cam',34)}
 if(t.id==='ph'&&t.files[0])readImg(t.files[0],u=>{photo=u;$('#phprev').innerHTML=`<img src="${u}" alt="">`;$('.drop').classList.add('has')});
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeM();$('.menu.on')?.classList.remove('on')}});
let tl=null;
document.addEventListener('pointermove',e=>{
 document.documentElement.style.setProperty('--px',e.clientX+'px');document.documentElement.style.setProperty('--py',e.clientY+'px');
 const z=e.target.closest?.('.pdm');if(z){const r=z.getBoundingClientRect();z.style.setProperty('--zx',((e.clientX-r.left)/r.width*100).toFixed(1)+'%');z.style.setProperty('--zy',((e.clientY-r.top)/r.height*100).toFixed(1)+'%')}
 if(RM||e.pointerType!=='mouse')return;const c=e.target.closest?.('.tilt');
 if(tl&&tl!==c){tl.style.removeProperty('--rx');tl.style.removeProperty('--ry')}tl=c;if(!c)return;
 const r=c.getBoundingClientRect(),fx=(e.clientX-r.left)/r.width,fy=(e.clientY-r.top)/r.height;
 c.style.setProperty('--ry',((fx-.5)*6).toFixed(2)+'deg');c.style.setProperty('--rx',((.5-fy)*6).toFixed(2)+'deg');c.style.setProperty('--mx',fx*100+'%');c.style.setProperty('--my',fy*100+'%');
},{passive:true});

/* ---------- boot ---------- */
const ld=$('#loader');let booted=0;
const boot=()=>{if(booted)return;booted=1;ld.classList.add('out');showLogin();setTimeout(()=>ld.remove(),1100)};
ld.addEventListener('click',boot);setTimeout(boot,RM?300:T.loaderMs);
T.onboot?.();
}
