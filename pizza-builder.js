'use strict';
(() => {
  // Concept catalog. Prices intentionally absent until confirmed by Country Pizza.
  const CONFIG = {
    sizes: [{id:'small',label:'Pequeña',scale:.88},{id:'large',label:'Grande',scale:1}],
    toppings: [
      ['cheese','Mozzarella extra', 'cheese',19],['pepperoni','Pepperoni','pepperoni',13],
      ['chorizo','Chorizo','chorizo',15],['chicken','Pollo BBQ','chicken',15],
      ['mushroom','Champiñones','mushroom',12],['olive','Aceitunas','olive',17],
      ['basil','Albahaca','herb',10],['pepper','Pimientos','pepper',13],
      ['onion','Cebolla morada','onion',13],['tomato','Tomate','tomato',11],
      ['jalapeno','Jalapeño','jalapeno',14]
    ].map(([id,label,art,count])=>({id,label,art,count})),
    presets:[
      {name:'La Country Classic',ids:['pepperoni']},
      {name:'Cheese',ids:[]},
      {name:'Inferno',ids:['pepperoni','chorizo','jalapeno','onion']},
      {name:'Green Room',ids:['pepper','onion','mushroom','olive','tomato']},
      {name:'BBQ Game Night',ids:['chicken','onion']}
    ],
    methods:['Recoger','Comer aquí'],phone:'(787) 890-6125',tel:'tel:+17878906125'
  };
  const root=document.getElementById('pizza-builder');
  if(!root)return;
  const $=id=>document.getElementById('pb-'+id);
  const ns='http://www.w3.org/2000/svg';
  let size=CONFIG.sizes[0].id, selected=new Set(), order=[], editing=null, method=CONFIG.methods[0], nextId=1;
  const storageKey='country-pizza-concept-v2';
  try{const saved=JSON.parse(sessionStorage.getItem(storageKey)||'null');if(saved&&Array.isArray(saved.order)&&Array.isArray(saved.selected)){size=CONFIG.sizes.some(x=>x.id===saved.size)?saved.size:size;selected=new Set(saved.selected.filter(id=>CONFIG.toppings.some(t=>t.id===id)));order=saved.order.filter(p=>Number.isInteger(p.id)&&CONFIG.sizes.some(x=>x.id===p.size)&&Array.isArray(p.ids)).map(p=>({...p,ids:p.ids.filter(id=>CONFIG.toppings.some(t=>t.id===id))}));nextId=Math.max(0,...order.map(p=>p.id))+1;editing=order.some(p=>p.id===saved.editing)?saved.editing:null;method=CONFIG.methods.includes(saved.method)?saved.method:method;}}catch{}
  function save(){try{sessionStorage.setItem(storageKey,JSON.stringify({size,selected:[...selected],order,editing,method}));}catch{}}
  const el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt)n.textContent=txt;if(cls)n.className=cls;return n;};
  const button=(txt,fn,cls)=>{const b=el('button',txt,cls);b.type='button';b.addEventListener('click',fn);return b;};
  const announce=msg=>{$('status').textContent=msg;};
  const sizeLabel=id=>CONFIG.sizes.find(s=>s.id===id).label;
  const labels=ids=>CONFIG.toppings.filter(t=>ids.includes(t.id)).map(t=>t.label);
  const detail=ids=>['Salsa de tomate y mozzarella',...labels(ids)].join(', ');
  const svg=(tag,attrs={})=>{const n=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));return n;};
  // Reuse the existing cinematic SVG ingredient artwork, with a distinct jalapeño.
  const shapes={...topping,jalapeno:'<ellipse rx="13" ry="10" fill="#416d25" stroke="#a8c860" stroke-width="3"/><ellipse rx="5" ry="4" fill="#eedb91"/><circle cx="4" cy="-3" r="1.5" fill="#fff3c2"/>'};
  const base=art({name:'Base de salsa y queso',seed:131,toppings:['cheese']});
  $('visual').innerHTML=base;
  const pizza=$('visual').querySelector('svg');
  pizza.removeAttribute('aria-label');pizza.setAttribute('aria-hidden','true');pizza.removeAttribute('role');
  // Avoid gradient ID conflicts with the cinematic pizza in the same page.
  pizza.querySelectorAll('[id]').forEach(n=>{const old=n.id;n.id='pb-'+old;pizza.querySelectorAll('[fill]').forEach(a=>{if(a.getAttribute('fill')==='url(#'+old+')')a.setAttribute('fill','url(#pb-'+old+')');});});
  const disc=pizza.querySelector('.disc');disc.classList.remove('disc');
  const layers=new Map();
  CONFIG.toppings.forEach((t,index)=>{
    const group=svg('g',{'data-layer':t.id,'aria-hidden':'true'});
    const r=rand(200+index*73);
    for(let i=0;i<t.count;i++){
      const a=i*2.39996+index*.61,d=Math.sqrt((i+.5)/t.count)*166;
      const piece=svg('g',{transform:'translate('+ (250+Math.cos(a)*d).toFixed(1)+' '+(250+Math.sin(a)*d).toFixed(1)+') rotate('+Math.round(r()*360)+') scale('+(.65+r()*.38).toFixed(2)+')'});
      piece.innerHTML=shapes[t.art];group.append(piece);
    }
    layers.set(t.id,group);
  });
  const sizeButtons=new Map(),chipButtons=new Map(),methodButtons=new Map();
  CONFIG.sizes.forEach(s=>{const b=button(s.label,()=>{size=s.id;renderDraft();},'pb-chip');sizeButtons.set(s.id,b);$('sizes').append(b);});
  CONFIG.toppings.forEach(t=>{const b=button(t.label,()=>{if(selected.has(t.id))selected.delete(t.id);else selected.add(t.id);renderDraft();},'pb-chip');chipButtons.set(t.id,b);$('toppings').append(b);});
  CONFIG.presets.forEach((p,i)=>{$('presets').append(button(p.name,()=>{selected=new Set(p.ids);renderDraft();announce(p.name+' cargada. Puedes personalizarla.');},'pb-chip'));});
  CONFIG.methods.forEach(m=>{const b=button(m,()=>{method=m;renderOrder();},'pb-chip');methodButtons.set(m,b);$('methods').append(b);});
  function renderDraft(){
    sizeButtons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===size)));
    chipButtons.forEach((b,k)=>b.setAttribute('aria-pressed',String(selected.has(k))));
    layers.forEach((g,k)=>{
      if(selected.has(k)&&!g.parentNode){g.classList.add('pb-layer');disc.append(g);}
      else if(!selected.has(k)&&g.parentNode)g.remove();
    });
    $('visual').style.setProperty('--pb-scale',CONFIG.sizes.find(s=>s.id===size).scale);
    $('visual').setAttribute('aria-label','Ilustración de pizza '+sizeLabel(size)+': '+detail([...selected]));
    $('draft').textContent=sizeLabel(size)+' · '+detail([...selected]);
    $('add').textContent=editing===null?'Añadir a mi orden':'Guardar cambios';
    $('cancel').hidden=editing===null;save();
  }
  function resetDraft(){size=CONFIG.sizes[0].id;selected=new Set();editing=null;renderDraft();}
  $('clear').addEventListener('click',()=>{selected.clear();renderDraft();announce('Ingredientes extra eliminados.');});
  $('cancel').addEventListener('click',()=>{resetDraft();announce('Edición cancelada.');$('add').focus();});
  $('add').addEventListener('click',()=>{
    const item={id:editing===null?nextId++:editing,size,ids:[...selected]};
    if(editing===null)order.push(item);else order=order.map(p=>p.id===editing?item:p);
    const message=editing===null?'Pizza añadida al resumen.':'Cambios guardados.';
    resetDraft();renderOrder();announce(message);
  });
  function summary(){
    if(!order.length)return '';
    return ['Country Pizza — resumen de orden (concepto)','Modalidad: '+method,...order.map((p,i)=>(i+1)+'. Pizza '+sizeLabel(p.size)+': '+detail(p.ids)),'Solicito confirmar disponibilidad y precio por teléfono.'].join('\n');
  }
  function renderOrder(){
    const list=$('order-list');list.replaceChildren();
    order.forEach((p,i)=>{
      const row=el('li','','pb-order-item'),copy=el('div');
      copy.append(el('strong',(i+1)+'. Pizza '+sizeLabel(p.size)),el('p',detail(p.ids)));
      const actions=el('div','','pb-row');
      const edit=button('Editar',()=>{editing=p.id;size=p.size;selected=new Set(p.ids);renderDraft();$('draft-heading').focus();announce('Editando pizza '+(i+1)+'.');},'pb-mini');
      edit.setAttribute('aria-label','Editar pizza '+(i+1));
      const remove=button('Quitar',()=>{order=order.filter(x=>x.id!==p.id);if(editing===p.id)resetDraft();renderOrder();$('order-heading').focus();announce('Pizza eliminada.');},'pb-mini');
      remove.setAttribute('aria-label','Quitar pizza '+(i+1));
      actions.append(edit,remove);row.append(copy,actions);list.append(row);
    });
    methodButtons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===method)));
    $('empty').hidden=order.length>0;$('checkout').hidden=!order.length;
    $('count').textContent=String(order.length);$('summary').value=summary();save();
  }
  $('copy').addEventListener('click',async()=>{
    if(!order.length)return;
    try{await navigator.clipboard.writeText(summary());announce('Resumen copiado.');}
    catch{ $('summary').focus();$('summary').select();try{if(document.execCommand('copy')){announce('Resumen copiado.');return;}}catch{}announce('Selecciona y copia el resumen manualmente.');}
  });
  const current=$('current');if(current)current.addEventListener('click',()=>{const tab=document.querySelector('#flavor-tabs [aria-selected=true]');const preset=CONFIG.presets[Number(tab?.dataset.index||0)];if(!preset)return;selected=new Set(preset.ids);renderDraft();announce(preset.name+' cargada. Puedes personalizarla.');$('draft-heading').focus({preventScroll:true});document.getElementById('pizza-builder').scrollIntoView({block:'start'});});
  $('call').href=CONFIG.tel;
  $('call').textContent='Llamar '+CONFIG.phone;
  renderDraft();renderOrder();
  $('app').hidden=false;$('entry').hidden=false;
})();
