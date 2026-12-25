// G4FG HCR: only for exact OE 35100-2B220, corroborated G4FG Rio E222 diagram and HCR repair manual.
(()=>{
const part='https://startvolt.com/catalogue/zaslonki-drosselnye/zaslonki-drosselnye-elektricheskie/zaslonka-drosselnaya-dlya-avtomobiley-hyundai-solaris-17-kia-rio-17-1-6i-g4fg-vste-0802-vste-0802/';
const hcr='https://carmanuals.ru/hyundai/hyundai-solaris-hcr/osobennosti-s-dvigatelem-16-mpi/sistema-upravleniya-dvigatelem-i-toplivnaya-sistema/sistema-7';
const mt='https://www.scribd.com/document/921563075/2020-RIO-G-1-6-MPI-GAMMA-MT-DIAGRAM',at='https://www.scribd.com/document/921563667/2020-RIO-G-1-6-MPI-GAMMA-AT-DIAGRAM';
for(const id of [450393,450394]){
 const d=ecuProfiles.get(id),auto=id===450394,A='E200-'+(auto?'AA':'MA')+'/',B='E200-'+(auto?'AK':'MB')+'/',p=d.sensors.find(s=>s.name.startsWith('Дроссель (ETC)'));if(!p)throw Error('Missing G4FG ETC '+id);
 const card=ecuCard('Электронная дроссельная заслонка · OE 35100-2B220','G4FG · сверить маркировку детали',[[1,auto?B+80:A+34,'Масса TPS'],[2,auto?B+25:A+2,'Питание TPS'],[3,auto?A+15:B+49,'Мотор (+)'],[4,auto?A+13:B+22,'TPS1'],[5,auto?A+29:B+2,'TPS2'],[6,auto?A+1:B+50,'Мотор (−)']]);
 // Logical original mapping remains accessible by its own signal names only if the part number differs.
 const i=d.sensors.indexOf(p);d.sensors.splice(i,1,card);
 d.note=d.note.replace('Номер ответного вывода дросселя G4FG не перенесён с Kappa.', 'Для G4FG OE 35100-2B220 назначение E222 сверено по Rio FB G4FG с тем же номером детали и таблицей HCR; HCR отдельно подтверждает выводы электропривода 3/6. Форму и защёлку торца не подтверждали. При другой маркировке детали не использовать данную карту.');
 d.sources.push(['HCR G4FG: проверка ETC, мотор 3/6',hcr],['Точная взаимоприменяемость OE 35100-2B220 G4FG HCR/Rio FB',part],['GSW G4FG E222 '+(auto?'АКПП':'МКПП'),auto?at:mt]);
}
})();
