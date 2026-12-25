// Supplement existing verified Cruze diesel profiles; no duplicate model-year cards.
(()=>{
 const s11='https://vnx.su/avto/gm-tis-2005-2012/ru/documents_2011/cruze/sm-t/';
 const source2015='https://lemon-manuals.la/Chevrolet/2015/Cruze%20Eco%2C%20Standard%20Trans/Repair%20and%20Diagnosis/Electrical/Wiring%20Diagrams/Wiring%20Systems%20And%20Power%20Management%20-%20Component%20Connector%20End%20Views%20-%20K9%20X3%20To%20K33%20X2/Component%20Connector%20End%20Views/';
 for(const [id,rows] of [[450205,[['GM TIS 2011 LLW X1',s11+'92287881.ru.html'],['GM TIS 2011 LLW X2',s11+'92231112.ru.html']]],[450206,[['GM TIS 2011 LNP X1',s11+'92548779.ru.html'],['GM TIS 2011 LNP X2',s11+'92548780.ru.html']]],[450209,[['GM SI 2015 LUZ X1',source2015+'K20%20Engine%20Control%20Module%20X1%20%28LUZ%29/'],['GM SI 2015 LUZ X2',source2015+'K20%20Engine%20Control%20Module%20X2%20%28LUZ%29/']]]]){
  const p=ecuProfiles.get(id);if(!p)continue;
  p.sources.push(...rows.filter(r=>!p.sources.some(s=>s[1]===r[1])));
  const row=catalog.find(c=>c[0]===id);p.sheet=p.sheet.replace(id===450209?'2014':'2012',id===450209?'2014–2015':'2011–2012');if(id===450209)p.name=p.name.replace('2014','2014–2015');else p.name+=' · 2011–2012';if(row){row[1]=p.name;row[3]=p.sheet;}
  p.note+=' '+(id===450209?'GM SI 2015: номера и цепи контактов X1/X2 совпадают с 2014.':'GM TIS 2011: номера и цепи контактов X1/X2 совпадают с 2012.');
 }
 const p=ecuProfiles.get(450207),title='Q17D Топливная форсунка 4 (LUD)',url='https://vnx.su/avto/gm-tis-2005-2012/ru/documents_2012/cruze/sm-t/92562932.ru.html';
 if(p&&!p.sensors.some(c=>c.title===title)){
  p.sensors.push({name:'Топливная форсунка 4 (LUD)',title,links:{'1':['X2/10','Высоковольтное питание форсунки 4 · цепь 4904'],'2':['X2/14','Высоковольтное управление форсункой 4 · цепь 4804']},geometry:{shape:'oval',rows:[['2','1']],tab:'top',view:'harness',source:url}});
  p.sources.push([title,url]);
 }
 const q=ecuProfiles.get(450209),label='X160 Engine Harness to Injector Harness (LUZ)';
 const u='https://lemon-manuals.la/Chevrolet/2014/Cruze%20LT%2C%20Automatic%20Trans/Repair%20and%20Diagnosis/Electrical/Wiring%20Diagrams/Wiring%20Systems%20And%20Power%20Management%20-%20Inline%20Harness%20Connector%20End%20Views%20-%20X100%20To%20X205/Inline%20Harness%20Connector%20End%20Views/X160%20Engine%20Harness%20to%20Injector%20Harness%20%28LUZ%29/';
 if(q&&!q.sensors.some(c=>c.title===label)){
  q.sensors.push({name:'Промежуточный разъём жгута форсунок X160',title:label,links:{'1':['X2/25','Управление форсункой 1 · цепь 4801'],'2':['X2/1','Высоковольтное питание форсунки 1 · цепь 4901'],'3':['X2/50','Управление форсункой 2 · цепь 4802'],'4':['X2/74','Высоковольтное питание форсунки 2 · цепь 4902'],'5':['X2/49','Управление форсункой 3 · цепь 4803'],'6':['X2/73','Высоковольтное питание форсунки 3 · цепь 4903'],'7':['X2/26','Управление форсункой 4 · цепь 4804'],'8':['X2/2','Высоковольтное питание форсунки 4 · цепь 4904']},geometry:{shape:"round",rows:[["1","2","3"],["8","4"],["7","6","5"]],view:"harness",source:u}});
  q.sources.push([label,u]);
  q.note+=' X160 — промежуточный разъём жгута форсунок; не номера на самих форсунках.';
 }
})();
