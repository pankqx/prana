(()=>{
const wheel=(r,c1,c2)=>`<circle cx="32" cy="32" r="${r}" fill="${c1}"/>${[0,45,90,135].map(a=>`<path d="M32 ${32-r+5}V${32+r-5}" transform="rotate(${a} 32 32)" stroke="${c2}" stroke-width="2.6" stroke-linecap="round"/>`).join('')}<circle cx="32" cy="32" r="${r-4}" fill="none" stroke="${c2}" stroke-width="2.2" opacity=".9"/>`;
window.THEME={id:'citrus',name:'Prana Citrus',word:'prana',
tagline:'Fresh, every single day. Bangalore’s brightest supermarket: farm-fresh food, fair prices and your order at the door in thirty minutes.',
footline:'Fresh, every single day. Opening across Bangalore.',
logo:s=>`<svg class="logo" width="${s}" height="${s}" viewBox="0 0 64 64" aria-hidden="true">${wheel(29,'#FF6B2C','#FAF8F3')}<circle cx="32" cy="32" r="4.5" fill="#FAF8F3"/></svg>`,
loader:`<div class="ct-ld"><svg class="ct-wheel" viewBox="0 0 64 64">${wheel(29,'#FF6B2C','#101010')}<circle cx="32" cy="32" r="4.5" fill="#101010"/></svg><p class="ct-wm">${'prana'.split('').map((c,i)=>`<span><i style="--i:${i}">${c}</i></span>`).join('')}</p><p class="ct-sub">fresh, every single day</p></div><div class="ct-wipe"></div>`,
decor:'',loaderMs:3000,newTint:'#E9F5D8',
confetti:['#FF6B2C','#C8E6A0','#101010','#FFD23F','#FAF8F3']};
})();
