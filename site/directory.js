const directoryView=(()=>{
 const selected=new Set()
 const choices={}
 let view='table'
 const t=(english,kannada)=>tr(english,kannada)
 const women=member=>mapLayers.women.has(member.id)
 const below=member=>mapLayers.belowGraduate(member.e)
 const labels=()=>[
  t('All seats','ಎಲ್ಲ ಕ್ಷೇತ್ರಗಳು'),t('Margin under 5,000','5,000ಕ್ಕಿಂತ ಕಡಿಮೆ ಅಂತರ'),
  t('Assets doubled','ಆಸ್ತಿ ದ್ವಿಗುಣ'),t('Pending cases','ಬಾಕಿ ಪ್ರಕರಣಗಳು'),
  t('Under 50% vote share','50%ಕ್ಕಿಂತ ಕಡಿಮೆ ಮತ'),t('Political relatives','ರಾಜಕೀಯ ಸಂಬಂಧಿಕರು'),
  t('2018–23 growth','2018–23 ಏರಿಕೆ'),t('Top 10 assets','ಅತಿ ಹೆಚ್ಚು ಆಸ್ತಿ · 10'),
  t('Women','ಮಹಿಳೆಯರು'),t('Under 40','40ಕ್ಕಿಂತ ಕಡಿಮೆ'),t('Below graduate','ಪದವಿಗಿಂತ ಕಡಿಮೆ'),
  t('Available affidavits','ಲಭ್ಯ ಪ್ರಮಾಣಪತ್ರಗಳು')
 ]
 const tests=[()=>true,member=>member.margin<5000,member=>member.growth>=100,member=>member.pending>0,
  member=>share(member)<50,member=>!!member.f,member=>member.growth!=null,member=>member.rank&&member.rank<=10,
  women,member=>+member.age>0&&+member.age<40,below,member=>member.a!=null]
 function filters(){
  const levels=mapLayers.education()
  return [
   ['part',t('All parties','ಎಲ್ಲ ಪಕ್ಷಗಳು'),[...new Set(data.map(short))].sort().map(name=>[name,name,member=>short(member)===name])],
   ['gender',t('Gender','ಲಿಂಗ'),[['women',t('Women','ಮಹಿಳೆಯರು'),women],['men',t('Men','ಪುರುಷರು'),member=>!women(member)]]],
   ['age',t('Age','ವಯಸ್ಸು'),[[1,39,'< 40'],[40,49,'40–49'],[50,59,'50–59'],[60,Infinity,'60+']].map(([from,to,name])=>[from,name,member=>+member.age>=from&&+member.age<=to])],
   ['degree',t('Education','ಶಿಕ್ಷಣ'),levels.labels.map((name,index)=>[index,name,member=>levels.index(member)===index]).filter((option)=>data.some(option[2]))],
   ['wealth',t('Declared assets','ಘೋಷಿತ ಆಸ್ತಿ'),[[0,1,'< 1'],[1,10,'1 – <10'],[10,50,'10 – <50'],[50,Infinity,'50+']].map(([from,to,name])=>[from,'₹'+name+t(' cr',' ಕೋಟಿ'),member=>member.a!=null&&member.a>=from*1e7&&member.a<to*1e7])],
   ['cases',t('Case disclosures','ಪ್ರಕರಣಗಳು'),[['pending',labels()[3],tests[3]],['convicted',t('Reported convictions','ಶಿಕ್ಷೆ ಘೋಷಿಸಿದವರು'),member=>member.convicted>0],['none',t('No cases declared','ಪ್ರಕರಣಗಳಿಲ್ಲ'),member=>member.k!=null&&member.k!==''&&+member.k===0]]],
   ['race',t('Winning margin','ಗೆಲುವಿನ ಅಂತರ'),[['close',labels()[1],tests[1]],['large',t('50,000+ votes','50,000+ ಮತಗಳು'),member=>member.margin>=50000]]],
   ['family',t('Political family','ರಾಜಕೀಯ ಕುಟುಂಬ'),[['linked',t('Documented','ದಾಖಲಾದ'),tests[5]],['unknown',t('Unverified','ದೃಢಪಟ್ಟಿಲ್ಲ'),member=>!member.f&&!member.familyVerifiedNo]]]
  ]
 }
 function clear(){
  for(const name in choices)delete choices[name]
  filter=0;party=term=sort=''
 }
 function optionList(id,name,options){
  return `<select id="${id}" aria-label="${name}"><option value="">${name}</option>${options.map(([key,label])=>`<option value="${key}">${label}</option>`).join('')}</select>`
 }
 function toggle(member){
  return `<input type="checkbox" data-compare="${member.id}" aria-label="${t('Compare','ಹೋಲಿಸಿ')} ${member.n}" ${selected.has(member.id)?'checked':''}>`
 }
 function metrics(){
  return [
   [t('Vote share','ಮತಗಳ ಪಾಲು'),member=>pct(share(member))],
   [t('Margin','ಅಂತರ'),member=>num(member.margin)],
   [t('Assets','ಆಸ್ತಿ'),member=>amount(member.a)],
   [t('Liabilities','ಸಾಲ'),member=>amount(member.l)],
   [t('Growth 2018–23','ಏರಿಕೆ 2018–23'),member=>pct(member.growth)],
   [t('Pending cases','ಬಾಕಿ ಪ್ರಕರಣಗಳು'),member=>num(member.pending)],
   [t('Education','ಶಿಕ್ಷಣ'),member=>member.e||'—'],
   [t('Age','ವಯಸ್ಸು'),member=>member.age||'—'],
   [t('Political relative','ರಾಜಕೀಯ ಸಂಬಂಧಿ'),member=>member.f||t('Unverified','ದೃಢಪಟ್ಟಿಲ್ಲ')],
   [t('Reported convictions','ಶಿಕ್ಷೆ ಘೋಷಿಸಿದವರು'),member=>num(member.convicted)],
   [t('Source','ಮೂಲ'),aff]
  ]
 }
 function comparisonTray(){
  const members=[...selected].map(find)
  const tray=$('comparisonTray')
  tray.hidden=!members.length
  tray.innerHTML=members.map(member=>`<button data-remove="${member.id}">${member.n} ×</button>`).join('')+
   `<button class="btn primary" id="sideBySide" ${members.length<2?'disabled':''}>${t('Compare','ಹೋಲಿಸಿ')} (${members.length}/3)</button>`
  for(const box of document.querySelectorAll('[data-compare]')){
   box.checked=selected.has(box.dataset.compare)
   box.disabled=!box.checked&&members.length===3
  }
  tray.onclick=event=>{
   if(event.target.dataset.remove){selected.delete(event.target.dataset.remove);comparisonTray()}
  }
  $('sideBySide').onclick=()=>{
   const dialog=$('compareDialog')
   dialog.innerHTML=`<form method="dialog"><button class="btn">${t('Close','ಮುಚ್ಚಿ')} ×</button></form>
    <h2>${t('Compare MLAs','ಶಾಸಕರ ಹೋಲಿಕೆ')}</h2><div class="wrap"><table>
    <tr><th>2023</th>${members.map(member=>`<th><a href="#mla/${member.id}">${member.n}<br>${seat(member)} · ${short(member)}</a></th>`).join('')}</tr>
    ${metrics().map(([label,value])=>`<tr><th>${label}</th>${members.map(member=>`<td>${value(member)}</td>`).join('')}</tr>`).join('')}</table></div>
    <p>${t('Pending cases do not establish guilt.','ಬಾಕಿ ಪ್ರಕರಣಗಳು ಅಪರಾಧದ ಪುರಾವೆಯಲ್ಲ.')}</p>`
   dialog.showModal()
  }
 }
 function results(rows){
  const columns=metrics().slice(0,6)
  if(filter===5||choices.family)columns[4]=metrics()[8]
  if(choices.cases==='convicted')columns[5]=metrics()[9]
  const header=member=>`<div class="memberName">${toggle(member)}${person(member)}</div>`
  const grid=$('grid')
  if(!rows.length)grid.innerHTML=`<p>${t('No matching MLAs. Try clearing filters.','ಹೊಂದುವ ಶಾಸಕರಿಲ್ಲ. ಆಯ್ಕೆಗಳನ್ನು ತೆರವುಗೊಳಿಸಿ.')}</p>`
  else if(view==='table'){
   grid.innerHTML=`<div class="wrap"><table><tr><th>${t('MLA & seat','ಶಾಸಕರು ಮತ್ತು ಕ್ಷೇತ್ರ')}</th>${columns.map(([label])=>'<th>'+label+'</th>').join('')}</tr>
    ${rows.map(member=>`<tr><td>${header(member)}</td>${columns.map(([,value],index)=>`<td>${index===0?'<span class="mini"><i style="width:'+share(member)+'%"></i></span>':''}${value(member)}</td>`).join('')}</tr>`).join('')}</table></div>`
   labelGrid()
  }else if(view==='cards'){
   grid.innerHTML='<div class="memberCards">'+rows.map(member=>`<article>${header(member)}
    <p>${member.e||'—'} · ${t('Age','ವಯಸ್ಸು')} ${member.age||'—'}</p>
    ${columns.map(([label,value])=>row(label,value(member))).join('')}</article>`).join('')+'</div>'
  }else{
   const matches=new Set(rows.map(member=>member.id))
   const groups=[...new Set(rows.map(short))]
   const colors={INC:'#377fba',BJP:'#e68a3c','JD(S)':'#42946d',IND:'#786848',SKP:'#b14b65',KRPP:'#9160a8'}
   grid.innerHTML=`<div class="directoryMap"><div>
    ${groups.map(name=>`<span class="key" style="--c:${colors[name]}">${name} · ${rows.filter(member=>short(member)===name).length}</span>`).join('')}
    <svg viewBox="10 -5 366 565" aria-label="${t('Matching constituencies','ಹೊಂದುವ ಕ್ಷೇತ್ರಗಳು')}">
     ${data.map(member=>matches.has(member.id)?`<a href="#mla/${member.id}"><path fill="${colors[short(member)]}" d="${boundaries[member.id][1]}"><title>${seat(member)} · ${member.n}</title></path></a>`:`<path fill="#dae1df" d="${boundaries[member.id][1]}"/>`).join('')}
    </svg></div><div>${rows.map(header).join('')}</div></div>`
  }
  grid.onchange=event=>{
   const id=event.target.dataset.compare
   if(!id)return
   if(event.target.checked)selected.add(id)
   else selected.delete(id)
   comparisonTray()
  }
  comparisonTray()
 }
 function overview(){
  const fields=filters(),names=labels()
  const sorts=[['seat',t('Constituency','ಕ್ಷೇತ್ರ')],['assets',t('Highest assets','ಹೆಚ್ಚಿನ ಆಸ್ತಿ')],['debt',t('Highest liabilities','ಹೆಚ್ಚಿನ ಸಾಲ')],['margin',t('Smallest margin','ಕಡಿಮೆ ಅಂತರ')],['pending',t('Most pending cases','ಹೆಚ್ಚಿನ ಬಾಕಿ ಪ್ರಕರಣಗಳು')],['share',t('Lowest vote share','ಕಡಿಮೆ ಮತಗಳ ಪಾಲು')],['growth',t('Highest growth','ಹೆಚ್ಚಿನ ಏರಿಕೆ')]]
  const views=[['table',t('Table','ಕೋಷ್ಟಕ')],['cards',t('Cards','ಕಾರ್ಡ್‌ಗಳು')],['map',t('Map','ನಕ್ಷೆ')]]
  const highlights=[0,8,9,10,3,5,2,11]
  $('main').innerHTML=`<section class="explorer">
   <div class="explorerLead"><small>${t('Karnataka Assembly · May 2023','ಕರ್ನಾಟಕ ವಿಧಾನಸಭೆ · ಮೇ 2023')}</small>
   <h1>${t('MLA directory','ಶಾಸಕರ ಪಟ್ಟಿ')}</h1>
   <p>${t('Choose a statewide group, narrow the list and select up to three MLAs to compare.','ರಾಜ್ಯಮಟ್ಟದ ಗುಂಪು ಆಯ್ಕೆ ಮಾಡಿ. ಪಟ್ಟಿಯನ್ನು ಶೋಧಿಸಿ, ಹೋಲಿಸಲು ಮೂವರು ಶಾಸಕರವರೆಗೆ ಆರಿಸಿ.')}</p></div>
   <div class="metricKeys">${highlights.map(index=>`<button data-group="${index}"><b>${index===11?amount(eligible.reduce((total,member)=>total+member.a,0)):data.filter(tests[index]).length}</b>${index===11?t('Total assets · 223 filings','ಒಟ್ಟು ಆಸ್ತಿ · 223 ದಾಖಲೆಗಳು'):names[index]}</button>`).join('')}</div>
   <div class="directorySearch"><input id="memberQuery" type="search" aria-label="${t('Find an MLA','ಶಾಸಕರ ಹುಡುಕಾಟ')}" placeholder="${t('Search MLA or constituency','ಶಾಸಕ ಅಥವಾ ಕ್ಷೇತ್ರ ಹುಡುಕಿ')}">
   ${optionList('sort',t('Default order','ಮೂಲ ಕ್ರಮ'),sorts)}
   <button id="resetDirectory" class="btn">${t('Clear filters','ತೆರವುಗೊಳಿಸಿ')}</button></div>
   <div class="directoryFields">${fields.map(field=>optionList(...field)).join('')}</div>
   <div class="fields">${[1,4,6,7].map(index=>`<button data-group="${index}">${names[index]}</button>`).join('')}</div>
   <div class="resultHeading"><h2 id="title" aria-live="polite"></h2><div class="viewChoices">${views.map(([id,label])=>`<button data-view="${id}">${label}</button>`).join('')}</div></div>
   <div id="comparisonTray" hidden></div><dialog id="compareDialog"></dialog>
   <div id="grid"></div><p class="sub">${t('Pending cases do not establish guilt. A dash means data is unavailable.','ಬಾಕಿ ಪ್ರಕರಣಗಳು ಅಪರಾಧದ ಪುರಾವೆಯಲ್ಲ. ಮಾಹಿತಿ ಇಲ್ಲದಿದ್ದರೆ ಗೆರೆ ತೋರಿಸಲಾಗಿದೆ.')}</p>
  </section>`
  const groupButtons=document.querySelectorAll('[data-group]'),viewButtons=document.querySelectorAll('[data-view]')
  function update(){
   const active=fields.map(([id,,options])=>options.find(([key])=>String(key)===$(id).value)?.[2]).filter(Boolean)
   const rows=data.filter(member=>tests[filter](member)&&match(member,term)&&active.every(test=>test(member)))
   const order=sort||({1:'margin',2:'growth',3:'pending',4:'share',6:'growth',7:'assets',11:'assets'})[filter]
   const value={margin:member=>-member.margin,assets:member=>member.a,debt:member=>member.l,pending:member=>member.pending,share:member=>-share(member),growth:member=>member.growth}[order]
   if(value)rows.sort((left,right)=>(value(right)??-Infinity)-(value(left)??-Infinity))
   else if(term&&!order){
    const exact=member=>member.search.some(name=>norm(name)===norm(term))
    rows.sort((left,right)=>Number(exact(right))-Number(exact(left)))
   }
   for(const button of groupButtons)button.setAttribute('aria-pressed',+button.dataset.group===filter)
   for(const button of viewButtons)button.setAttribute('aria-pressed',button.dataset.view===view)
   $('title').textContent=names[filter]+' · '+rows.length
   results(rows)
  }
  $('memberQuery').value=term
  $('memberQuery').oninput=event=>{term=event.target.value.trim();update()}
  $('sort').value=sort
  $('sort').onchange=event=>{sort=event.target.value;update()}
  for(const [id] of fields){
   $(id).value=id==='part'?party:choices[id]||''
   $(id).onchange=event=>{
    if(id==='part')party=event.target.value
    else choices[id]=event.target.value
    update()
   }
  }
  for(const button of groupButtons)button.onclick=()=>{
   const next=+button.dataset.group
   filter=next===filter?0:next
   update()
  }
  for(const button of viewButtons)button.onclick=()=>{view=button.dataset.view;update()}
  $('resetDirectory').onclick=()=>{clear();overview()}
  update()
 }
 return {overview,clear}
})()
