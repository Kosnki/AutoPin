const towSource7='https://www.jaeger-automotive.de/wp-content/uploads/Technisches_Handbuch_03-2019_mid.pdf#page=15'
const pins13=[[50,34],[66,51],[50,68],[34,51],[13,62],[13,37],[27,18],[50,11],[73,18],[87,37],[87,62],[73,82],[27,82]],pins7=[[50,16],[80,33],[80,67],[50,84],[20,67],[20,33],[50,50]]
const lightSources7=["https://www.zr.ru/content/articles/832473-zamena-lamp-v-zadnix-fonaryax-avtomobilya-lada-granta/","https://www.zr.ru/content/articles/844916-kak-zamenit-lampy-v-zadnix-fonaryax-lanos/","https://www.zr.ru/content/articles/844916-kak-zamenit-lampy-v-zadnix-fonaryax-lada-kalina/","https://www.zr.ru/content/articles/836938-menyaem-lampy-zadnego-fonarya-lada-priora/","https://www.zr.ru/content/articles/850091-kak-zamenit-lampy-v-zadnix-fonaryax-lada-vesta/"]
function lampView7(detail,id,select){
 const name=page.name
 if(category!==2||name.includes('фаркопа'))return
 const right=/Прав|Справа|^57/.test(part)
 const vesta=name==='Веста'
 const groups=vesta?Object.keys(page.groups).filter(g=>g.split(' · ')[0]===part.split(' · ')[0]):[part]
 const links={}
 const labels={t:'Габарит',s:'Стоп',b:'Поворот',r:'ЗХ',f:'ПТФ'}
 for(const g of groups)for(const [k,[,text]] of Object.entries(page.groups[g])){
  const f=/поворот/i.test(text)?'b':/задний ход/i.test(text)?'r':/стоп/i.test(text)?'s':/противотуман/i.test(text)?'f':/габарит/i.test(text)?'t':''
  if(f)links[f]=[g,k]
 }
 const light=addEl(detail,'div','');light.className='optic7'
 let matrix=[],src=-1,side='Условная схема секций'
 if(name.includes('Гранта')){matrix=['s t','b b',right?'r r':'f f'];src=0}
 else if(name.includes('Калина')){matrix=['s s','b r','t f'];src=2}
 else if(name.includes('Приора')){matrix=name.includes('2')?['f f','b r','s t']:['s t','b r','f f'];src=3}
 else if(vesta){matrix=part.includes('наружный')?['b b','s t']:['t r'];src=4}
 else if(name.includes('2115')){matrix=part.includes('кузов')?['b t s']:['r f'];side='Секции по схеме платы'}
 else if(name.includes('2110'))matrix=part.includes('кузов')?['b b','t f']:['r s']
 else if(/210[123]$/.test(name))matrix=['b t s']
 else if(name.includes('2106'))matrix=['b r t s']
 else if(name.includes('2105'))matrix=['b t r s','b f r s']
 else if(name.includes('2108')||name.includes('2113'))matrix=['b t r s','b f r s']
 else matrix=[Object.keys(links).slice(0,3).join(' '),Object.keys(links).slice(3).join(' ')].filter(Boolean)
 if(src>=0){
  if(!page.refs.includes(lightSources7[src]))page.refs.push(lightSources7[src])
  side='Схема секций'
 }
 const columns=Math.max(...matrix.map(v=>v.split(' ').length))
 light.style.gridTemplateColumns='repeat('+columns+',1fr)'
 light.style.gridTemplateRows='repeat('+matrix.length+',1fr)'
 const areas={}
 matrix.forEach((v,y)=>{
  const row=v.split(' ')
  if(right)row.reverse()
  row.forEach((fn,x)=>{
   if(!areas[fn])areas[fn]=[y+1,x+1,y+2,x+2]
   else{areas[fn][2]=y+2;areas[fn][3]=x+2}
  })
 })
 for(const [fn,[g,k]] of Object.entries(links)){
  const b=addEl(light,'button',labels[fn],()=>g===part?select(k):drawBook(g,k))
  b.style.gridArea=areas[fn].join('/')
  b.className='lens7 '+fn
  b.setAttribute('aria-pressed',g===part&&k===id)
 }
 const caption=addEl(detail,'small',side+(src===0||src===3?' · стоп и габарит совмещены':''))
 caption.className='caption7'
}

