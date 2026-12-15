{
const T=window.THEME,KEY='prana-demo-v1-'+T.id,D=864e5;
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

const CATS=['Fruits','Vegetables','Dairy & eggs','Bakery','Pantry','Beverages','Snacks'];
const SUP=['Hilltop Orchards','Kaveri Agro Farms','Coastal Dairy Co.','Daybreak Bakehouse','Malnad Estates','Spice Route Traders'];
//id,name,cat,art,weight,price,mrp,tint,sup,life(days),desc
const P0=[
['apl','Royal Gala Apples',0,'apple','1 kg',189,220,'#ffe0e0',0,12,'Crisp, honey-sweet apples, hand-picked and waxed only by nature.'],
['ban','Robusta Bananas',0,'banana','6 pcs',59,65,'#fff4c2',1,6,'Ripened naturally, no carbide. Perfect for breakfast and smoothies.'],
['org','Nagpur Oranges',0,'orange','1 kg',129,150,'#ffe6cc',0,10,'Juicy, easy-peel oranges bursting with vitamin C.'],
['grp','Black Grapes',0,'grapes','500 g',99,119,'#eadcf5',1,6,'Seedless, sweet and chilled straight from the vineyard.'],
['stw','Mahabaleshwar Strawberries',0,'strawberry','200 g',149,180,'#ffdbe2',0,4,'Plump berries picked at peak sweetness.'],
['avo','Hass Avocado',0,'avocado','2 pcs',249,299,'#e4f2cf',5,7,'Creamy, buttery and ready to eat in two days.'],
['mng','Alphonso Mangoes',0,'mango','1 kg',499,599,'#fff0c9',0,8,'The king of mangoes from Ratnagiri, naturally ripened.'],
['tom','Farm Tomatoes',1,'tomato','1 kg',42,48,'#ffe0dc',1,7,'Firm, tangy tomatoes for curries, salads and sauces.'],
['car','Ooty Carrots',1,'carrot','500 g',38,45,'#ffe7d1',1,9,'Sweet hill carrots with a satisfying crunch.'],
['brc','Green Broccoli',1,'broccoli','250 g',69,85,'#dff1d6',1,5,'Tight green florets, washed and ready to steam.'],
['onn','Red Onions',1,'onion','1 kg',45,52,'#efdcf5',1,25,'Pungent Nashik onions, the base of every good curry.'],
['pot','Baby Potatoes',1,'potato','1 kg',52,60,'#f2e4d3',1,20,'Thin-skinned and creamy, great roasted whole.'],
['mlk','Full Cream Milk',2,'milk','1 L',68,70,'#e1edfc',2,3,'Farm-fresh, pasteurised and chilled within hours of milking.'],
['chs','Aged Cheddar',2,'cheese','200 g',210,245,'#fff1c4',2,45,'Sharp and nutty, aged for nine months.'],
['egg','Free-range Eggs',2,'eggs','12 pcs',120,132,'#f7ecda',2,14,'From hens raised outdoors on open pasture.'],
['ygt','Strawberry Yogurt',2,'yogurt','400 g',85,95,'#ffe0ec',2,10,'Thick, creamy and made with real fruit.'],
['brd','Sourdough Loaf',3,'bread','400 g',140,160,'#f6e3cc',3,3,'Slow-fermented for 36 hours, baked every morning.'],
['crs','Butter Croissants',3,'croissant','2 pcs',110,125,'#fbe9cf',3,2,'Flaky, golden and made with pure butter.'],
['ric','Aged Basmati Rice',4,'rice','5 kg',699,799,'#e3f3ef',5,300,'Extra-long grains, aged two years for aroma.'],
['oil','Cold-pressed Groundnut Oil',4,'oil','1 L',289,320,'#fff4cc',5,240,'Wood-pressed the traditional way, nothing added.'],
['hny','Wild Forest Honey',4,'honey','500 g',349,399,'#ffeccc',4,400,'Raw honey collected from the Western Ghats.'],
['cof','Coorg Arabica Coffee',5,'coffee','250 g',399,450,'#efe1d6',4,180,'Medium roast with notes of cocoa and orange peel.'],
['jce','Fresh Orange Juice',5,'juice','1 L',159,180,'#ffeccf',2,5,'Cold-pressed oranges. No sugar, no water, nothing else.'],
['cok','Choco-chip Cookies',6,'cookies','300 g',120,140,'#f5e4d0',3,90,'Crunchy outside, chewy inside, loaded with chocolate.'],
['chp','Sea Salt Chips',6,'chips','150 g',50,55,'#ffdde5',5,120,'Kettle-cooked in small batches, lightly salted.'],
['dch','Dark Chocolate 70%',6,'chocolate','100 g',180,210,'#f1dfd8',5,200,'Single-origin cocoa from Idukki, smooth and rich.']
];
const USERS={admin:{name:'Ananya Rao',title:'Store admin'},employee:{name:'Kiran Shetty',title:'Warehouse & fulfilment'},shopper:{name:'Diya Menon',title:'Shopper'}};
const ROLE={admin:{label:'Admin',desc:'Dashboard, live analytics, inventory, pricing and the team.',icon:'chart'},employee:{label:'Employee',desc:'Receive deliveries, stock the shelves, pick and pack orders.',icon:'box'},shopper:{label:'Shopper',desc:'Browse the store, fill a basket and track the order home.',icon:'bag'}};
const NAV={admin:[['dash','Dashboard'],['inv','Inventory'],['orders','Orders'],['team','Team']],employee:[['recv','Receive stock'],['shelve','Shelve'],['orders','Fulfil orders']],shopper:[['shop','Shop'],['myorders','My orders']]};
const STEPS=['placed','picking','packed','dispatched','delivered'];
const LBL={placed:'Order placed',picking:'Picking',packed:'Packed',dispatched:'Out for delivery',delivered:'Delivered'};
const NEXT={placed:'picking',picking:'packed',packed:'dispatched',dispatched:'delivered'};
const NL={placed:'Start picking',picking:'Mark packed',packed:'Dispatch',dispatched:'Mark delivered'};
const STAFF=[['Ananya Rao','Store admin','9 am – 6 pm',1],['Kiran Shetty','Receiving & fulfilment','7 am – 4 pm',1],['Farhan Ali','Shelf associate','10 am – 7 pm',1],['Lavanya Bhat','Order picker','2 pm – 11 pm',0],['Joel Pinto','Delivery rider','4 pm – 11 pm',0]];

function seed(){
 const now=Date.now();
 const products=P0.map((r,i)=>{const[id,name,c,art,weight,price,mrp,tint,s,life,desc]=r;
  const wh=18+(i*37)%62, shelf=[3,9,22,13,2,17,30,11,26,4,19,33,8,15,24,12,5,21,28,14,18,9,25,16,31,7][i];
  const f=[.9,.3,.8,.6,.25,.7,.9,.5,.8,.3,.9,.8,.33,.9,.7,.6,.5,.4,.9,.8,.9,.7,.4,.8,.9,.9][i];
  return{id,name,cat:CATS[c],art,weight,price,mrp,tint,desc,rating:(4+((i*7)%10)/10).toFixed(1),wh,shelf,
   batches:[{no:'B-'+(2401+i*3),qty:wh+shelf,exp:now+Math.max(1,life*f)*D,sup:SUP[s],at:now-((i%5)+1)*D-i*36e5}]}});
 const S={products,orders:[],sales:[18400,22150,19800,26400,31200,28900,24100,27600,33900,30200,29400,36800,34100,21650],ordersToday:37,next:1048,log:[],cart:{},q:'',cat:'All',sort:'pop',iq:'',nb:2480};
 const mk=(id,cust,items,status,mins,mine,slot)=>{const its=items.map(([pid,q])=>{const p=products.find(x=>x.id===pid);return{id:pid,q,price:p.price}});const sub=its.reduce((a,b)=>a+b.price*b.q,0);const t=now-mins*6e4;const tl={};STEPS.slice(0,STEPS.indexOf(status)+1).forEach((s,j)=>tl[s]=t+j*9*6e4);return{id,customer:cust,items:its,total:sub+(sub>=499?0:29),status,created:t,tl,picked:status==='picking'?[its[0].id]:[],mine,slot,addr:'Indiranagar, Bengaluru'}};
 S.orders=[mk(1047,'Rohan D\'Costa',[['mlk',2],['brd',1],['egg',1]],'placed',4,0,'In 30 min'),mk(1046,'Sana Khan',[['mng',1],['ygt',2],['cof',1]],'placed',11,0,'6 – 7 pm'),mk(1045,'Arjun Pai',[['tom',2],['onn',1],['pot',1],['brc',1]],'picking',22,0,'In 30 min'),mk(1044,'Diya Menon',[['avo',1],['jce',1],['crs',2]],'packed',38,1,'In 30 min'),mk(1043,'Neha Kamath',[['ric',1],['oil',1]],'dispatched',64,0,'6 – 7 pm'),mk(1042,'Diya Menon',[['apl',1],['ban',1],['chs',1],['dch',2]],'delivered',1500,1,'7 – 8 pm'),mk(1041,'Varun Hegde',[['chp',3],['cok',1]],'delivered',190,0,'In 30 min')];
 const L=(m,who,role,text)=>S.log.push({t:now-m*6e4,who,role,text});
 L(3,'Rohan D\'Costa','shopper','placed order #1047');L(9,'Farhan Ali','employee','shelved 12 × Full Cream Milk');L(11,'Sana Khan','shopper','placed order #1046');L(18,'Kiran Shetty','employee','started picking order #1045');L(31,'Kiran Shetty','employee','packed order #1044');L(46,'Kiran Shetty','employee','received 60 × Aged Basmati Rice from Malnad Estates');L(62,'Joel Pinto','employee','dispatched order #1043');L(95,'Ananya Rao','admin','updated the price of Alphonso Mangoes');
 return S;
}
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!S.products)S=seed();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const byId=id=>S.products.find(p=>p.id===id);
const nextExp=p=>{const b=p.batches.filter(b=>b.qty>0).sort((a,b)=>a.exp-b.exp)[0];return b&&b.exp};
const sup=p=>p.batches.at(-1)?.sup||'—';
const pic=p=>p.img?`<img src="${esc(p.img)}" alt="">`:`<svg viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="110" rx="32" ry="5" fill="#000" opacity=".13"/>${ART[p.art]||ART.box}</svg>`;
const who=()=>USERS[S.role]||USERS.shopper;
const log=text=>{S.log.unshift({t:Date.now(),who:who().name,role:S.role,text});S.log=S.log.slice(0,40)};
const W=new Map(),C=new Map();
let role=null,view=null,pq=1,photo=null,flash=null,shOrder=[];

/* ---------- shell ---------- */
document.body.insertAdjacentHTML('beforeend',`<div id="decor" aria-hidden="true">${T.decor||''}</div><div id="loader">${T.loader}</div><div id="login" hidden></div><div id="app" hidden><header id="top"></header>${T.band?`<div id="band" aria-hidden="true">${T.band}</div>`:''}<main id="main"></main></div><div id="drawer"></div><div id="modal"></div><div id="toasts" aria-live="polite"></div><canvas id="fx" aria-hidden="true"></canvas><div id="swipe" aria-hidden="true"><div>${T.logo(96)}</div></div>`);

function showLogin(){
 const l=$('#login');l.hidden=false;l.className='enter';
 l.innerHTML=`<div class="lg"><div class="lg-brand rise">${T.logo(88)}${T.title?T.title():`<h1 class="layer">${T.name}</h1>`}<p>${T.tagline}</p></div><div class="roles">${['admin','employee','shopper'].map((r,i)=>`<button class="role rise tilt" style="--i:${i+2}" data-act="login" data-role="${r}"><span class="ricon">${ic(ROLE[r].icon,30)}</span><b>${ROLE[r].label}</b><span class="rd">${ROLE[r].desc}</span><span class="rw"><span class="av sm">${ini(USERS[r].name)}</span>${USERS[r].name}</span><i class="go">Enter ${ic('arrow',18)}</i></button>`).join('')}</div><p class="lg-note rise" style="--i:6">Demo build with sample products and orders. Everything you do is saved in this browser.</p></div>`;
}
function top(){
 const n=Object.values(S.cart).reduce((a,b)=>a+b,0),u=who(),waiting=S.orders.filter(o=>o.status==='placed').length;
 return `<a class="brand" data-act="home" href="#">${T.logo(36)}<span>${T.name}</span></a><nav class="tabs">${NAV[role].map(([v,l])=>`<button class="tab ${view===v?'on':''}" data-act="go" data-v="${v}">${l}${v==='orders'&&waiting?`<em>${waiting}</em>`:''}</button>`).join('')}</nav><div class="tr">${role==='shopper'?`<button class="cartbtn" id="cartbtn" data-act="cart" aria-label="Basket">${ic('bag',22)}<span class="cnt" ${n?'':'hidden'}>${n}</span></button>`:''}<button class="who" data-act="menu"><span class="av">${ini(u.name)}</span><span class="wn"><b>${u.name}</b><small>${u.title}</small></span></button><div class="menu"><small>Switch role</small>${['admin','employee','shopper'].map(r=>`<button data-act="role" data-role="${r}" class="${r===role?'on':''}">${ic(ROLE[r].icon,18)} ${ROLE[r].label}<span>${USERS[r].name}</span></button>`).join('')}<hr><button data-act="reset">${ic('reset',18)} Reset demo data</button><button data-act="logout">${ic('out',18)} Back to login</button></div></div>`;
}
function render(enter){
 $('#top').innerHTML=top();
 const m=$('#main');m.className=enter?'enter':'';m.innerHTML=(V[view]||V[NAV[role][0][0]])();
 after();
}
function after(){
 $$('[data-count]').forEach(count);
 requestAnimationFrame(()=>requestAnimationFrame(()=>$$('[data-w]').forEach(el=>{el.style.width=el.dataset.w+'%';W.set(el.dataset.k,el.dataset.w)})));
 const c=$('#chart');if(c){drawChart(c,true);ro.observe(c)}
}
const bar=(k,w,cls='')=>`<div class="bar"><i class="${cls}" data-k="${k}" data-w="${Math.max(0,Math.min(100,w)).toFixed(1)}" style="width:${W.get(k)??0}%"></i></div>`;
function count(el){
 const to=+el.dataset.count,k=el.dataset.k,f=el.dataset.fmt==='inr'?inr:n=>Math.round(n).toLocaleString('en-IN'),from=C.get(k)??0;C.set(k,to);
 if(RM||from===to){el.textContent=f(to);return}
 const t0=performance.now(),dur=1200;const step=t=>{const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,4);el.textContent=f(from+(to-from)*e);if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step);
}

/* ---------- views ---------- */
const V={
shop(){
 return `<section class="hero rise"><div class="hero-txt"><span class="kick">${T.hero.kick}</span><h1 class="layer">${T.hero.title}</h1><p>${T.hero.sub}</p><div class="hero-cta"><button class="btn pri" data-act="toGrid">Start shopping ${ic('arrow',18)}</button><span class="eta">${ic('bolt',18)} 30-minute delivery</span></div></div><div class="hero-art">${T.hero.arts.map((a,i)=>`<div class="ha ha${i}"><svg viewBox="0 0 120 120">${ART[a]}</svg></div>`).join('')}<div class="hblob"></div></div></section>
 <div class="filters rise" style="--i:2" id="filters"><div class="chips">${['All',...CATS].map(c=>`<button class="chip ${S.cat===c?'on':''}" data-act="cat" data-c="${c}">${c}</button>`).join('')}</div><label class="search">${ic('search',18)}<input id="q" type="search" placeholder="Search apples, milk, coffee" value="${esc(S.q)}" autocomplete="off" aria-label="Search products"></label><select id="sort" class="sel" aria-label="Sort">${[['pop','Popular'],['lo','Price: low to high'],['hi','Price: high to low'],['off','Biggest discount']].map(([v,l])=>`<option value="${v}" ${S.sort===v?'selected':''}>${l}</option>`).join('')}</select></div><div class="grid" id="grid">${grid()}</div>`;
},
myorders(){
 const os=S.orders.filter(o=>o.mine);
 if(!os.length)return `<div class="empty card rise">${ic('bag',48)}<h2>No orders yet</h2><p>Your orders and their live status show up here.</p><button class="btn pri" data-act="go" data-v="shop">Start shopping</button></div>`;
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
 const cat={};S.orders.forEach(o=>o.items.forEach(it=>{const p=byId(it.id);if(p)cat[p.cat]=(cat[p.cat]||0)+it.price*it.q}));CATS.forEach((c,i)=>cat[c]=(cat[c]||0)+[42e3,31e3,38e3,14e3,26e3,19e3,16e3][i]);const cmax=Math.max(...Object.values(cat));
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
}
};
function grid(){
 const q=S.q.trim().toLowerCase();let l=S.products.filter(p=>(S.cat==='All'||p.cat===S.cat)&&(!q||(p.name+' '+p.cat).toLowerCase().includes(q)));
 const so={lo:(a,b)=>a.price-b.price,hi:(a,b)=>b.price-a.price,off:(a,b)=>(b.mrp-b.price)/b.mrp-(a.mrp-a.price)/a.mrp,pop:(a,b)=>(b.isNew?9:0)+ +b.rating-((a.isNew?9:0)+ +a.rating)};l.sort(so[S.sort]||so.pop);
 if(!l.length)return `<div class="empty">Nothing matches “${esc(S.q)}”. Try another word.</div>`;
 return l.map((p,i)=>{const off=p.mrp>p.price?Math.round((1-p.price/p.mrp)*100):0,out=p.shelf<=0;
  return `<article class="pcard rise tilt ${out?'out':''}" style="--i:${Math.min(i,14)+3};--tint:${p.tint}" data-act="open" data-id="${p.id}"><div class="pimg">${pic(p)}${p.isNew?'<span class="tag new">New</span>':off?`<span class="tag">${off}% off</span>`:''}</div><div class="pbody"><span class="pcat">${esc(p.cat)}</span><h3>${esc(p.name)}</h3><span class="pmeta">${esc(p.weight)} · ${ic('star',13)} ${p.rating}</span><div class="prow"><b class="price">${inr(p.price)}</b>${off?`<s>${inr(p.mrp)}</s>`:''}<button class="add" data-act="add" data-id="${p.id}" ${out?'disabled':''} aria-label="Add ${esc(p.name)} to basket">${out?'Soon':ic('plus',20)}</button></div>${out?'<span class="lowt">Restocking the shelf</span>':p.shelf<=5?`<span class="lowt">Only ${p.shelf} left</span>`:''}</div></article>`}).join('');
}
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
function openD(){$('#drawer').innerHTML=cartHTML();requestAnimationFrame(()=>$('#drawer').classList.add('on'));document.body.classList.add('lock')}
function closeD(){$('#drawer').classList.remove('on');document.body.classList.remove('lock')}
function updCart(){const n=Object.values(S.cart).reduce((a,b)=>a+b,0),c=$('.cnt');if(c){c.textContent=n;c.hidden=!n}}

/* ---------- shopper ---------- */
function openP(id){
 const p=byId(id),off=p.mrp>p.price,e=nextExp(p);pq=1;
 modal(`<div class="pd"><div class="pd-img" style="--tint:${p.tint}">${pic(p)}</div><div class="pd-t"><span class="pcat">${esc(p.cat)}</span><h2>${esc(p.name)}</h2><div class="pmeta">${esc(p.weight)} · ${ic('star',14)} ${p.rating} · ${120+p.name.length*7} ratings</div><div class="pd-price"><b class="price">${inr(p.price)}</b>${off?`<s>${inr(p.mrp)}</s><span class="save">You save ${inr(p.mrp-p.price)}</span>`:''}</div><p>${esc(p.desc)}</p><dl class="facts"><div><dt>On the shelf</dt><dd>${p.shelf} packs</dd></div><div><dt>Best before</dt><dd>${e?fdate(e):'—'}</dd></div><div><dt>Sourced from</dt><dd>${esc(sup(p))}</dd></div><div><dt>Delivery</dt><dd>30 minutes</dd></div></dl><div class="buy"><div class="qty"><button data-act="pq" data-d="-1" aria-label="Less">−</button><b id="pq">1</b><button data-act="pq" data-d="1" aria-label="More">+</button></div><button class="btn pri big" data-act="addq" data-id="${p.id}" ${p.shelf<=0?'disabled':''}>${p.shelf<=0?'Restocking soon':`Add to basket · <span id="pqt">${inr(p.price)}</span>`}</button></div></div></div>`,'wide');
}
function addCart(id,n,from){
 const p=byId(id),cur=S.cart[id]||0,can=p.shelf-cur;if(can<=0){toast('That is all we have on the shelf right now');return false}
 n=Math.min(n,can);S.cart[id]=cur+n;save();fly(from,$('#cartbtn'),pic(p));setTimeout(updCart,RM?0:700);return true;
}
function cartHTML(){
 const it=Object.entries(S.cart).map(([id,q])=>({p:byId(id),q})).filter(x=>x.p&&x.q>0),sub=it.reduce((s,x)=>s+x.p.price*x.q,0),fee=sub>=499||!sub?0:29;
 return `<div class="scrim" data-act="closeD"></div><aside class="dr-panel" aria-label="Basket"><header class="dr-h"><h3>Your basket</h3><button class="x" data-act="closeD" aria-label="Close">${ic('x')}</button></header>${it.length?`<div class="dr-items">${it.map(({p,q})=>`<div class="ci"><span class="th lg" style="--tint:${p.tint}">${pic(p)}</span><div class="ci-t"><b>${esc(p.name)}</b><small>${esc(p.weight)} · ${inr(p.price)}</small><div class="qty sm"><button data-act="cq" data-id="${p.id}" data-d="-1" aria-label="Less">−</button><b>${q}</b><button data-act="cq" data-id="${p.id}" data-d="1" aria-label="More">+</button></div></div><b class="ci-p">${inr(p.price*q)}</b></div>`).join('')}</div><footer class="dr-f">${sub<499?`<div class="free"><span>Add ${inr(499-sub)} more for free delivery</span><div class="bar"><i style="width:${sub/499*100}%"></i></div></div>`:`<div class="free ok">${ic('check',16)} Free delivery unlocked</div>`}<div class="sumr"><span>Subtotal</span><b>${inr(sub)}</b></div><div class="sumr"><span>Delivery</span><b>${fee?inr(fee):'Free'}</b></div><div class="sumr tot"><span>Total</span><b>${inr(sub+fee)}</b></div><button class="btn pri big" data-act="checkout">Checkout ${ic('arrow',18)}</button></footer>`:`<div class="dr-empty">${ic('bag',52)}<p>Your basket is empty.</p><button class="btn pri" data-act="closeD">Browse products</button></div>`}</aside>`;
}
function checkout(){
 const it=Object.entries(S.cart),sub=it.reduce((s,[id,q])=>s+byId(id).price*q,0),tot=sub+(sub>=499?0:29);closeD();
 const opts=(n,a)=>`<div class="opts">${a.map((s,i)=>`<label class="opt"><input type="radio" name="${n}" value="${s}" ${i?'':'checked'}><span>${s}</span></label>`).join('')}</div>`;
 modal(`<form id="cform" class="co"><h2>Checkout</h2><div class="row2"><label>Name<input name="name" value="${USERS.shopper.name}" required></label><label>Phone<input name="phone" value="98450 12345" inputmode="tel" required></label></div><label>Delivery address<textarea name="addr" rows="2" required>Flat 4B, Palm Grove Apartments, Indiranagar, Bengaluru 560038</textarea></label><fieldset><legend>Delivery slot</legend>${opts('slot',['In 30 min','6 – 7 pm','7 – 8 pm','Tomorrow 8 am'])}</fieldset><fieldset><legend>Payment</legend>${opts('pay',['UPI','Card','Cash on delivery'])}</fieldset><div class="sumr tot"><span>To pay</span><b>${inr(tot)}</b></div><button class="btn pri big">Place order</button><p class="fine">Demo checkout. No payment is taken.</p></form>`);
}
function placeOrder(f){
 const d=Object.fromEntries(new FormData(f));
 const items=Object.entries(S.cart).map(([id,q])=>{const p=byId(id);return{id,q:Math.min(q,p.shelf),price:p.price}}).filter(i=>i.q>0);if(!items.length){closeM();return}
 items.forEach(i=>{const p=byId(i.id);p.shelf-=i.q;let r=i.q;p.batches.filter(b=>b.qty>0).sort((a,b)=>a.exp-b.exp).forEach(b=>{const t=Math.min(r,b.qty);b.qty-=t;r-=t})});
 const sub=items.reduce((a,b)=>a+b.price*b.q,0),o={id:S.next++,customer:d.name||USERS.shopper.name,items,total:sub+(sub>=499?0:29),status:'placed',created:Date.now(),tl:{placed:Date.now()},picked:[],mine:1,slot:d.slot,addr:d.addr,pay:d.pay};
 S.orders.unshift(o);S.sales[S.sales.length-1]+=o.total;S.ordersToday++;log(`placed order #${o.id} · ${inr(o.total)}`);S.cart={};save();updCart();
 modal(`<div class="done"><div class="tick"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="m15 27 7 7 15-16"/></svg></div><h2>Order placed</h2><p><b>Order #${o.id}</b> · ${inr(o.total)} · ${esc(o.slot)}</p><p class="muted">The store team can see it right now. Switch to Employee to pick and pack it, and watch it move here.</p><div class="rowb"><button class="btn pri" data-act="track">Track my order</button><button class="btn" data-act="role" data-role="employee" data-v="orders">See it as Employee</button></div></div>`);confetti();
 if(view==='shop'){$('#grid').innerHTML=grid()}
}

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
function enter(r,v){swipe(()=>{role=r;view=v||NAV[r][0][0];if(view==='shelve')sortShelf();$('#login').hidden=true;$('#app').hidden=false;closeM();closeD();render(true);scrollTo(0,0)})}
function go(v){view=v;flash=null;if(v==='shelve')sortShelf();render(true);scrollTo({top:0,behavior:RM?'auto':'smooth'})}
function sortShelf(){shOrder=[...S.products].sort((a,b)=>a.shelf-b.shelf).map(p=>p.id)}
const A={
 login:e=>enter(e.dataset.role),role:e=>enter(e.dataset.role,e.dataset.v),go:e=>go(e.dataset.v),home:()=>go(NAV[role][0][0]),
 menu:()=>$('.menu')?.classList.toggle('on'),
 logout:()=>swipe(()=>{role=null;$('#app').hidden=true;closeM();closeD();showLogin();scrollTo(0,0)}),
 reset:()=>{S=seed();save();W.clear();C.clear();flash=null;toast('Demo data is back to the start');if(view==='shelve')sortShelf();render(true)},
 cat:e=>{S.cat=e.dataset.c;$$('.chip').forEach(c=>c.classList.toggle('on',c===e));$('#grid').innerHTML=grid()},
 toGrid:()=>$('#filters').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'}),
 open:e=>openP(e.dataset.id),
 add:e=>addCart(e.dataset.id,1,e.closest('.pcard')?.querySelector('.pimg svg,.pimg img')),
 pq:e=>{const p=byId($('[data-act=addq]').dataset.id);pq=Math.max(1,Math.min(p.shelf||1,pq+ +e.dataset.d));$('#pq').textContent=pq;const t=$('#pqt');if(t)t.textContent=inr(p.price*pq)},
 addq:e=>{if(addCart(e.dataset.id,pq,$('.pd-img svg,.pd-img img')))setTimeout(closeM,120)},
 cart:openD,closeD,close:closeM,checkout,
 cq:e=>{const id=e.dataset.id,p=byId(id),q=(S.cart[id]||0)+ +e.dataset.d;if(q>p.shelf){toast('That is all we have on the shelf');return}if(q<=0)delete S.cart[id];else S.cart[id]=q;save();updCart();$('#drawer').innerHTML=cartHTML()},
 track:()=>{closeM();flash=S.orders[0].id;go('myorders');flash=S.orders[0].id},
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
document.addEventListener('submit',e=>{e.preventDefault();({rform:receive,cform:placeOrder,pform:savePrice})[e.target.id]?.(e.target)});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='q'){S.q=t.value;$('#grid').innerHTML=grid()}if(t.id==='iq'){S.iq=t.value;$('#invb').innerHTML=invRows()}});
document.addEventListener('change',e=>{const t=e.target;
 if(t.id==='sort'){S.sort=t.value;$('#grid').innerHTML=grid()}
 if(t.id==='pid'){const p=byId(t.value);$('.newp').hidden=!!p;if(p){$('#wt').value=p.weight;$('#phprev').innerHTML=pic(p)}else $('#phprev').innerHTML=photo?`<img src="${photo}" alt="">`:ic('cam',34)}
 if(t.id==='ph'&&t.files[0])readImg(t.files[0],u=>{photo=u;$('#phprev').innerHTML=`<img src="${u}" alt="">`;$('.drop').classList.add('has')});
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeM();closeD();$('.menu.on')?.classList.remove('on')}});
let tl=null;
document.addEventListener('pointermove',e=>{
 document.documentElement.style.setProperty('--px',e.clientX+'px');document.documentElement.style.setProperty('--py',e.clientY+'px');
 if(RM||e.pointerType!=='mouse')return;const c=e.target.closest?.('.tilt');
 if(tl&&tl!==c){tl.style.removeProperty('--rx');tl.style.removeProperty('--ry')}tl=c;if(!c)return;
 const r=c.getBoundingClientRect(),fx=(e.clientX-r.left)/r.width,fy=(e.clientY-r.top)/r.height;
 c.style.setProperty('--ry',((fx-.5)*9).toFixed(2)+'deg');c.style.setProperty('--rx',((.5-fy)*9).toFixed(2)+'deg');c.style.setProperty('--mx',fx*100+'%');c.style.setProperty('--my',fy*100+'%');
},{passive:true});

/* ---------- boot ---------- */
const ld=$('#loader');let booted=0;
const boot=()=>{if(booted)return;booted=1;ld.classList.add('out');showLogin();setTimeout(()=>ld.remove(),1000)};
ld.addEventListener('click',boot);setTimeout(boot,RM?300:T.loaderMs);
T.onboot?.();
}
