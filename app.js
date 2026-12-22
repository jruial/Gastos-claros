/* Gastos Claros · v1.3 experimental. Almacenamiento independiente para pruebas; importación explícita de respaldos v1.2. */
(() => {
'use strict';
const KEY = 'gastos-claros-v13-pruebas'; // Exclusivo de v1.3; no lee ni modifica la v1.2.
const TODAY = new Date();
const todayIso = () => localDate(TODAY);
const CATEGORIES = {
  Vivienda:{ color:'#587ca2', bg:'#eaf1f9', icon:'home' },
  Alimentación:{ color:'#d58d45', bg:'#fff2e4', icon:'shopping' },
  Transporte:{ color:'#9578b6', bg:'#f1ebf9', icon:'car' },
  Ocio:{ color:'#d37d91', bg:'#faeaf0', icon:'coffee' },
  Salud:{ color:'#48a392', bg:'#e4f6f1', icon:'heart' },
  Compras:{ color:'#6e9da7', bg:'#eaf5f7', icon:'bag' },
  Seguros:{ color:'#8c9ba4', bg:'#edf2f5', icon:'shield' },
  Suscripciones:{ color:'#8095c7', bg:'#edf1fb', icon:'repeat' },
  Otros:{ color:'#80909b', bg:'#eff3f5', icon:'more' },
};
const catNames = Object.keys(CATEGORIES);
const iconPaths = {
  wallet:'<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 9h18M16 14h3"/>',
  home:'<path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-7h6v7"/>',
  shopping:'<path d="M3 6h2l2 11h12l2-8H6"/><circle cx="9" cy="21" r="1"/><circle cx="18" cy="21" r="1"/>',
  car:'<path d="m5 11 2-5h10l2 5M3 11h18v8H3zM7 19v2m10-2v2"/><path d="M7 15h.01M17 15h.01"/>',
  coffee:'<path d="M4 8h14v6a7 7 0 0 1-14 0zM18 9h2a2 2 0 0 1 0 4h-2M3 21h16"/>',
  heart:'<path d="M20.8 4.6a5 5 0 0 0-7.1 0L12 6.3l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 20l8.8-8.3a5 5 0 0 0 0-7.1z"/>',
  bag:'<path d="M4 8h16l-1 13H5L4 8zM9 9V6a3 3 0 0 1 6 0v3"/>',
  shield:'<path d="M12 2 4 5v6c0 5 3 8.7 8 11 5-2.3 8-6 8-11V5z"/><path d="m9 12 2 2 4-4"/>',
  repeat:'<path d="m17 2 4 4-4 4M21 6H6a3 3 0 0 0-3 3v2M7 22l-4-4 4-4M3 18h15a3 3 0 0 0 3-3v-2"/>',
  more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
  upload:'<path d="M12 18V6m-5 5 5-5 5 5M4 17v4h16v-4"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v5m10-5v5M3 10h18"/>',
  chevronLeft:'<path d="m15 18-6-6 6-6"/>',
  chevronRight:'<path d="m9 18 6-6-6-6"/>',
  trash:'<path d="M3 6h18m-2 0-1 15H6L5 6m3 0V4h8v2m-6 4v7m4-7v7"/>',
  edit:'<path d="m16 4 4 4L9 19l-5 1 1-5L16 4z"/>',
  trends:'<path d="M3 19h18M5 16V9m5 7V5m5 11v-6m5 6V3"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M4.9 4.9 7 7m10 10 2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>',
  close:'<path d="M6 6l12 12M18 6 6 18"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  info:'<circle cx="12" cy="12" r="10"/><path d="M12 11v6m0-10v.5"/>',
  file:'<path d="M6 2h8l4 4v16H6zM14 2v5h5M9 12h6m-6 4h6"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  arrowDown:'<path d="M12 3v18m-6-6 6 6 6-6"/>',
  arrowUp:'<path d="M12 21V3m-6 6 6-6 6 6"/>',
  arrowRight:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
  filter:'<path d="M4 5h16l-6 7v6l-4 2v-8z"/>',
};
const ico = (key,size=18) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[key]||iconPaths.more}</svg>`;
const h = v => String(v == null ? '' : v).replace(/[&<>"']/g, a => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a]));
function localDate(d){const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),day=String(d.getDate()).padStart(2,'0');return `${y}-${m}-${day}`;}
function dateFor(m,day){const d=new Date(m+'-01T12:00:00');d.setDate(Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return localDate(d);}
function shiftMonth(ym, delta){const [y,m]=ym.split('-').map(Number);return localDate(new Date(y,m-1+delta,1)).slice(0,7);}
const ymNow=todayIso().slice(0,7);
const monthName = ym => new Date(`${ym}-01T12:00:00`).toLocaleDateString('es-ES',{month:'long',year:'numeric'});
const shortMonth = ym => new Date(`${ym}-01T12:00:00`).toLocaleDateString('es-ES',{month:'short'}).replace('.','');
const eur = n => new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR',minimumFractionDigits:2,maximumFractionDigits:2}).format(n||0);
const moneyShort = n => new Intl.NumberFormat('es-ES',{maximumFractionDigits:0}).format(n||0)+' €';
const pct = n => new Intl.NumberFormat('es-ES',{maximumFractionDigits:1}).format(n)+' %';
const parseMoney = x => {let s=String(x||'').trim().replace(/[€\s\u00a0]/g,'').replace(/[−–]/g,'-');if(!s)return NaN;if(s.includes(',')&&s.includes('.')) {s=s.lastIndexOf(',')>s.lastIndexOf('.')?s.replace(/\./g,'').replace(',','.'):s.replace(/,/g,'');}else if(s.includes(',')) s=s.replace(/\./g,'').replace(',','.');else if(/^[-+]?\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');return Number(s);};
const round2 = n => Math.round((n+Number.EPSILON)*100)/100;
const uid = () => 't'+Date.now().toString(36)+Math.random().toString(36).slice(2,9);
function categoryFor(desc){const s=String(desc).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const rules=[['Vivienda',/hipoteca|alquiler|comunidad|iberdrola|energia|electricidad|agua|gas natural|naturgy|endesa|edp|impuesto bienes|ibi|internet casa/],['Alimentación',/mercadona|alimerka|lidl|aldi|carrefour|eroski|alcampo|dia supermercado|supermercado|fruteria|carniceria|pescaderia|alimentacion|panaderia/],['Transporte',/repsol|cepsa|moeve|gasolina|gasolinera|estacion de servicio|shell|combustible|parking|aparcamiento|peaje|renfe|autobus|uber|cabify|taller|itv/],['Ocio',/bar |restaurante|cafe|cafeteria|cena|comida fuera|cerveceria|cine|concierto|entrada|hotel|viaje|vacaciones|copas/],['Salud',/farmacia|dentista|hospital|clinica|medico|fisio|salud/],['Compras',/amazon|decathlon|zara|primark|ikea|ropa|calzado|electronica|mediamarkt/],['Seguros',/seguro|mutua|mapfre|axa|allianz/],['Suscripciones',/netflix|spotify|prime video|hbo|disney|suscripcion|icloud|youtube premium|apple music/]];
 return rules.find(([,regex])=>regex.test(s))?.[0] || 'Otros';}
function createDemo(){const data=[];const descs=[['Hipoteca','Vivienda',542],['Compra supermercado','Alimentación',255],['Repostaje','Transporte',65],['Restaurantes y ocio','Ocio',140],['Compra semanal','Alimentación',125],['Gastos varios','Otros',90],['Gimnasio y deporte','Salud',45]];
 for(let i=-6;i<=0;i++){const m=shiftMonth(ymNow,i),k=i+6;data.push({id:uid(),date:dateFor(m,1),desc:'Nómina · ejemplo',amount:2800,type:'income',category:'',source:'demo'});descs.forEach(([desc,category,amt],j)=>data.push({id:uid(),date:dateFor(m,Math.min(4+j*3,25)),desc,amount:round2(amt*(.85+((k+j*3)%7)*.052)),type:'expense',category,source:'demo'})); if(k%2===0)data.push({id:uid(),date:dateFor(m,24),desc:'Seguro · ejemplo',amount:125,type:'expense',category:'Seguros',source:'demo'});}
 return data;}
let state={real:[],pending:[],demo:true,year:TODAY.getFullYear()};
try{const stored=JSON.parse(localStorage.getItem(KEY));if(stored&&Array.isArray(stored.real)){state={...state,...stored,real:stored.real.filter(validTx),pending:Array.isArray(stored.pending)?stored.pending.filter(validProposal):[]};}}catch(e){console.warn('No se pudo leer almacenamiento local',e);}
const demoData=createDemo();
let reviewingId=null;
let view='inicio', month=ymNow, search='', filterType='all', selectedImport=null, modalType='expense', editingId=null, modalCsvRows=null;
const app=document.getElementById('app');
function save(){try{localStorage.setItem(KEY,JSON.stringify({real:state.real,pending:state.pending,demo:state.demo,year:state.year}));return true;}catch(e){toast('No se pudo guardar. Exporta una copia: puede faltar espacio o permiso.',true);return false;}}
function validTx(tx){return tx&&typeof tx.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(tx.date)&&Number.isFinite(Number(tx.amount))&&tx.amount>=0&&['expense','income','transfer','investment'].includes(tx.type)&&typeof tx.desc==='string';}
function validProposal(tx){return validTx(tx)&&typeof tx.id==='string'&&tx.type==='expense'&&tx.amount>0&&isValidDate(tx.date)&&catNames.includes(tx.category)&&['simulated','apple-pay'].includes(tx.source);}
function txs(){return state.demo?demoData:state.real;}
function sorted(a){return [...a].sort((a,b)=>b.date.localeCompare(a.date)||String(b.id).localeCompare(String(a.id)));}
function ofMonth(m){return txs().filter(t=>t.date.slice(0,7)===m);}
function stats(arr){
  let income=0,expense=0,invested=0;
  for(const t of arr){
    if(t.type==='income')income+=t.amount;
    else if(t.type==='expense')expense+=t.amount;
    else if(t.type==='investment')invested+=t.amount;
  }
  // Traspasos ordinarios entre cuentas propias no son gasto ni inversión.
  return {income:round2(income),expense:round2(expense),
    saving:round2(income-expense), invested:round2(invested),
    outflow:round2(expense+invested), liquidity:round2(income-expense-invested)};
}
function categoryStats(arr){const out={};arr.filter(t=>t.type==='expense').forEach(t=>out[t.category||'Otros']=(out[t.category||'Otros']||0)+t.amount);return Object.entries(out).sort((a,b)=>b[1]-a[1]);}
function banner(){return state.demo?`<div class="demo"><span><strong>Vista de demostración.</strong> Todos los importes son ficticios; tus datos reales están separados.</span><button type="button" class="btn" data-action="start">Usar mis datos</button></div>`:'';}
function navBtn(label,key,ic){return `<button class="navbtn ${view===key?'active':''}" type="button" data-action="view" data-view="${key}">${ico(ic,18)}<span>${label}</span></button>`;}
function mobBtn(label,key,ic){return `<button type="button" class="${view===key?'active':''}" data-action="view" data-view="${key}">${ico(ic,22)}<span>${label}</span></button>`;}
function layout(content){app.innerHTML=`<div class="shell"><aside class="sidebar"><div class="brand"><div class="brandmark">${ico('wallet',24)}</div><div><div class="brandname">Gastos Claros</div><div class="brandsub">v1.3 · Entorno de pruebas</div></div></div><nav class="nav" aria-label="Navegación">${navBtn('Resumen','inicio','home')}${navBtn('Movimientos','movimientos','wallet')}${navBtn('Evolución','evolucion','trends')}${navBtn('Ajustes','ajustes','settings')}</nav><div class="sidebarfoot"><div class="safe">${ico('lock',13)} Datos en este dispositivo</div>Exporta una copia de seguridad periódicamente.</div></aside><main class="main">${content}<footer class="footer">Gastos Claros · v1.3 experimental · Datos locales · Sin conexión bancaria</footer></main><nav class="mobile-nav" aria-label="Navegación inferior">${mobBtn('Inicio','inicio','home')}${mobBtn('Gastos','movimientos','wallet')}${mobBtn('Evolución','evolucion','trends')}${mobBtn('Ajustes','ajustes','settings')}</nav></div>`;}
function top(title,sub,showAdd=true){return `<div class="topline"><div><div class="eyebrow">CONTROL FINANCIERO PERSONAL</div><h1>${title}</h1><p class="subtitle">${sub}</p></div><div class="actions">${view==='inicio'?`<button type="button" class="btn import-home" data-action="import">${ico('upload',16)} Importar CSV</button>`:''}${showAdd?`<button type="button" class="btn primary" data-action="add">${ico('plus',18)} Añadir gasto</button>`:''}</div></div>`;}
function period(){return `<div class="periodbar"><span class="periodlabel">${h(cap(monthName(month)))}</span><div class="periodchoice"><button type="button" aria-label="Mes anterior" data-action="prev">${ico('chevronLeft',16)}</button><button type="button" aria-label="Mes siguiente" data-action="next">${ico('chevronRight',16)}</button></div></div>`;}
function cap(s){return s.slice(0,1).toUpperCase()+s.slice(1);}
function comparison(curr,prev){if(!prev)return 'Sin datos del mes anterior';let diff=curr-prev;if(Math.abs(diff)<.01)return 'Igual que el mes anterior';return `${diff>0?'+':'−'}${eur(Math.abs(diff))} frente al mes anterior`;}
function metric(label,value,extra,klass='',dark=false){return `<article class="card metric ${dark?'metricdark':''}"><div class="metriclabel">${label}</div><div class="metricvalue ${klass}">${eur(value)}</div><div class="metricmeta">${extra}</div></article>`;}
function sixMonths(){return Array.from({length:6},(_,i)=>shiftMonth(month,i-5));}
function chartSix(){
  const months=sixMonths(),ss=months.map(m=>stats(ofMonth(m)));
  const scale=Math.max(1,...ss.map(a=>Math.max(a.expense,a.income)));
  return `<div class="chartbars" role="img" aria-label="Gráfico de gastos de consumo en rojo e ingresos en azul de los últimos seis meses">${ss.map((a,i)=>`<div class="bargroup"><div class="bar spent" style="--h:${(a.expense/scale*100).toFixed(1)}%" data-tooltip="${h(months[i])}: gastos ${h(eur(a.expense))}" title="Gastos: ${h(eur(a.expense))}"></div><div class="bar income" style="--h:${(a.income/scale*100).toFixed(1)}%" data-tooltip="${h(months[i])}: ingresos ${h(eur(a.income))}" title="Ingresos: ${h(eur(a.income))}"></div></div>`).join('')}</div><div class="barlabels">${months.map(m=>`<span>${h(cap(shortMonth(m)))}</span>`).join('')}</div>`;
}
function catMarkup(entries){const total=entries.reduce((s,[,v])=>s+v,0);if(!entries.length)return `<div class="empty">${ico('wallet',26)}<strong>Sin gastos este mes</strong><span>Registra un movimiento para ver dónde se va tu dinero.</span></div>`;return `<div class="categories">${entries.slice(0,6).map(([name,amount])=>{const c=CATEGORIES[name]||CATEGORIES.Otros;return `<div class="category"><div class="cat-ico" style="--catbg:${c.bg};--catcolor:${c.color}">${ico(c.icon,18)}</div><div class="cat-body"><div class="catline"><span class="catname">${h(name)}</span><span class="catvalue">${eur(amount)}</span></div><div class="progress"><span style="--w:${total?amount/total*100:0}%;--c:${c.color}"></span></div></div></div>`;}).join('')}</div>`;}
function liquidityDonut(monthRows){
  const s=stats(monthRows);
  const entries=categoryStats(monthRows).map(([name,amount])=>({
    name,amount,color:(CATEGORIES[name]||CATEGORIES.Otros).color
  }));
  if(s.invested>0)entries.push({name:'Inversiones',amount:s.invested,color:'#0b938c'});
  entries.sort((a,b)=>b.amount-a.amount);
  const total=s.outflow;
  if(total<=0)return `<div class="empty">${ico('wallet',26)}<strong>Sin salidas de dinero</strong><span>Añade gastos o inversiones para ver su distribución.</span></div>`;
  let progress=0;
  const parts=entries.map((e,i)=>{
    const start=progress;
    progress=i===entries.length-1?100:progress+e.amount/total*100;
    return `${e.color} ${start.toFixed(3)}% ${progress.toFixed(3)}%`;
  });
  const legend=entries.map(e=>{
    const share=total?e.amount/total*100:0;
    return `<li class="donut-entry"><span class="donut-marker" style="background:${e.color}"></span><span class="donut-label">${h(e.name)}</span><span class="donut-share">${pct(share)}</span><strong>${eur(e.amount)}</strong></li>`;
  }).join('');
  return `<div class="donut-layout"><div class="donut-wrap"><div class="donut" role="img" aria-label="Distribución de ${h(eur(total))} en ${entries.length} categorías" style="background:conic-gradient(${parts.join(',')})"><div class="donut-hole"><span>Salidas del mes</span><strong>${eur(total)}</strong></div></div></div><ul class="donut-legend">${legend}</ul></div><p class="donut-note">Las inversiones reducen la liquidez disponible, pero no son gasto de consumo.</p>`;
}
function txHtml(t){const isOut=t.type==='expense'||t.type==='investment';const cat=t.type==='expense'?t.category:t.type==='income'?'Ingreso':t.type==='investment'?'Inversión':'Transferencia';const c=CATEGORIES[t.category]||CATEGORIES.Otros;return `<div class="tx"><div class="cat-ico" style="--catbg:${isOut?c.bg:'#e7f6ef'};--catcolor:${isOut?c.color:'#15896f'}">${ico(t.type==='income'?'arrowDown':t.type==='expense'?c.icon:t.type==='investment'?'trends':'repeat',18)}</div><div class="txmain"><div class="txname">${h(t.desc)}</div><div class="txsub">${h(new Date(t.date+'T12:00:00').toLocaleDateString('es-ES',{day:'numeric',month:'short'}))} · ${h(cat||'Otros')} ${t.source==='bank'?'· Banco':t.source==='simulated'?'· Simulado':t.source==='apple-pay'?'· Apple Pay':''}</div></div><div class="txamount ${t.type==='income'?'positive':''}">${t.type==='income'?'+':isOut?'−':''}${eur(t.amount)}</div>${state.demo?'':`<div class="txactions"><button class="txmenu" aria-label="Editar movimiento" data-action="edit" data-id="${h(t.id)}">${ico('edit',15)}</button></div>`}</div>`;}
function renderHome(){
  const s=stats(ofMonth(month)),p=stats(ofMonth(shiftMonth(month,-1))),cats=categoryStats(ofMonth(month)),recent=sorted(ofMonth(month)).slice(0,5);
  layout(`${top('Tu dinero, claro','Tus gastos y tu liquidez, sin complicaciones.')}${banner()}${period()}
  <div class="overview">
    ${metric('Gastos de consumo',s.expense,comparison(s.expense,p.expense),'',true)}
    ${metric('Ingresos',s.income,'Dinero registrado este mes')}
    ${metric('Invertido',s.invested,'Salidas destinadas a inversión')}
    ${metric('Liquidez libre',s.liquidity,s.income?'Ingresos − gastos − inversiones':'Resultado parcial: registra tus ingresos',s.liquidity>=0?'positive':'negative')}
  </div>
  <form class="quick" id="quickForm"><label class="quickfield">${ico('plus',18)}<input name="quick" autocomplete="off" aria-label="Registro rápido de gasto" placeholder="Ej.: Mercadona 37,50" required /></label><button class="btn teal" type="submit">Añadir</button></form>
  ${renderPending()}
  <div class="grid2">
    <section class="card cardpad"><div class="cardtitle"><div><h2>Evolución mensual</h2><p class="carddesc">Últimos seis meses · gastos e ingresos</p></div><div class="legend"><span><i class="dot" style="background:#c45462"></i>Gastos</span><span><i class="dot" style="background:#3f79bb"></i>Ingresos</span></div></div>${chartSix()}</section>
    <section class="card cardpad"><div class="cardtitle"><div><h2>¿A dónde va tu dinero?</h2><p class="carddesc">Distribución mensual de las salidas de liquidez</p></div><span class="pill">${cats.length+(s.invested>0?1:0)} conceptos</span></div>${liquidityDonut(ofMonth(month))}</section>
  </div>
  <section class="card cardpad"><div class="sectionline"><h2>Últimos movimientos</h2><button class="linkbtn" type="button" data-action="view" data-view="movimientos">Ver todos ${ico('arrowRight',13)}</button></div>${recent.length?`<div class="tlist">${recent.map(txHtml).join('')}</div>`:`<div class="empty">${ico('wallet',26)}<strong>Todavía sin movimientos</strong><span>Añade tu primer gasto para empezar.</span></div>`}</section>`);
}
function renderMovements(){
  const arr=sorted(ofMonth(month)).filter(t=>(filterType==='all'||t.type===filterType)&&`${t.desc} ${t.category}`.toLowerCase().includes(search.toLowerCase()));
  const s=stats(ofMonth(month));
  layout(`${top('Movimientos','Tus gastos e inversiones, fáciles de encontrar.')}${banner()}${period()}
    <section class="card cardpad"><div class="sectionline"><div><h2>${arr.length} movimientos</h2><p class="carddesc">Gastos ${eur(s.expense)} · inversiones ${eur(s.invested)} · ingresos ${eur(s.income)}</p></div><button class="btn small" data-action="import" type="button">${ico('upload',16)} Importar CSV</button></div>
    <div class="filters"><input id="txSearch" class="input" type="search" placeholder="Buscar por concepto o categoría" value="${h(search)}"/><select class="select" id="txFilter" aria-label="Filtrar movimientos"><option value="all" ${filterType==='all'?'selected':''}>Todos los tipos</option><option value="expense" ${filterType==='expense'?'selected':''}>Gastos</option><option value="income" ${filterType==='income'?'selected':''}>Ingresos</option><option value="investment" ${filterType==='investment'?'selected':''}>Aportaciones a inversión</option><option value="transfer" ${filterType==='transfer'?'selected':''}>Transferencias</option></select></div>
    ${arr.length?`<div class="tlist fulltransactions">${arr.map(txHtml).join('')}</div>`:`<div class="empty">${ico('search',25)}<strong>No hay movimientos que mostrar</strong><span>Prueba con otro mes o cambia el filtro.</span></div>`}</section>`);
}
// Gráfico anual lineal: solo representa meses con movimientos; los meses vacíos no son ceros.
function annualLineChart(months,ss){
  const hasData=months.map(m=>ofMonth(m).length>0);
  const lastMonth=hasData.lastIndexOf(true);
  const maxValue=Math.max(1,...ss.map((a,i)=>hasData[i]?Math.max(a.expense,a.income):0));
  const scale=Math.pow(10,Math.floor(Math.log10(maxValue)));
  const top=Math.ceil(maxValue/(scale/4))*(scale/4);
  const W=820,H=286,L=62,R=18,T=22,B=58,plotW=W-L-R,plotH=H-T-B;
  const x=i=>L+i*plotW/11;
  const y=n=>T+plotH*(1-n/top);
  const fmt=n=>new Intl.NumberFormat('es-ES',{maximumFractionDigits:0}).format(n)+' €';
  const grid=Array.from({length:5},(_,i)=>{
    const value=top*i/4, yy=y(value);
    return `<line x1="${L}" y1="${yy}" x2="${W-R}" y2="${yy}" stroke="#e8edf1" stroke-dasharray="${i===0?'0':'4 5'}"/><text x="${L-11}" y="${yy+4}" text-anchor="end" fill="#8293a2" font-size="12">${h(fmt(value))}</text>`;
  }).join('');
  const years=months.map((m,i)=>`<text x="${x(i)}" y="${H-20}" font-size="12" fill="${hasData[i]?'#596d7d':'#a8b3bd'}" text-anchor="middle">${h(cap(shortMonth(m)))}</text>`).join('');
  const series=(key,color,label)=>{
    const chunks=[];let current=[];
    ss.forEach((a,i)=>{
      if(hasData[i])current.push(`${x(i).toFixed(2)},${y(a[key]).toFixed(2)}`);
      else if(current.length){chunks.push(current);current=[];}
    });
    if(current.length)chunks.push(current);
    const paths=chunks.filter(c=>c.length>1).map(c=>`<polyline points="${c.join(' ')}" fill="none" stroke="${color}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
    const dots=ss.map((a,i)=>hasData[i]?`<circle cx="${x(i)}" cy="${y(a[key])}" r="5" stroke="white" stroke-width="2" fill="${color}"><title>${h(cap(monthName(months[i])))}: ${label} ${h(eur(a[key]))}</title></circle>`:'').join('');
    return paths+dots;
  };
  const markers=ss.map((a,i)=>hasData[i]?`<circle cx="${x(i)}" cy="${y(a.expense)}" r="17" fill="transparent" stroke="transparent"><title>${h(cap(monthName(months[i])))}: gastos ${h(eur(a.expense))}; ingresos ${h(eur(a.income))}</title></circle>`:'').join('');
  const nav=months.map((m,i)=>hasData[i]?`<button class="timeline-month" data-action="chooseMonth" data-month="${m}" type="button" title="Ver ${h(cap(monthName(m)))}"><strong>${h(cap(shortMonth(m)))}</strong><span class="timeline-expense">${eur(ss[i].expense)}</span><span class="timeline-income">${eur(ss[i].income)}</span></button>`:'').join('');
  if(!hasData.some(Boolean))return `<div class="empty">${ico('trends',26)}<strong>Sin movimientos registrados</strong><span>Al registrar ingresos y gastos aparecerán aquí las líneas de evolución.</span></div>`;
  return `<div class="linechart-scroll" data-last-month="${lastMonth}" role="region" aria-label="Evolución mensual de gastos e ingresos. Desliza horizontalmente para ver todos los meses." tabindex="0"><svg class="linechart" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Línea roja: gastos de consumo. Línea azul: ingresos. Meses sin registros se muestran sin datos.">
  ${grid}${years}${series('expense','#c45462','gastos')}${series('income','#3f79bb','ingresos')}${markers}
  </svg></div><p class="smallnote timeline-note">Rojo: gastos de consumo · Azul: ingresos. Los meses sin registros quedan sin línea; las inversiones no se cuentan como gasto.</p><details class="linechart-detail"><summary>Ver importes por mes</summary><div class="timeline-months">${nav}</div></details>`;
}
function renderTrends(){
 const year=state.year,yearMonths=Array.from({length:12},(_,i)=>`${year}-${String(i+1).padStart(2,'0')}`);
 const ss=yearMonths.map(m=>stats(ofMonth(m))),spent=ss.reduce((s,x)=>s+x.expense,0),earned=ss.reduce((s,x)=>s+x.income,0),invested=ss.reduce((s,x)=>s+x.invested,0);
 const active=ss.map((x,i)=>({month:yearMonths[i],value:x.expense})).filter(v=>ofMonth(v.month).length>0),avg=active.length?spent/active.length:0,maxM=active.slice().sort((a,b)=>b.value-a.value)[0],minM=active.slice().sort((a,b)=>a.value-b.value)[0];
 layout(`${top('Evolución de gastos','Compara meses y descubre patrones con el paso del tiempo.')}${banner()}
 <div class="periodbar"><div><span class="periodlabel">Año ${year}</span><p class="carddesc">${active.length} meses con movimientos</p></div><div class="periodchoice"><button aria-label="Año anterior" data-action="prevYear">${ico('chevronLeft')}</button><button aria-label="Año siguiente" data-action="nextYear">${ico('chevronRight')}</button></div></div>
 <div class="trendstats">
 <div class="card statcard"><span>Gasto de consumo acumulado</span><strong>${eur(spent)}</strong><p class="smallnote">En ${active.length} meses registrados</p></div>
 <div class="card statcard"><span>Media de gasto por mes</span><strong>${eur(avg)}</strong><p class="smallnote">No incluye meses vacíos</p></div>
 <div class="card statcard"><span>Inversiones acumuladas</span><strong>${eur(invested)}</strong><p class="smallnote">Salidas de liquidez, no consumo</p></div>
 <div class="card statcard"><span>Liquidez libre acumulada</span><strong class="${earned-spent-invested>=0?'positive':'negative'}">${eur(earned-spent-invested)}</strong><p class="smallnote">Ingresos − gastos − inversiones; sin transferencias</p></div>
 </div>
 <section class="card cardpad" style="margin-bottom:17px"><div class="cardtitle"><div><h2>Ingresos y gastos por mes</h2><p class="carddesc">Histórico anual con líneas. Compara cómo evolucionan ambos importes a lo largo del tiempo.</p></div><span class="pill">${year}</span></div><div class="legend chart-legend"><span><i class="dot" style="background:#c45462"></i>Gastos</span><span><i class="dot" style="background:#3f79bb"></i>Ingresos</span></div>${annualLineChart(yearMonths,ss)}</section>
 <div class="grid2"><section class="card cardpad"><h2 class="subheading">Meses destacados · consumo</h2>${active.length?`<div class="category"><div class="cat-ico" style="--catbg:#faeaf0;--catcolor:#bd647c">${ico('arrowUp',18)}</div><div class="cat-body"><div class="catline"><strong>Mayor gasto · ${cap(monthName(maxM.month))}</strong><strong>${eur(maxM.value)}</strong></div><p class="smallnote">Mes con mayor consumo</p></div></div><div class="category" style="margin-top:21px"><div class="cat-ico" style="--catbg:#e4f6f1;--catcolor:#288f78">${ico('arrowDown',18)}</div><div class="cat-body"><div class="catline"><strong>Menor gasto · ${cap(monthName(minM.month))}</strong><strong>${eur(minM.value)}</strong></div><p class="smallnote">Entre los meses con movimientos</p></div></div>`:'<div class="empty">No hay registros de este año</div>'}</section><section class="card cardpad"><h2 class="subheading">Categorías de consumo del año</h2>${catMarkup(categoryStats(txs().filter(t=>t.date.startsWith(String(year)))))}</section></div>`);
 // En pantallas estrechas, muestra los últimos meses registrados sin ocultar el histórico anterior.
 const chart=document.querySelector('.linechart-scroll');
 if(chart && chart.scrollWidth>chart.clientWidth){
   const last=Number(chart.dataset.lastMonth);
   const x=62+(last*740/11);
   chart.scrollLeft=Math.max(0, (x/820)*chart.scrollWidth-chart.clientWidth*.73);
 }
}
function duplicateMatch(candidate, saved=state.real){
 const normalized=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
 const comparable=x=>x.type===candidate.type&&Math.abs(x.amount-candidate.amount)<.01;
 if(saved.some(x=>comparable(x)&&x.date===candidate.date&&normalized(x.desc)===normalized(candidate.desc)))return 'exact';
 if(saved.some(x=>comparable(x)&&Math.abs((new Date(candidate.date+'T12:00:00')-new Date(x.date+'T12:00:00'))/86400000)<=2))return 'possible';
 return 'none';
}
function renderPending(){
 if(!state.pending.length)return `<section class="card cardpad settinggroup"><div class="sectionline"><div><h2>Gastos inteligentes</h2><p class="carddesc">Importa un aviso de Atajos para revisarlo.</p></div><button class="btn small" data-action="walletInput">Recibir gasto</button></div></section>`;
 return `<section class="card cardpad settinggroup"><div class="sectionline"><h2>Gastos pendientes de confirmar</h2><span class="pill">${state.pending.length}</span></div><p>Revisa y confirma cada propuesta antes de incluirla en tus movimientos.</p><div class="tlist">${state.pending.map(p=>{const match=duplicateMatch(p);return `<div class="proposal"><div><strong>${h(p.desc)} · ${eur(p.amount)}</strong><div class="txsub">${h(p.date)} · ${h(p.category)} · ${p.source==='simulated'?'Apple Pay (simulado)':'Apple Pay'}</div>${match!=='none'?'<div class="smallnote">Posible duplicado: revisa tus movimientos.</div>':''}</div><div class="proposal-actions"><button class="btn small primary" data-action="reviewProposal" data-id="${h(p.id)}">Revisar</button><button class="btn small" data-action="discardProposal" data-id="${h(p.id)}">Descartar</button></div></div>`;}).join('')}</div></section>`;
}
function queueProposal(proposal){
 const repeated=state.pending.some(p=>duplicateMatch(proposal,[p])==='exact');
 if(repeated){toast('Ya existe una propuesta igual pendiente.',true);return false;}
 if(proposal.source==='apple-pay'&&duplicateMatch(proposal)==='exact'){toast('Ya existe un movimiento idéntico registrado.',true);return false;}
 const previous=state.pending;
 state.pending=[...previous,proposal];
 if(!save()){state.pending=previous;return false;}
 view='inicio';closeModal();render();toast('Propuesta pendiente de revisar');return true;
}
function parseWalletInput(text){
 if(typeof text!=='string'||text.length>16000)throw Error('El aviso es demasiado largo.');
 let payload;
 try{payload=JSON.parse(text);}catch(e){throw Error('El aviso debe contener un objeto JSON válido.');}
 if(!payload||typeof payload!=='object'||Array.isArray(payload))throw Error('Formato de aviso no válido.');
 const desc=typeof payload.merchant==='string'?payload.merchant.trim():'';
 const date=typeof payload.date==='string'?payload.date:'';
 const currency=typeof payload.currency==='string'?payload.currency.trim().toUpperCase():'';
 const amount=typeof payload.amount==='number'?payload.amount:typeof payload.amount==='string'?parseMoney(payload.amount):NaN;
 if(!desc||desc.length>160||!isValidDate(date)||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(amount)||!Number.isFinite(round2(amount))||round2(amount)<=0||currency!=='EUR')throw Error('Revisa comercio, importe positivo, fecha AAAA-MM-DD y moneda EUR.');
 return {id:uid(),desc,date,amount:round2(amount),type:'expense',category:categoryFor(desc),source:'apple-pay'};
}
function receiveWalletInput(text){
 try{return queueProposal(parseWalletInput(text));}catch(e){toast(e.message,true);return false;}
}
function walletDialog(){
 const modal=`<div class="overlay" id="overlay"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="dialogtitle"><div class="modalhead"><div><h2 id="dialogtitle">Recibir gasto de Apple Pay</h2><p>Pega el aviso preparado por Atajos o abre su archivo JSON local. Revisa el gasto antes de guardarlo.</p></div><button class="iconbtn" data-action="close" aria-label="Cerrar">${ico('close')}</button></div><form id="walletForm"><div class="field"><label for="walletText">Aviso JSON de Atajos</label><textarea class="input" id="walletText" name="walletText" rows="5" maxlength="16000" required placeholder='{"merchant":"Mercadona","amount":37.50,"currency":"EUR","date":"2026-12-21"}'></textarea></div><div class="modalfoot"><button type="button" class="btn" data-action="walletFile">Abrir archivo JSON</button><button type="submit" class="btn primary">Preparar propuesta</button></div></form></section></div>`;
 document.body.insertAdjacentHTML('beforeend',modal);
}
function simulateProposal(){
 if(!confirm('¿Crear una propuesta ficticia de Apple Pay? Utiliza esta prueba en un navegador de pruebas.'))return;
 const date=localDate(new Date()), desc='Mercadona', amount=37.50;
 const proposal={id:uid(),date,desc,amount,type:'expense',category:categoryFor(desc),source:'simulated'};
 queueProposal(proposal);
}
function discardProposal(id){
 if(!state.pending.some(p=>p.id===id)||!confirm('¿Descartar esta propuesta?'))return;
 const previous=state.pending;
 state.pending=previous.filter(p=>p.id!==id);
 if(!save()){state.pending=previous;return;}
 render();toast('Propuesta descartada');
}
function renderSettings(){layout(`${top('Ajustes y datos','Tu información permanece bajo tu control.',false)}${banner()}<section class="card cardpad settinggroup"><h2>Gastos inteligentes (prueba)</h2><p>Recibe un aviso preparado por Atajos o simula un pago. Utiliza datos ficticios en el entorno de pruebas.</p><div class="settingbuttons"><button class="btn primary" data-action="walletInput">Recibir gasto de Apple Pay</button><button class="btn" data-action="simulateProposal">Simular pago de Apple Pay</button></div></section><section class="card cardpad settinggroup"><h2>Importar y exportar</h2><p>La importación bancaria admite archivos CSV con fecha, concepto e importe. Puedes revisar coincidencias antes de incorporar movimientos.</p><div class="settingbuttons"><button class="btn primary" type="button" data-action="import">${ico('upload',17)} Importar movimientos CSV</button><button class="btn" type="button" data-action="exportCsv">${ico('download',17)} Exportar CSV</button><button class="btn" type="button" data-action="backup">${ico('download',17)} Copia de seguridad JSON</button><button class="btn" type="button" data-action="restore">${ico('file',17)} Restaurar JSON</button></div></section><section class="card cardpad settinggroup"><h2>Privacidad y seguridad</h2><p>Los datos se guardan en el almacenamiento local de este navegador, sin enviarse a ningún servidor. No se sincronizan entre dispositivos y pueden perderse si se borra el almacenamiento del navegador o se elimina la aplicación. Haz copias de seguridad periódicamente. No uses esta versión como único archivo de tus cuentas.</p><div class="settingbuttons"><button class="btn danger" type="button" data-action="clear">${ico('trash',16)} Borrar mis datos reales</button>${state.demo?'':`<button class="btn" type="button" data-action="demo">${ico('info',16)} Ver demostración</button>`}</div></section><section class="card cardpad settinggroup"><h2>Qué incluye esta versión</h2><p>Registro rápido y manual, categorías, historial, comparativa mensual y anual, importación bancaria CSV con revisión de posibles duplicados y exportación de datos. Las aportaciones a inversión se muestran como salidas de liquidez separadas del consumo; la rentabilidad de las inversiones y las recompensas de Trade Republic y Waylet quedarán para futuras versiones.</p><div class="well">${ico('info',16)} La «liquidez libre» se calcula como ingresos menos gastos de consumo e inversiones: no equivale necesariamente al saldo bancario porque excluye saldos iniciales, transferencias y meses incompletos.</div></section>`);}
function render(){({inicio:renderHome,movimientos:renderMovements,evolucion:renderTrends,ajustes:renderSettings}[view]||renderHome)();}
function toast(msg,error=false){const t=document.getElementById('toast');t.textContent=msg;t.hidden=false;t.className='toast'+(error?' err':'');clearTimeout(toast.timer);toast.timer=setTimeout(()=>{t.hidden=true;},4300);}
function setRealMode(){state.demo=false;save();render();}
function inputModal(existing=null,proposal=null){reviewingId=proposal?.id||null;if(state.demo&&!proposal){state.demo=false;save();}editingId=existing?.id||null;modalType=(existing||proposal)?.type||'expense';const tx=existing||proposal||{desc:'',amount:'',date:todayIso(),category:'Otros',type:'expense'};
 const modal=`<div class="overlay" id="overlay"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="dialogtitle"><div class="modalhead"><div><h2 id="dialogtitle">${proposal?proposal.source==='simulated'?'Confirmar gasto simulado':'Confirmar gasto de Apple Pay':existing?'Editar movimiento':'Nuevo movimiento'}</h2><p>${proposal?proposal.source==='simulated'?'Revisa los datos ficticios antes de guardarlos en tus movimientos.':'Comprueba los datos del pago antes de guardarlo.':'Registra un gasto, ingreso o movimiento entre cuentas.'}</p></div><button class="iconbtn" aria-label="Cerrar" data-action="close">${ico('close')}</button></div><div class="typechoice" id="typeChoice">${[['expense','Gasto'],['income','Ingreso'],['investment','Inversión'],['transfer','Traspaso']].map(([type,label])=>`<button type="button" data-action="changeType" data-type="${type}" class="${modalType===type?'active':''}">${label}</button>`).join('')}</div><form id="txForm"><div class="formgrid"><div class="field span2"><label for="txdesc">Concepto</label><input class="input" id="txdesc" name="desc" maxlength="160" required placeholder="Ej.: compra Mercadona" value="${h(tx.desc)}" /></div><div class="field"><label for="txamount">Importe (€)</label><input class="input" id="txamount" name="amount" inputmode="decimal" required placeholder="Ej.: 37,50" value="${tx.amount||''}" /></div><div class="field"><label for="txdate">Fecha</label><input class="input" id="txdate" name="date" type="date" required value="${h(tx.date)}" /></div><div class="field span2" id="categoryHolder"><label for="txcategory">Categoría</label><select class="select" id="txcategory" name="category">${catNames.map(c=>`<option value="${h(c)}" ${c===(tx.category||'Otros')?'selected':''}>${h(c)}</option>`).join('')}</select></div></div><div class="modalfoot">${existing?`<button type="button" class="btn danger" data-action="delete" data-id="${h(existing.id)}">${ico('trash',15)} Eliminar</button>`:''}<div class="right"><button class="btn" type="button" data-action="close">Cancelar</button><button class="btn primary" type="submit">${ico('check',16)} ${proposal?'Confirmar y guardar':'Guardar'}</button></div></div></form></section></div>`;document.body.insertAdjacentHTML('beforeend',modal);setType(modalType);document.getElementById('txdesc')?.focus();}
function setType(type){modalType=type;document.querySelectorAll('#typeChoice button').forEach(el=>el.classList.toggle('active',el.dataset.type===type));const cat=document.getElementById('categoryHolder');if(cat)cat.style.display=type==='expense'?'flex':'none';}
function closeModal(){document.getElementById('overlay')?.remove();reviewingId=null;}
function submitTx(form){const fd=new FormData(form),amount=parseMoney(fd.get('amount')),desc=String(fd.get('desc')||'').trim(),date=String(fd.get('date')||'');if(!desc||!Number.isFinite(amount)||amount<=0||!/^\d{4}-\d{2}-\d{2}$/.test(date)||Number.isNaN(new Date(date+'T12:00:00').getTime())){toast('Revisa el concepto, el importe y la fecha.',true);return;}const existing=state.real.find(t=>t.id===editingId);const cat=modalType==='expense'?String(fd.get('category')):'';const tx={id:editingId||uid(),desc,amount:round2(amount),date,type:modalType,category:catNames.includes(cat)?cat:'Otros',source:reviewingId?state.pending.find(p=>p.id===reviewingId)?.source:existing?.source||'manual'};if(reviewingId){confirmProposal(tx);return;}if(editingId){state.real=state.real.map(t=>t.id===editingId?tx:t);}else state.real.push(tx);if(save()){month=date.slice(0,7);closeModal();render();toast(editingId?'Movimiento actualizado':'Movimiento guardado');}}
function confirmProposal(tx){
 if(!state.pending.some(p=>p.id===reviewingId)){toast('Esta propuesta ya no está disponible.',true);return;}
 const match=duplicateMatch(tx);
 if(match==='exact'){toast('Ya existe un movimiento idéntico. Revisa los datos o descarta la propuesta.',true);return;}
 if(match==='possible'&&!confirm('Hay un posible duplicado. ¿Confirmas que es otro movimiento?'))return;
 const previous={real:state.real,pending:state.pending,demo:state.demo};
 state.real=[...previous.real,tx];
 state.pending=previous.pending.filter(p=>p.id!==reviewingId);
 state.demo=false;
 if(!save()){Object.assign(state,previous);return;}
 month=tx.date.slice(0,7);closeModal();render();toast(tx.source==='simulated'?'Gasto simulado guardado':'Movimiento de Apple Pay guardado');
}
function quickSubmit(text){const s=text.trim(),end=s.match(/^(.*?)[\s:]+([0-9][0-9.,]*)(?:\s*€)?$/)||s.match(/^([0-9][0-9.,]*)(?:\s*€)?\s+(.+)$/);if(!end){toast('Escribe concepto e importe. Ej.: Mercadona 37,50',true);return;}let desc,amt;if(/^\d/.test(end[1])){amt=end[1];desc=end[2];}else{desc=end[1];amt=end[2];}const amount=parseMoney(amt);if(!Number.isFinite(amount)||amount<=0||!desc.trim()){toast('No se ha reconocido el importe.',true);return;}if(state.demo)state.demo=false;const tx={id:uid(),date:todayIso(),desc:desc.trim(),amount:round2(amount),type:'expense',category:categoryFor(desc),source:'manual'};state.real.push(tx);if(save()){month=ymNow;render();toast(`${eur(amount)} registrado en ${tx.category}`);}}
function downloadFile(name,content,mime){const blob=new Blob([content],{type:mime}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);}
function csvCell(s){let v=String(s??'');if(/^[\s]*[=+@]/.test(v))v="'"+v;return /[;"\r\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;}
function exportCsv(){const rows=[['fecha','concepto','importe','tipo','categoria','origen'],...sorted(state.real).map(t=>[t.date,t.desc,t.amount.toFixed(2).replace('.',','),t.type,t.category||'',t.source||'manual'])];downloadFile('gastos-claros-movimientos.csv','\ufeff'+rows.map(r=>r.map(csvCell).join(';')).join('\r\n'),'text/csv;charset=utf-8');toast('Archivo CSV exportado');}
function backup(){downloadFile('gastos-claros-respaldo-'+todayIso()+'.json',JSON.stringify({app:'gastos-claros',version:1,createdAt:new Date().toISOString(),movements:state.real},null,2),'application/json');toast('Copia de seguridad creada');}
function openFile(accept,cb){const input=document.createElement('input');input.type='file';input.accept=accept;input.style.display='none';document.body.appendChild(input);input.addEventListener('change',async()=>{const file=input.files?.[0];input.remove();if(file)try{await cb(await file.text(),file.name);}catch(err){toast('No se pudo procesar el archivo: '+err.message,true);}});input.click();setTimeout(()=>input.remove(),120000);}
function restore(){openFile('.json,application/json',(txt)=>{const obj=JSON.parse(txt);if(obj.app!=='gastos-claros'||!Array.isArray(obj.movements)||obj.movements.some(t=>!validTx(t)))throw Error('Formato de copia de seguridad no válido');if(!confirm(`¿Sustituir tus ${state.real.length} movimientos actuales por ${obj.movements.length} de la copia? Antes exporta una copia si quieres conservarlos.`))return;state.real=obj.movements.map(t=>({...t,id:String(t.id||uid()),amount:round2(Number(t.amount))}));state.demo=false;save();render();toast('Copia restaurada correctamente');});}
function parseCsv(text,sep){const rows=[];let cur='',row=[],quoted=false;for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){cur+='"';i++;}else quoted=!quoted;}else if(c===sep&&!quoted){row.push(cur);cur='';}else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cur);cur='';if(row.some(x=>x.trim()))rows.push(row);row=[];}else cur+=c;}row.push(cur);if(row.some(x=>x.trim()))rows.push(row);return rows;}
function csvSep(text){const line=text.split(/\r?\n/)[0]||'';const options=[';',',','\t'];let best=';',num=-1;for(const sep of options){const count=parseCsv(line,sep)[0]?.length||0;if(count>num){num=count;best=sep;}}return best;}
function parseDate(raw){const s=String(raw||'').trim();if(/^\d{4}-\d\d-\d\d/.test(s)){const x=s.slice(0,10);return isValidDate(x)?x:null;}const m=s.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})/);if(!m)return null;let y=+m[3];if(y<100)y+=y<70?2000:1900;const iso=`${y}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`;return isValidDate(iso)?iso:null;}
function isValidDate(s){const d=new Date(s+'T12:00:00');return !Number.isNaN(d.getTime())&&localDate(d)===s;}
function defaultColumn(headers,words){return Math.max(0,headers.findIndex(h=>words.some(word=>h.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(word))));}
function opts(headers,sel){return headers.map((name,i)=>`<option value="${i}" ${i===sel?'selected':''}>${h(name||`Columna ${i+1}`)}</option>`).join('');}
function importDialog(text,name){const rows=parseCsv(text.replace(/^\ufeff/,''),csvSep(text)).filter(r=>r.some(s=>s.trim()));if(rows.length<2)throw Error('El CSV debe tener cabecera y movimientos');const headers=rows[0].map(s=>s.trim()),items=rows.slice(1,3001);if(headers.length<3)throw Error('No se han identificado al menos tres columnas');selectedImport={headers,items,filename:name};const dcol=defaultColumn(headers,['fecha','date','operacion','valor']),descCol=defaultColumn(headers,['concepto','descripcion','descripcion','movimiento','comercio','detalle','description']),amtCol=defaultColumn(headers,['importe','cantidad','amount','euros','saldo movimiento','valor']);
 const modal=`<div class="overlay" id="overlay"><section class="modal wide" role="dialog" aria-modal="true" aria-labelledby="dialogtitle"><div class="modalhead"><div><h2 id="dialogtitle">Importar movimientos CSV</h2><p>${h(name)} · ${items.length} filas leídas. Tus archivos no se envían a ningún servidor.</p></div><button class="iconbtn" data-action="close" aria-label="Cerrar">${ico('close')}</button></div><form id="importForm"><div class="formgrid"><div class="field"><label>Columna fecha</label><select class="select" name="dateCol">${opts(headers,dcol)}</select></div><div class="field"><label>Columna concepto</label><select class="select" name="descCol">${opts(headers,descCol)}</select></div><div class="field"><label>Columna importe</label><select class="select" name="amountCol">${opts(headers,amtCol)}</select></div><div class="field"><label>Cómo interpreta el signo</label><select class="select" name="signMode"><option value="negative">Negativo = gasto</option><option value="positive">Positivo = gasto</option><option value="all">Todo son gastos</option></select></div><div class="field span2"><label for="bankAccount">Etiqueta opcional de cuenta</label><input id="bankAccount" name="account" class="input" placeholder="Ej.: banco principal" maxlength="70" /></div></div><div class="well">Revisa el signo y las columnas: cada banco exporta el CSV de forma distinta. Las transferencias y las inversiones necesitan revisión para no confundirse con consumo.</div><div id="importReview"></div><div class="modalfoot"><button type="button" class="btn" data-action="close">Cancelar</button><div class="right"><button class="btn primary" type="submit">${ico('check',16)} Importar seleccionados</button></div></div></form></section></div>`;document.body.insertAdjacentHTML('beforeend',modal);updateImportReview();}
function importCandidates(){if(!selectedImport)return [];const fd=new FormData(document.getElementById('importForm'));const d=+fd.get('dateCol'),c=+fd.get('descCol'),a=+fd.get('amountCol'),mode=fd.get('signMode'),account=String(fd.get('account')||'').trim();const saved=state.real;const rows=selectedImport.items.map((cols,i)=>{const date=parseDate(cols[d]),desc=String(cols[c]||'').trim(),raw=parseMoney(cols[a]);if(!date||!desc||!Number.isFinite(raw)||raw===0)return {i,invalid:true,reason:'Fecha, concepto o importe no válido'};const type=mode==='all'?'expense':mode==='positive'?(raw>=0?'expense':'income'):(raw<0?'expense':'income');const amount=round2(Math.abs(raw)),category=type==='expense'?categoryFor(desc):'';const match=duplicateMatch({date,desc,amount,type},saved);return {i,date,desc,amount,type,category,account,match};});
 // Detect identical entries repeated within the imported CSV.
 const seen=new Set();for(const r of rows){if(r.invalid)continue;const key=`${r.date}|${r.amount}|${r.type}|${r.desc.trim().toLowerCase()}`;if(seen.has(key))r.match='exact';seen.add(key);}return rows;}
function updateImportReview(){const container=document.getElementById('importReview');if(!container||!selectedImport)return;modalCsvRows=importCandidates();const valid=modalCsvRows.filter(x=>!x.invalid);const duplicates=valid.filter(x=>x.match==='exact').length,possible=valid.filter(x=>x.match==='possible').length,invalid=modalCsvRows.length-valid.length;container.innerHTML=`<div class="smallnote" style="margin:17px 0 9px"><strong>${valid.length-duplicates-possible} listos</strong> · ${duplicates} repetidos omitidos · ${possible} posibles duplicados para revisar · ${invalid} inválidos</div><div class="import-preview"><table><thead><tr><th>Añadir</th><th>Fecha</th><th>Concepto</th><th>Importe</th><th>Estado</th></tr></thead><tbody>${modalCsvRows.slice(0,3000).map(r=>r.invalid?`<tr><td>—</td><td colspan="3">Fila ${r.i+2}</td><td>No válida</td></tr>`:`<tr><td><input type="checkbox" name="pickImport" value="${r.i}" ${r.match==='none'?'checked':''} ${r.match==='exact'?'disabled':''} aria-label="Importar ${h(r.desc)}"/></td><td>${h(r.date)}</td><td>${h(r.desc)}</td><td>${r.type==='income'?'+':'−'}${h(eur(r.amount))}</td><td>${r.match==='exact'?'Duplicado exacto':r.match==='possible'?'Posible duplicado':'Nuevo'}</td></tr>`).join('')}</tbody></table></div><p class="smallnote">Los posibles duplicados están desmarcados: marca solo los que hayas comprobado. Hay un límite de 3.000 movimientos por importación.</p>`;}
function commitImport(){const selected=new Set([...document.querySelectorAll('input[name="pickImport"]:checked')].map(x=>+x.value)),rows=modalCsvRows||[],toAdd=rows.filter(x=>!x.invalid&&x.match!=='exact'&&selected.has(x.i)),account=String(document.getElementById('bankAccount')?.value||'').trim();if(!toAdd.length){toast('No hay movimientos nuevos seleccionados.',true);return;}if(state.demo)state.demo=false;state.real.push(...toAdd.map(x=>({id:uid(),date:x.date,desc:x.desc,amount:x.amount,type:x.type,category:x.category,source:'bank',account})));if(save()){closeModal();view='movimientos';month=toAdd.map(r=>r.date.slice(0,7)).sort().at(-1)||ymNow;render();toast(`${toAdd.length} movimientos importados. Revisa categorías y transferencias.`);}}
function changeMonth(d){month=shiftMonth(month,d);render();}
document.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b)return;const action=b.dataset.action;
 if(action==='view'){view=b.dataset.view;render();window.scrollTo(0,0);}else if(action==='prev'||action==='next')changeMonth(action==='prev'?-1:1);
 else if(action==='prevYear'||action==='nextYear'){state.year+=action==='prevYear'?-1:1;render();}
 else if(action==='chooseMonth'){month=b.dataset.month;view='inicio';render();window.scrollTo(0,0);}
 else if(action==='start'){setRealMode();toast('Modo real activado. Los ejemplos no se han importado.');}
 else if(action==='demo'){state.demo=true;save();view='inicio';render();}
 else if(action==='walletInput')walletDialog();
 else if(action==='walletFile')openFile('.json,application/json',text=>receiveWalletInput(text));
 else if(action==='simulateProposal')simulateProposal();
 else if(action==='reviewProposal'){const p=state.pending.find(x=>x.id===b.dataset.id);if(p)inputModal(null,p);}
 else if(action==='discardProposal')discardProposal(b.dataset.id);
 else if(action==='add')inputModal();
 else if(action==='edit'){const t=state.real.find(x=>x.id===b.dataset.id);if(t)inputModal(t);}
 else if(action==='close')closeModal();
 else if(action==='changeType')setType(b.dataset.type);
 else if(action==='delete'){if(confirm('¿Eliminar este movimiento?')){state.real=state.real.filter(x=>x.id!==b.dataset.id);save();closeModal();render();toast('Movimiento eliminado');}}
 else if(action==='clear'){if(confirm('¿Eliminar TODOS los movimientos y propuestas guardados en este navegador? Esta acción no se puede deshacer. Haz una copia antes de continuar.')){state.real=[];state.pending=[];state.demo=false;save();render();toast('Datos reales borrados');}}
 else if(action==='exportCsv')exportCsv();else if(action==='backup')backup();else if(action==='restore')restore();
 else if(action==='import')openFile('.csv,text/csv,text/plain',(text,name)=>importDialog(text,name));
});
document.addEventListener('submit',e=>{if(e.target.id==='quickForm'){e.preventDefault();quickSubmit(e.target.elements.quick.value);}else if(e.target.id==='walletForm'){e.preventDefault();receiveWalletInput(String(new FormData(e.target).get('walletText')||''));}else if(e.target.id==='txForm'){e.preventDefault();submitTx(e.target);}else if(e.target.id==='importForm'){e.preventDefault();commitImport();}});
document.addEventListener('input',e=>{if(e.target.id==='txSearch'){search=e.target.value;const t=e.target;const pos=t.selectionStart;renderMovements();const again=document.getElementById('txSearch');again.focus();again.setSelectionRange(pos,pos);}else if(e.target.closest('#importForm')&&e.target.name!=='pickImport'&&e.target.name!=='account')updateImportReview();});
document.addEventListener('change',e=>{if(e.target.id==='txFilter'){filterType=e.target.value;renderMovements();}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});
if('serviceWorker'in navigator&&location.protocol.startsWith('http')){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
render();
})();
