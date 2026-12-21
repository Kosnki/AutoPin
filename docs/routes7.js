// Таблицы выводов со стороны блока. Формат номер колодки.номер контакта.
// Указаны ответвления цепей, а не все входы общих шин.
const backs=new Map(),manual7='https://www.niva-faq.msk.ru/tehnika/obsch/infoVAZ/t_rem_eo.pdf'
function sequence7(n,end){return Array.from({length:Math.abs(end-n)+1},(_,i)=>n+Math.sign(end-n)*i)}
function rearMap(ids,figure,make){
 for(const i of ids){
  const item=families[i],plugs=[],links={},byPin={},byPart={}
  const prefix=[5,8,9,27,28].includes(i)?'X':'Ш'
  const addr=s=>prefix+s.replace('.','/')
  function socket(n,x,y,w,h,rows,point='',label=prefix+n){
   const pins={}
   rows.forEach((row,r)=>row.forEach((k,c)=>{
    if(!k)return
    if(pins[k]){
     pins[k][2]=Math.max(pins[k][2],c+1-pins[k][0])
     pins[k][3]=Math.max(pins[k][3],r+1-pins[k][1])
    }else pins[k]=[c,r,1,1]
   }))
   plugs.push({label,x,y,w,h,pins,cols:rows[0].length,rows:rows.length,point})
  }
  function bind(key,pin,note=''){
   const parts=item.groups.Защита
   if(!parts[key])return
   if(i===28&&['F1','F6','F8','F9'].includes(key))return
   if(i===8&&key==='F1')return
   if(!links[key])links[key]=[]
   if(links[key].includes(pin))return
   links[key].push(pin)
   ;(byPin[pin]||=[]).push(key)
   byPart[key+'@'+pin]=note
  }
  function routes(str){
   str.split('|').forEach((row,index)=>{
    const key='F'+(index+1)
    for(const entry of row.split(' ').filter(Boolean)){
     const [pin,via]=entry.split(':')
     bind(key,addr(pin),via?'через '+via:'')
    }
   })
  }
  make({socket,routes,bind,i,item})
  for(const [section,data] of Object.entries(item.groups)){
   if(section==='Защита')continue
   for(const [n,[code,label]] of Object.entries(data)){
    const pin=section+'/'+n
    const relay=label.match(/^K\d+(?=\/)/)
    if(relay)bind(relay[0],pin)
    if([10,13,16].includes(i)&&/^[FK]\d+$/.test(code))bind(code,pin)
   }
  }
  for(const [pin,keys] of Object.entries(byPin)){
   const [s,p]=pin.split('/')
   const data=item.groups[s]||={}
   if(!data[p])data[p]=['',keys.join(' · ')]

  }
  backs.set(item,{plugs,links,byPin,byPart,figure})
  if(figure!==16)item.refs.push(manual7+'#page='+figure)
 }
}
function samara7({socket,routes,i}){
 const old=[4,6,26].includes(i)
 const r=sequence7
 socket(9,1,8,8,54,[[1,1],...r(2,10).map(k=>[k+9,k])],'top')
 socket(2,11,8,34,13,[[1,...r(2,9)],[1,...r(10,17)]],'left')
 socket(3,46,8,42,13,[[...r(21,12),1],[...r(11,2),1]],'right')
 if(old)socket(10,69,29,19,12,[[1,...r(2,5)],[1,...r(6,9)]],'left')
 socket(4,17,49,43,13,[[1,...r(2,11)],[1,...r(12,21)]],'left')
 const flat=n=>[r(n,n/2+1),r(n/2,1)]
 socket(1,62,49,26,13,flat(8))
 socket(5,5,81,15,16,flat(6))
 socket(6,21,81,26,16,[[1,...r(2,7)],[1,...r(8,13)]],'left')
 socket(7,48,81,31,16,[[...r(17,10),1],[...r(9,2),1]],'right')
 socket(8,80,81,19,16,flat(8))
 // Ш11 устанавливается с другой стороны и показывается отдельно.
 if(i===29)socket(11,0,0,0,0,[[1,...r(2,10)],[1,...r(11,19)]],'left')
 else socket(11,0,0,0,0,[[...r(19,11),1],[...r(10,2),1]],'right')
 if(old){
  routes('3.14 8.2|8.3|3.8 3.21|1.2 7.2 9.18|4.3 6.12 11.10|4.10 9.13|4.4 4.13|11.3 6.9:K9|4.5 9.11 11.8 6.10:K4 9.17:K4|6.8:K4 9.15:K4|2.5|3.10 11.7 9.10:K10 9.19:K10|5.1|5.2 2.8|5.3 2.7|5.6')
 }else{
  routes('3.8 3.21:K1 7.3:K1|2.5|4.10 9.13|3.10 11.7 9.10:K7 9.19:K7|4.6 5.5 7.6:K6|1.1:K5|1.2 1.4 7.2 9.18|8.3|3.14 8.2|4.5 9.11 11.8 6.10:K4 9.17:K4|4.4 4.13 6.8:K4 9.15:K4|5.6|5.3 2.7|5.2 2.8|5.1|4.3 6.12 11.10')
 }
}
rearMap([4,6,26],63,samara7)
rearMap([5,8,9,27,28],78,samara7)
rearMap([1,2],56,({socket,routes})=>{
 const upright=[[1,2],[3,4],[5,6],[7,8]]
 ;[1,2,3,4,5,13,12].forEach((n,j)=>socket(n,2+14*j,10,n===13?8:11,34,n===13?upright.slice(0,3):upright))
 ;[8,7,6,11,10,9].forEach((n,j)=>socket(n,8+14*j,62,11,34,[[8,7],[6,5],[4,3],[2,1]]))
 socket(14,81,39,4,7,[[1]])
 routes('3.4 6.8 10.8 13.6|1.8|9.3|9.3|11.1 1.4 2.1 9.2 10.1 10.2 1.1|4.4|7.6|2.4|11.3|11.4 4.1|12.3|9.8|8.1 5.6|5.8 6.2 13.3|1.7 9.4 12.8|10.5|8.6 1.5')
})
rearMap([7],72,({socket,routes})=>{
 socket(5,2,39,14,39,[[4,1],[5,2],[6,3]])
 socket(4,19,37,13,60,[...sequence7(9,2).map(k=>[k,k+8]),[1,1]],'bottom')
 socket(2,36,9,62,18,[[1,...sequence7(2,11)],[1,...sequence7(12,21)]],'left')
 socket(3,38,47,24,24,[[1,2,3],[4,5,6]])
 socket(1,75,47,16,46,[[4,8],[3,7],[2,6],[1,5]])
 routes('2.7 2.8 1.8:K1 2.21:K1 4.15:K1|3.1|5.1|1.6 1.5|1.7|4.5|5.6|4.7 2.2 4.8 5.2:K7|5.5||2.10:K1 2.9:K1 4.16:K1|3.3|5.4|1.1|1.2|4.3|4.14|3.5|2.16 4.4|2.12 2.13')
})
rearMap([10,13,16],16,({socket,item,i})=>{
 if(i!==16){
  item.refs.push(gr)
  item.groups['Выводы F']=grPins
  item.groups['Выводы реле']=grRelays
 }
 socket(0,3,10,77,47,[sequence7(13,1),sequence7(26,14),sequence7(39,27),sequence7(52,40)],'','Выводы F')
 socket(0,83,10,15,47,[[54,53],[56,55]],'','Силовые')
 socket(0,3,71,94,25,[[63,66,69,72,75,78,110,111,112,113,105,106,91],[64,67,70,73,76,79,87,88,89,90,100,0,0],[81,82,83,84,85,86,95,98,101,104,0,0,0],[57,58,59,60,61,62,93,96,99,102,0,0,0]],'','Выводы реле')
})

