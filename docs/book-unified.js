/* Unified Russian component books. Loaded after datasets, before book.js. */
const unifiedBooks=new WeakMap(),unifiedNewBlocks=[];
let unifiedBoardObserver=null, unifiedLabelObserver=null, unifiedLabelFrame=0;
// Fit actual glyph bounds to each contact, not to the whole vehicle drawing.
// A ResizeObserver keeps this correct after responsive layout/zoom and selection.
function unifiedFitLabels(cells){
 if(!cells.isConnected)return;
 const ctx=document.createElement('canvas').getContext('2d');
 const buttons=[...cells.querySelectorAll('.ub-pin')];
 const updates=[];
 for(const b of buttons){
  const label=b.querySelector('.ub-pin-label');if(!label)continue;
  const info=b.querySelector('small'),isFront=!!b.closest('.ub-front'),style=getComputedStyle(b),base=parseFloat(style.fontSize);
  const w=b.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight);
  const h=b.clientHeight-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom);
  const compact=isFront&&!!info&&h<12;
  if(w<=0||h<=0||!base){if(isFront)updates.push([b,'.5px',true]);continue;}
  let width=0;
  if(ctx){ctx.font=`${style.fontWeight} ${base}px ${style.fontFamily}`;width=ctx.measureText(label.textContent).width;if(info&&!compact){ctx.font=`${style.fontWeight} ${base*.67}px ${style.fontFamily}`;width=Math.max(width,ctx.measureText(info.textContent).width);}}
  else width=base*Math.max(1,label.textContent.length)*.75;
  const heightLimit=(h-.5)/(info&&!compact?2.16:1.24);
  const widthLimit=(w-.6)*base/Math.max(1,width);
  // Long source labels are kept in full in accessible names and the detail
  // pane; on the overview an ellipsis is more useful than 1px lettering.
  const readable=b.closest('.ub-front')&&label.textContent.length>12?Math.min(8,heightLimit,base):0;
  const size=Math.max(isFront ? .5 : 1,Math.floor(Math.min(base,Math.max(readable,widthLimit),heightLimit)*10)/10);
  updates.push([b,size+'px',compact]);
 }
 for(const [b,size,compact] of updates){if(b.style.getPropertyValue('--ub-label-size')!==size)b.style.setProperty('--ub-label-size',size);b.classList.toggle('ub-compact-label',!!compact);}
}
function unifiedQueueLabelFit(cells){
 if(unifiedLabelFrame)cancelAnimationFrame(unifiedLabelFrame);
 unifiedLabelFrame=requestAnimationFrame(()=>{unifiedLabelFrame=0;unifiedFitLabels(cells);});
}
function unifiedObserveLabels(cells){
 unifiedFitLabels(cells);unifiedQueueLabelFit(cells);
 if(typeof ResizeObserver==='function'){
  const observer=new ResizeObserver(()=>{if(!cells.isConnected){observer.disconnect();return;}cells.querySelector('.ub-board')?._ubMinWidth?.();unifiedQueueLabelFit(cells);});
  unifiedLabelObserver=observer;observer.observe(cells);for(const b of cells.querySelectorAll('.ub-pin'))observer.observe(b);
 }
}


// Use the closest real cavity in the same row/column for irregular housings.
// Interleaved rows of unequal lengths can share nearly identical y coordinates;
// treating every global coordinate as a pitch makes those buttons collapse.
function unifiedPointPitch(c,coords,axis,pos){
 const grid=axis===1?Math.max(1,...(c.rows||[]).map(r=>r.length)):c.rows?.length||0;
 if(axis===1&&grid>1||axis===2&&grid)return 100/grid;
 const ortho=3-axis;
 const columns=axis===1?coords.map(q=>Math.abs(q[1]-pos[1])).filter(d=>d>=2):[];
 const edge=Math.max(7,2*Math.min(pos[axis],100-pos[axis]));
 const cap=v=>Math.min(v,columns.length?Math.min(...columns):100,edge);
 const local=coords.map(q=>[Math.abs(q[axis]-pos[axis]),Math.abs(q[ortho]-pos[ortho])])
  .filter(([along,across])=>along>.1&&((across<=.75)||(along>=2&&across<=4))).map(q=>q[0]);
 if(local.length)return cap(Math.min(...local));
 const aligned=[];
 for(let i=0;i<coords.length;i++)for(let j=i+1;j<coords.length;j++){
  const along=Math.abs(coords[i][axis]-coords[j][axis]),across=Math.abs(coords[i][ortho]-coords[j][ortho]);
  if(along>.1&&across<=.75)aligned.push(along);
 }
 if(aligned.length)return cap(Math.min(...aligned));
 const vals=[...new Set(coords.map(q=>q[axis]))].sort((a,b)=>a-b);
 const steps=vals.slice(1).map((v,i)=>v-vals[i]).filter(x=>x>=2);
 return cap(steps.length?Math.min(...steps):100);
}

const bookUnknown='Назначение контакта не подтверждено';
function installUnifiedBooks(entries){
 const targets={block:families,panel:instrumentPanels};
 const ids=new Set();
 for(const row of entries||[]){
  if(!row||!row.id||ids.has(row.id)||!targets[row.type]||!row.groups||!row.name)throw Error('Некорректная запись книги: '+row?.id);
  ids.add(row.id);
  const target=targets[row.type];
  const pool=row.type==='block'?[...families,...gazNextBlocks]:target;
  let item=null;
  if(row.upgrade){
   const hits=pool.filter(x=>x.name===row.upgrade.name&&x.version===row.upgrade.version);
   if(hits.length!==1)throw Error('Неоднозначное обновление книги '+row.id+': '+hits.length);
   item=hits[0];
   if(unifiedBooks.has(item))throw Error('Повторное обновление книги '+row.id);
  }
  const legacy=!!item;
  const legacyMake=legacy?(gazNextBlocks.includes(item)?'ГАЗ':/^ИЖ(?:\s|$)/.test(item.name)?'ИЖ':'ВАЗ'):null;
  const oldGroups=legacy?item.groups:{};
  const excluded=new Set(row.excludeLegacyGroups||[]);
  const noLegacyBack=!!row.replaceGroups;
  for(const name of excluded)if(!Object.prototype.hasOwnProperty.call(oldGroups,name))throw Error('Неизвестная исключённая группа '+row.id+'/'+name);
  const groupAliases={};
  // Match a connector by literal group or unique designation on the same verified upgraded device.
  const stem=s=>s.split(' · ')[0].trim().toUpperCase().replace(/^Х/,'X');
  for(const name of Object.keys(oldGroups)){
   if(noLegacyBack||excluded.has(name))continue;
   if(Object.prototype.hasOwnProperty.call(row.groups,name)){groupAliases[name]=name;continue;}
   const hits=Object.keys(row.groups).filter(k=>stem(k)===stem(name));
   if(hits.length===1)groupAliases[name]=hits[0];
  }
  const groups={};
  for(const [name,data] of Object.entries(row.groups))groups[name]={...data};
  if(legacy&&!row.replaceGroups){
   for(const [name,data] of Object.entries(oldGroups)){
    if(excluded.has(name))continue;
    const alias=groupAliases[name];
    // Same exact variant: retain previously documented contacts not overwritten by new source.
    if(alias)groups[alias]={...data,...groups[alias]};else groups[name]={...data};
   }
  }
  if(!item){
   item={name:row.name,version:row.version||row.partNumber||'',kind:row.type==='panel'?'Приборная панель':'Монтажный блок'};
   (row.type==='block'?unifiedNewBlocks:target).push(item);
  }
  item.make=row.make;
  item.groups=groups;
  item.url=row.url||item.url||'';
  item.refs=[...new Set([...(item.refs||[]),...(row.refs||[])])];
  item.description=[row.description,row.unknown,item.description].filter(Boolean).join('\n');
  // Name/version identity of an upgraded item intentionally remains unchanged (legacy favorites and guide indices).
  unifiedBooks.set(item,{...row,groups,legacy,legacyMake,groupAliases,excluded,noLegacyBack});
 }
}
function unifiedItemType(item,tab){return tab===instrumentCategory?'panel':tab===1?'block':null;}
function unifiedFront(item){
 const entry=unifiedBooks.get(item),base=physical.get(item);
 if(entry?.front){
  const front=entry.front;
  // Some verified upgrades kept only positions with documented functions.
  // Restore the original drawing's unassigned sockets only if this exact
  // block and the entire shared geometry agree, never copy another variant.
  if(entry.legacy&&base&&Math.abs(base.w-front.width)<1e-6&&Math.abs(base.h-front.height)<1e-6){
   const same=front.items.every(f=>{const rect=base.boxes[f.id];return !!rect&&[f.x,f.y,f.w,f.h].every((v,i)=>Math.abs(v-rect[i])<1e-6)});
   if(same){
    const mapped=new Set(front.items.map(f=>String(f.id)));
    return {...front,items:[...front.items,...Object.entries(base.boxes).filter(([id])=>!mapped.has(id)).map(([id,[x,y,w,h]])=>({id,x,y,w,h,kind:/^[KR]/i.test(id)?'relay':'fuse'}))]};
   }
  }
  return front;
 }
 if(!base)return null;
 return {width:base.w,height:base.h,items:Object.entries(base.boxes).map(([id,[x,y,w,h]])=>({id,x,y,w,h,kind:/^[KR]/i.test(id)?'relay':'fuse'})),note:base.note};
}
function unifiedHasRear(item,rear=unifiedRear(item,'block')){
 return !!(rear?.connectors?.some(c=>!c.numberOnly&&unifiedCavities(c).length)||
  Object.entries(item.groups).some(([g,values])=>g!=='Защита'&&Object.keys(values).length));
}
// Render the original diagram at one uniform scale. Tall legacy drawings were
// formerly turned 90 degrees in landscape; keep that same documented orientation.
function unifiedFrontGeometry(front,rotate=false){
 const items=(front.items||[]).filter(f=>[f.x,f.y,f.w,f.h].every(Number.isFinite)&&f.w>0&&f.h>0);
 const left=Math.min(0,...items.map(f=>f.x)),top=Math.min(0,...items.map(f=>f.y));
 const right=Math.max(front.width,...items.map(f=>f.x+f.w)),bottom=Math.max(front.height,...items.map(f=>f.y+f.h));
 const W=right-left,H=bottom-top,pad=Math.max(.001,Math.min(W,H)*.035);
 const width=W+2*pad,height=H+2*pad;
 const mapped=items.map(f=>({...f,x:f.x-left+pad,y:f.y-top+pad}));
 return rotate?{width:height,height:width,items:mapped.map(f=>({...f,x:f.y,y:width-f.x-f.w,w:f.h,h:f.w})),turned:true}:
  {width,height,items:mapped,turned:false};
}
function unifiedLegacyAddress(item,label,k){if(label.startsWith('Колодка №')&&backs.get(item)?.figure===16)label=Number(k)<=56?'Выводы F':'Выводы реле';if(label==='Силовые')label='Выводы F';return label+'/'+k;}
function unifiedRear(item,type){
 const entry=unifiedBooks.get(item);
 if(entry?.rear)return entry.rear;
 const back=type==='block'&&!entry?.noLegacyBack?backs.get(item):null;
 if(back){
  const connectors=back.plugs.map(p=>{
   const candidates=Object.keys(p.pins).map(k=>unifiedLegacyAddress(item,p.label,k).split('/')[0]);
   const unique=[...new Set(candidates)].filter(g=>!entry?.excluded.has(g));
   return unique.map(group=>({group,...(p.w&&p.h&&!(back.figure===16&&unique.length>1)?{x:p.x,y:p.y,w:p.w,h:p.h}:{}),shapeUnconfirmed:true,tab:['top','left','right','bottom'].includes(p.point)?p.point:undefined,points:Object.entries(p.pins).filter(([k])=>unifiedLegacyAddress(item,p.label,k).split('/')[0]===group).map(([k,[x,y,w,h]])=>[String(k),(x+w/2)*100/p.cols,(y+h/2)*100/p.rows]),source:'Заводской чертёж ранее добавленного блока'}));
  }).flat();
  return {width:100,height:100,connectors};
 }
 return {connectors:Object.entries(item.groups).filter(([group])=>group!=='Защита').map(([group,data])=>{
  const layout=type==='panel'&&!entry?.noLegacyBack&&!entry?.excluded.has(group)?item.layouts?.[group]:null;
  if(layout){
   const seen=new Set();return {group,rows:layout.map(row=>row.split(' ').map(pin=>{if(pin==='-'||seen.has(pin))return null;seen.add(pin);return pin})),source:'Расположение выводов по прежнему рисунку; форма корпуса не подтверждена',shapeUnconfirmed:true};
  }
  return {group,numberOnly:true,...(type==='panel'&&/отдельные приборы|выводы указателей|цвет провода/i.test(item.version)?{kind:'wires'}:{})};
 })};
}
function unifiedConnections(item){
 const entry=unifiedBooks.get(item);const links={...(entry?.links||{})};
 const back=entry?.noLegacyBack?null:backs.get(item);
 if(back)for(const [k,v] of Object.entries(back.links)){
  const from='Защита/'+k;if(entry?.excluded.has('Защита')||!item.groups.Защита?.[k])continue;
  links[from]=[...new Set([...(links[from]||[]),...v.filter(p=>!entry?.excluded.has(unifiedSplit(p)[0])).map(p=>{const cut=p.lastIndexOf('/');const g=p.slice(0,cut);return (entry?.groupAliases[g]||g)+p.slice(cut)}).filter(p=>{const [g,k]=unifiedSplit(p);return !!item.groups[g]?.[k];})])];
 }
 return links;
}
function unifiedAddress(group,id){return group+'/'+String(id);}
function unifiedSplit(address,item=page){
 // Both connector labels and individual terminal names may contain a slash.
 const groups=Object.keys(item?.groups||{}).filter(g=>address.startsWith(g+'/')).sort((a,b)=>b.length-a.length);
 if(groups.length){const g=groups[0];return [g,address.slice(g.length+1)];}
 const n=address.lastIndexOf('/');return [address.slice(0,n),address.slice(n+1)];
}
function unifiedGroup(item,group){return unifiedBooks.get(item)?.groupAliases[group]||group;}
function unifiedCavities(conn){return (conn.points?conn.points.map(p=>p[0]):(conn.rows||[]).flat()).filter(x=>x!==null&&x!==undefined&&x!=='').map(String);}
function unifiedEntry(item,group,id){
 group=unifiedGroup(item,group);id=String(id);
 const found=item.groups[group]?.[id];if(found)return found;
 const type=unifiedBooks.get(item)?.type||(instrumentPanels.includes(item)?'panel':'block');
 if(type==='block'&&group==='Защита'&&unifiedFront(item)?.items.some(f=>String(f.id)===id))return ['', 'Положение элемента известно, назначение не подтверждено'];
 if(unifiedRear(item,type)?.connectors?.some(c=>c.group===group&&unifiedCavities(c).includes(id)))return ['',bookUnknown];
 return null;
}
function unifiedRows(item,type){
 const rows=new Map(Object.entries(item.groups).map(([name,data])=>[name,new Set(Object.keys(data))]));
 for(const c of unifiedRear(item,type)?.connectors||[]){
  if(!rows.has(c.group))rows.set(c.group,new Set());
  for(const pin of unifiedCavities(c))rows.get(c.group).add(pin);
 }
 return rows;
}
function unifiedButton(parent,text,click,cls=''){const b=addEl(parent,'button',text,click);b.type='button';if(cls)b.className=cls;return b;}
function unifiedDraw(name,selected){
 const type=unifiedItemType(page,category),entry=unifiedBooks.get(page);
 const legacySafe=!entry?.noLegacyBack&&!entry?.excluded.size;
 if(!type)return false;
 diagramView.observer?.disconnect();unifiedBoardObserver?.disconnect();unifiedLabelObserver?.disconnect();if(unifiedLabelFrame)cancelAnimationFrame(unifiedLabelFrame);unifiedLabelFrame=0;reverseState=null;
 const item=page,grid=$('#grid'),detail=$('#detail');
 document.body.classList.add('unified-reading');grid.replaceChildren();detail.replaceChildren();detail.classList.remove('instrument-detail');
 const head=addEl(grid,'div','');head.id='sections';head.className='ub-toolbar';
 const front=unifiedFront(item),rear=unifiedRear(item,type),links=unifiedConnections(item);
 const hasRear=type==='block'&&unifiedHasRear(item,rear);
 const side=type==='block'&&(name==='Защита'||!name||!hasRear)?'front':'rear';
 const dataRows=unifiedRows(item,type);
 part=side==='front'?'Защита':unifiedGroup(item,name||[...dataRows.keys()].find(g=>g!=='Защита')||'');
 if(type==='panel'&&part==='Защита')part=[...dataRows.keys()].find(g=>g!=='Защита')||'';
 try{localStorage.setItem('guide',JSON.stringify([category,shelf[category].indexOf(item),part]))}catch(e){}
 const nodeMap=new Map();let picked=null;
 const flip=(next)=>{const first=[...dataRows.keys()].find(g=>g!=='Защита');drawBook(next==='front'?'Защита':first||'__rear__',null);};
 if(type==='block'){
  unifiedButton(head,'Лицевая сторона',()=>flip('front')).setAttribute('aria-pressed',String(side==='front'));
  if(hasRear)unifiedButton(head,'Оборотная сторона',()=>flip('rear')).setAttribute('aria-pressed',String(side==='rear'));
 }else addEl(head,'b','Приборная панель · вид со стороны разъёмов');
 const cells=addEl(grid,'div','');cells.id='cells';cells.className='ub-canvas'+(type==='panel'?' ub-panel-canvas':'');
 // Keep this notice outside the scrolling canvas so it is always visible below the drawing.
 if(type==='block'&&!hasRear){const n=addEl(grid,'div','Информация об обратной стороне отсутствует.');n.className='ub-rear-missing';n.setAttribute('role','note');}
 const textNote=(value,parent=cells)=>addEl(parent,'small',value).className='ub-note';
 const mkAddress=(group,id,host,options={})=>{
  id=String(id);const addr=unifiedAddress(group,id),record=unifiedEntry(item,group,id),known=!!item.groups[group]?.[id];
  const b=unifiedButton(host,'',()=>choose(addr),'ub-pin'+(options.kind?' ub-'+options.kind:''));
  addEl(b,'span',id).className='ub-pin-label';
  b.dataset.address=addr;b.dataset.key=id;b.dataset.group=group;b.setAttribute('aria-pressed','false');
  b.setAttribute('aria-label',group+' / '+id+' · '+(record?.[1]||bookUnknown));
  b.title=(record?.[0]?record[0]+(group==='Защита'?' А':'')+' · ':'')+(record?.[1]||bookUnknown);
  const role=String(record?.[1]||'').trim();
  const unused=/^(?:не используется|не установлен(?:а|о)?(?:\s|$)|не задействован(?:а|о)?(?:\s|$)|не назначен(?:а|о)?(?:\s|$)|резерв(?:ный)?(?:\s|$|[.,(])|пусто(?:\s|$)|not (?:occupied|used)\b)/i.test(role);
  const uncertain=/^(?:не подтвержд[её]н(?:а|о)?(?:\s|$)|назначение не установлено|неизвестно(?:\s|$)|не определено(?:\s|$))/i.test(role);
  if(!known||uncertain)b.classList.add('ub-unconfirmed');
  else if(unused)b.classList.add('ub-empty');
  if(record?.[0]&&group==='Защита'){
   addEl(b,'small',record[0]+(/^\d+(?:[.,]\d+)?$/.test(record[0])?' А':''));
   const code=String(record[0]).replace(',','.');const amps={'5':'#d7ad84','7.5':'#db9565','10':'#ff797b','15':'#7abaff','20':'#ffda79','30':'#7ce4ae'};if(amps[code])b.style.setProperty('--ub-amp',amps[code]);
  }
  if(!nodeMap.has(addr))nodeMap.set(addr,[]);nodeMap.get(addr).push(b);return b;
 };
 const associated=addr=>[...new Set([...(links[addr]||[]),...Object.entries(links).filter(([,v])=>v.includes(addr)).map(([k])=>k)])];
 function choose(addr){
  picked=addr;const [group,id]=unifiedSplit(addr),rec=unifiedEntry(item,group,id)||['',bookUnknown];
  part=group;try{localStorage.setItem('guide',JSON.stringify([category,shelf[category].indexOf(item),part]))}catch(e){}
  const matches=associated(addr);
  for(const b of new Set([...nodeMap.values()].flat())){const active=(nodeMap.get(addr)||[]).includes(b);b.setAttribute('aria-pressed',String(active));b.classList.toggle('ub-related',!active&&matches.some(key=>(nodeMap.get(key)||[]).includes(b)))}
  unifiedQueueLabelFit(cells);
  detail.replaceChildren();addEl(detail,'small',group);addEl(detail,'strong',id+(rec[0]?' · '+rec[0]+(group==='Защита'&&/^\d+(?:[.,]\d+)?$/.test(rec[0])?' А':''):''));addEl(detail,'div',rec[1]);
  // Keep old source-specific annotations available within the unified book.
  if(legacySafe&&(!entry||entry.legacy)){
   if(category===1&&group!=='Защита'){pinDetails8(detail,addr);const peers=connected8(addr);if(peers?.length){addEl(detail,'p','Прямые связи по плате (проверены ранее)');for(const target of peers){const [g,k]=unifiedSplit(target);unifiedButton(detail,target,()=>drawBook(g,k),'ub-jump');}}}
   if(category===1&&group==='Защита')partNote8(detail,id);
   if(type==='panel'&&item.harnessLinks)showInstrumentLink(detail,item,group,id);
  }
  if(type==='block'&&item.gazRear&&group===item.gazRear.section){
   const terminalGroup=id+' · клеммы';
   const records=item.groups[terminalGroup]||{};
   if(Object.keys(records).length){
    addEl(detail,'p','Выводы этого держателя / провода:');
    for(const k of Object.keys(records))unifiedButton(detail,k+' · '+records[k][1],()=>drawBook(terminalGroup,k),'ub-jump');
   }
  }
  if(group==='Защита'){
   if(item.gazRear&&item.groups[item.gazRear.section]?.[id])unifiedButton(detail,'Клеммы и провода '+id,()=>drawBook(item.gazRear.section,id),'ub-jump');
   const baseId=id.replace(/\*$/,'');
   const variants=[baseId,baseId+'*'].filter(k=>k!==id&&item.groups.Защита?.[k]);
   if(variants.length){addEl(detail,'p','Другое исполнение этой же позиции:');for(const v of variants)unifiedButton(detail,v+' · '+item.groups.Защита[v][1],()=>drawBook('Защита',v),'ub-jump');}
  }
  if(matches.length){
   addEl(detail,'p','Связанные цепи по схеме (не обязательно прямая прозвонка).');
   for(const target of matches){const [g,k]=unifiedSplit(target);unifiedButton(detail,target,()=>drawBook(g,k),'ub-jump');}
  }else if(type==='block')textNote('Связь с другой стороной не подтверждена.',detail);
  const fav=unifiedButton(detail,'',()=>{const key=bookFavoriteKey(category,item,group,id);if(favoriteKeys.has(key))favoriteKeys.delete(key);else favoriteKeys.add(key);try{localStorage.setItem(favoritesStorageKey,JSON.stringify([...favoriteKeys]))}catch(e){}updateFav();},'ub-fav');
  function updateFav(){const marked=favoriteKeys.has(bookFavoriteKey(category,item,group,id));fav.textContent=marked?'★ В избранном':'☆ В избранное';fav.setAttribute('aria-pressed',String(marked));}updateFav();
  detail.scrollTop=0;$('#badge').textContent=group==='Защита'?id:group+' / '+id;$('#info').textContent=rec[1];for(const b of cells.querySelectorAll('.ub-front'))b._ubFit?.();unifiedFitLabels(cells);
 }
 const place=(el,x,y,w,h,W,H)=>{Object.assign(el.style,{left:100*x/W+'%',top:100*y/H+'%',width:100*w/W+'%',height:100*h/H+'%'});};
 const board=(W,H,cls)=>{
  const b=addEl(cells,'div','');b.className='ub-board '+cls;b.style.aspectRatio=W+' / '+H;
  if(type==='panel'||cls==='ub-front'){
   const fit=()=>{
    const h=cells.clientHeight,w=cells.clientWidth;if(!h||!w)return;
    if(type==='panel'){b.style.setProperty('--ub-fit',Math.max(120,Math.floor((h-24)*W/H))+'px');return;}
    const cs=getComputedStyle(cells),bs=getComputedStyle(b);
    const innerW=w-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-parseFloat(bs.marginLeft||0)-parseFloat(bs.marginRight||0)-4;
    const innerH=h-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-parseFloat(bs.marginTop||0)-parseFloat(bs.marginBottom||0)-4;
    const available=Math.max(1,Math.min(innerW,innerH*W/H));let limit=available;
    if(cls==='ub-front'){
     const sizes=(b._ubComponentSizes||[]).filter(n=>n>0).sort((a,b)=>a-b);
     // Don't enlarge a small 2–6-position box into enormous buttons on a wide screen.
     // Cap by the typical physical element size, without stretching relative positions.
     if(sizes.length){const typical=sizes[Math.floor(sizes.length/2)];const maxTypical=Math.max(30,Math.min(65,window.innerWidth*.052));limit=Math.min(limit,maxTypical*W/typical);}
     for(const [kind,values] of Object.entries(b._ubKindSizes||{})){
      const sorted=values.sort((a,b)=>a-b),mid=sorted[Math.floor(sorted.length/2)];
      const cap=kind==='relay'?Math.max(42,Math.min(112,window.innerWidth*.078)):Math.max(25,Math.min(65,window.innerWidth*.052));
      if(mid>0)limit=Math.min(limit,cap*W/mid);
     }
     // A long thin fuse must not scale the entire block down to an unreadable
     // 40-pixel icon. Relax the size cap when necessary to fit its label, but
     // never exceed the overview viewport.
     limit=Math.min(available,Math.max(limit,b._ubMinLabelWidth||0));
    }
    b.style.setProperty('--ub-fit',Math.floor(limit)+'px');
   };b._ubFit=fit;fit();
   if(typeof ResizeObserver==='function'){unifiedBoardObserver=new ResizeObserver(()=>{fit();unifiedQueueLabelFit(cells)});unifiedBoardObserver.observe(cells);}
  }
  return b;
 };
 const listGroup=(group,pins,note)=>{const box=addEl(cells,'section','');box.className='ub-separate';addEl(box,'b',group);textNote(note,box);const line=addEl(box,'div','');line.className='ub-number-list';for(const pin of pins)mkAddress(group,pin,line);};
 if(type==='block'&&side==='front'){
  const shown=new Set(),variants=new Map();
  if(front&&front.width>0&&front.height>0&&front.items?.length){
   const rotate=!!(!entry||entry.legacy)&&front.height>front.width&&matchMedia('(orientation: landscape)').matches;
   const geom=unifiedFrontGeometry(front,rotate),b=board(geom.width,geom.height,'ub-front');
   b._ubComponentSizes=geom.items.map(f=>Math.min(f.w,f.h));
   b._ubMinLabelWidth=Math.max(0,...geom.items.map(f=>Math.max(14*geom.width/f.w,13*geom.width/f.h)));
   b._ubKindSizes={};for(const f of geom.items){const kind=f.kind||(/^[KR]/i.test(f.id)?'relay':'fuse');(b._ubKindSizes[kind]||=[]).push(kind==='relay'?Math.max(f.w,f.h):Math.min(f.w,f.h))}b._ubFit?.();
   for(const f of geom.items){
    const raw=String(f.id),data=item.groups.Защита||{};
    const id=Object.prototype.hasOwnProperty.call(data,raw)?raw:Object.prototype.hasOwnProperty.call(data,raw+'*')?raw+'*':raw;
    if(shown.has(id))continue;
    const control=mkAddress('Защита',id,b,{kind:f.kind||(/^[KR]/i.test(id)?'relay':'fuse')});
    const gap=Math.min(f.w,f.h)*.025;place(control,f.x+gap,f.y+gap,f.w-2*gap,f.h-2*gap,geom.width,geom.height);shown.add(id);
    if(data[id+'*']){variants.set(id+'*',control);shown.add(id+'*');control.dataset.alternateAddress=unifiedAddress('Защита',id+'*');}
   }
   if(front.note||geom.turned)textNote([front.note,geom.turned?'Поворот рисунка на 90° для обзора.':''].filter(Boolean).join(' · '));
  }
  const rest=[...(dataRows.get('Защита')||[])].filter(x=>!shown.has(x));
  if(rest.length)listGroup('Защита',rest,shown.size?'Только элементы без подтверждённого места на рисунке.':'Расположение элементов не подтверждено; показаны известные назначения.');
  if(!shown.size&&!rest.length)textNote('Предохранители и реле не подтверждены.');
  // A starred alternate rating is not a second socket. Open the same physical cell,
  // while keeping the original alternate data accessible by search and detail.
  for(const [alias,control] of variants)nodeMap.set(unifiedAddress('Защита',alias),[control]);
 }else{
  const source=rear?.connectors||[],drawn=new Map();
  // Preserve the two existing GAZelle NEXT wire-side holder drawings and the
  // power-block stud diagram in the same rear view (no third legacy screen).
  // Holder positions are the mirrored front; actual internal terminal positions
  // are not asserted. Their wire assignments are listed and selectable below.
  const legacyBoard=type==='block'&&(item.gazRear||item.terminalDiagram);
  if(legacyBoard&&item.groups[legacyBoard.section]){
   const group=legacyBoard.section,records=item.groups[group];
   const raw={width:legacyBoard.w,height:legacyBoard.h,items:Object.entries(legacyBoard.boxes).map(([id,[x,y,w,h]])=>({id,x,y,w,h,kind:/^[KR]/i.test(id)?'relay':'fuse'}))};
   const geom=unifiedFrontGeometry(raw,false),b=board(geom.width,geom.height,'ub-front ub-wire-board');
   b._ubComponentSizes=geom.items.filter(f=>records[f.id]).map(f=>Math.min(f.w,f.h));
   b._ubMinLabelWidth=Math.max(0,...geom.items.filter(f=>records[f.id]).map(f=>Math.max(14*geom.width/f.w,13*geom.width/f.h)));b._ubFit?.();
   const pins=new Set();
   for(const f of geom.items){
    const gap=Math.min(f.w,f.h)*.025;
    if(records[f.id]){
     const control=mkAddress(group,f.id,b,{kind:f.kind});place(control,f.x+gap,f.y+gap,f.w-2*gap,f.h-2*gap,geom.width,geom.height);pins.add(f.id);
    }else if(item.terminalDiagram){
     const ref=addEl(b,'span',f.id);ref.className='ub-board-reference';place(ref,f.x+gap,f.y+gap,f.w-2*gap,f.h-2*gap,geom.width,geom.height);
    }
   }
   drawn.set(group,pins);
   textNote(item.gazRear?'Сторона проводов: расположение держателей зеркально лицевой стороне; места отдельных клемм внутри держателей не подтверждены.':'Клеммы под крышкой со стороны плавких вставок; на задней стороне корпуса расположение не подтверждено.');
  }
  const positioned=c=>!c.numberOnly&&c.kind!=='wires'&&Number(rear.width)>0&&Number(rear.height)>0&&[c.x,c.y,c.w,c.h].every(Number.isFinite)&&c.w>0&&c.h>0;
  const known=source.filter(positioned);
  const canvas=known.length?board(rear.width,rear.height,'ub-rear'):null;
  if(canvas){
   // If a narrow display cannot physically contain readable glyphs at fit-to-screen
   // scale, keep the drawing's true proportions and allow canvas scrolling instead.
   const minWidth=()=>{
    const vw=window.innerWidth, gap=Math.max(1,Math.min(vw*.0022,4)),pad=Math.max(2,Math.min(vw*.004,7));
    const labelH=Math.max(9,Math.min(vw*(vw<500?.021:.0105),15))*1.12+3;
    let minimum=0;
    for(const c of known){
     const cols=Math.max(1,...(c.rows||[]).map(r=>r.length)),rows=Math.max(1,c.rows?.length||0);
     const pts=c.points?.filter(p=>p[0]!==null);
     const dx=pts?.length?Math.min(...pts.map(pt=>unifiedPointPitch(c,pts,1,pt))):100/cols,dy=pts?.length?Math.min(...pts.map(pt=>unifiedPointPitch(c,pts,2,pt))):100/rows;
     const longest=Math.max(1,...unifiedCavities(c).map(n=>n.length));
     const minCellW=Math.max(13,Math.min(28,longest*5.25+3));
     const extraW=(c.shape==='bevel-left'||c.shape==='bevel-right')?1/.88:1;
     const minHousingW=(minCellW*100/dx/(pts?.length ? .9 : 1)+gap*Math.max(0,cols-1)+2*pad+4)*extraW;
     const extraH=(c.shape==='bevel-top'||c.shape==='bevel-bottom')?1/.88:1;
     const minHousingH=(12.8*100/dy/(pts?.length ? .9 : .92)+gap*Math.max(0,rows-1)+Math.max(2*pad+4,10))*extraH+labelH;
     minimum=Math.max(minimum,minHousingW*rear.width/c.w,minHousingH*rear.width/c.h);
    }
    canvas.style.setProperty('--ub-reading-width',Math.ceil(minimum)+'px');
   };canvas._ubMinWidth=minWidth;minWidth();
  }
  const housing=(c,host,absolute=false)=>{
   const pins=unifiedCavities(c);const wrapper=addEl(host,'section','');wrapper.className='ub-connector'+(absolute?' ub-positioned':' ub-detached');
   const label=addEl(wrapper,'b',c.group);label.className='ub-connector-label';
   if(absolute)place(wrapper,c.x,c.y,c.w,c.h,rear.width,rear.height);
   else textNote('Расположение на устройстве не подтверждено.',wrapper);
   const shape=addEl(wrapper,'div','');shape.className='ub-housing ub-shape-'+(['rect','bevel-left','bevel-right','bevel-top','bevel-bottom','round','custom'].includes(c.shape)?c.shape:'unknown');
   if(c.color){const allowed=/^(white|red|black|blue|green|gray|brown|orange|yellow|#[0-9a-f]{3,8})$/i;if(allowed.test(c.color)){shape.style.setProperty('--ub-housing',c.color);const tints={white:'#76818a',red:'#702832',black:'#222c35',blue:'#294b78',green:'#24574b',gray:'#4e5e6d',brown:'#604938',orange:'#895b38',yellow:'#85743c'};shape.style.setProperty('--ub-tint',tints[c.color.toLowerCase()]||c.color);}}
   if(!c.shape||c.shape==='custom'||c.shapeUnconfirmed)shape.classList.add('ub-shape-unconfirmed');
   if(['top','bottom','left','right'].includes(c.tab)){const tab=addEl(shape,'i','');tab.className='ub-latch ub-latch-'+c.tab;tab.setAttribute('aria-label','Защёлка '+({top:'сверху',bottom:'снизу',left:'слева',right:'справа'}[c.tab]));}
   const pinLayer=addEl(shape,'div','');pinLayer.className='ub-pin-layer';
   if(c.points){
    pinLayer.classList.add('ub-points');
    const coords=c.points.filter(([id,x,y])=>id!==null&&Number.isFinite(x)&&Number.isFinite(y));
    if(!absolute&&coords.length){
     const dx=Math.min(...coords.map(pt=>unifiedPointPitch(c,coords,1,pt))),dy=Math.min(...coords.map(pt=>unifiedPointPitch(c,coords,2,pt)));
     pinLayer.style.minWidth=Math.ceil(16*100/dx)+'px';pinLayer.style.minHeight=Math.ceil(15*100/dy)+'px';
    }
    for(const pt of coords){const [id,x,y]=pt;const b=mkAddress(c.group,id,pinLayer);b.style.left=x+'%';b.style.top=y+'%';
     const horizontal=unifiedPointPitch(c,coords,1,pt),vertical=unifiedPointPitch(c,coords,2,pt);
     b.style.width=Math.min(horizontal*.9,90)+'%';b.style.height=Math.min(vertical*.9,90)+'%';
    }
   }else if(c.rows?.length){
    const cols=Math.max(1,...c.rows.map(r=>r.length));pinLayer.style.gridTemplateColumns='repeat('+cols+', minmax(0,1fr))';pinLayer.style.gridTemplateRows='repeat('+c.rows.length+', minmax(0,1fr))';
    c.rows.forEach((row,y)=>row.forEach((id,x)=>{if(id===null||id===undefined||id==='')return;const b=mkAddress(c.group,id,pinLayer);b.style.gridColumn=x+1;b.style.gridRow=y+1;}));
   }
   if(c.shape==='custom'||c.shapeUnconfirmed||!c.shape){const note=c.shape==='custom'?'Силуэт корпуса в данных не задан; позиции по рисунку.':'Форма корпуса не подтверждена.';if(absolute){wrapper.title=note;label.textContent=c.group+' · ?';}else textNote(note,wrapper);}
   drawn.set(c.group,new Set([...(drawn.get(c.group)||[]),...pins]));
  };
  if(canvas){for(const c of known)housing(c,canvas,true);if(known.some(c=>!c.shape||c.shape==='custom'||c.shapeUnconfirmed))textNote('Колодки со знаком ? — силуэт не подтверждён; показаны позиции выводов.');}
  for(const c of source.filter(c=>!positioned(c))){
   if(drawn.has(c.group)){const rest=[...(dataRows.get(c.group)||[])].filter(pin=>!drawn.get(c.group).has(pin));if(!rest.length)continue;}
   if(!c.numberOnly&&c.kind!=='wires'&&unifiedCavities(c).length)housing(c,cells,false);
   else{const pins=[...new Set([...unifiedCavities(c),...(dataRows.get(c.group)||[])])].filter(pin=>!drawn.get(c.group)?.has(pin));listGroup(c.group,pins,c.kind==='wires'?'Отдельные провода/клеммы — не разъём.':'Номерной список: форма и расположение не подтверждены.');drawn.set(c.group,new Set([...(drawn.get(c.group)||[]),...pins]));}
  }
  for(const [group,pins] of dataRows){if(group==='Защита')continue;const rest=[...pins].filter(pin=>!drawn.get(group)?.has(pin));if(rest.length)listGroup(group,rest,'Дополнительные номера: расположение не подтверждено.');}
  if(!cells.children.length)textNote('Оборотная сторона: сведения о выводах/разъёмах не подтверждены.');
  
 }
 if(entry?.unknown)textNote(entry.unknown);
 if(cells.querySelector('.ub-board'))unifiedButton(head,'Увеличить',()=>{const wide=cells.classList.toggle('ub-zoom');head.querySelector('.ub-zoom-toggle').textContent=wide?'Уменьшить':'Увеличить';unifiedQueueLabelFit(cells);},'ub-zoom-toggle');
 $('#badge').textContent=type==='panel'?'Панель приборов':'Блок';$('#info').textContent=side==='front'?'Лицевая сторона — выберите предохранитель или реле.':'Выберите контакт. Неподтверждённые места отмечены.';
 $('#reset').hidden=false;$('#reset').onclick=()=>drawBook(side==='front'?'Защита':part||'__rear__',null);
 if(selected!==null&&selected!==undefined){const addr=unifiedAddress(unifiedGroup(item,name||part),selected);if(nodeMap.has(addr))choose(addr);else addEl(detail,'div','Контакт не подтверждён для этой стороны.');}
 else addEl(detail,'div','Выбери контакт или элемент');
 for(const b of cells.querySelectorAll('.ub-front'))b._ubFit?.();cells.scrollTop=0;cells.scrollLeft=0;unifiedObserveLabels(cells);
 return true;
}
