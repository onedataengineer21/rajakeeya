const archiveView=(()=>{
const t=(e,k)=>kn?k:e,E=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const key=r=>r[0]+'-'+r[1],fmt=v=>v==null?'—':v.toLocaleString('en-IN',{maximumFractionDigits:2}),rs=v=>v==null?'—':'₹'+fmt(v)
const namesBySeat=new Map()
const clean=s=>s.toLowerCase().replace(/[^a-z0-9\u0c80-\u0cff]/g,'')
const place=r=>kn&&r[0]>2004?namesBySeat.get(r[3])||r[3]:r[3]
const who=r=>kn&&r[0]===2023&&find(r[1])?.n||r[2]
const linkFor=r=>r[16]?'https://billionballots.com/vidhan-sabha/KA/'+r[0]+'/KA-'+r[16]+'/':'https://myneta.info/'+({2008:'karnatka',2013:'karnataka',2018:'karnataka',2023:'Karnataka'}[r[0]])+r[0]+'/candidate.php?candidate_id='+r[1]
const title=()=>t('Candidate archive','ಅಭ್ಯರ್ಥಿಗಳ ದಾಖಲೆಗಳು')
const source=(url,label)=>'<a href="'+url+'" target="_blank" rel="noopener">'+label+' ↗</a>'
const yearList=[2023,2018,2013,2008,2004]
const state={q:'',y:'',p:'',c:'',f:'',sort:'',limit:30}
let results=false,groups,load,byId=new Map(),filings,related=new Map()
const winners=new Map()
function prepare(){
 data.forEach(d=>namesBySeat.set(d.c,seat(d)))
 filings=window.candidateRows.flat()
 const matches=new Map()
 for(let r of filings){
 if(r[16]&&r[10])winners.set(r[0]+'-'+r[16],r)
 if(r[0]===2004)continue
 const sig=[r[0],clean(r[2]),clean(r[3]),r[4]].join('|')
 if(!matches.has(sig))matches.set(sig,[])
 matches.get(sig).push(r)
 }
 for(let pair of matches.values()){
 if(pair.length!==2||!!pair[0][16]===!!pair[1][16])continue
 for(let r of pair)related.set(key(r),pair.find(a=>a!==r))
 }
 groups=window.candidateRows.map(rows=>{
 const unique=[...new Map(rows.map(r=>[r[0],r])).values()]
 const first=unique[0],last=unique.at(-1),span=last[0]-first[0]
 const diff=unique.every(u=>rows.every(r=>r[0]!==u[0]||r[8]===u[8]))&&span&&first[8]>0&&last[8]!=null?(last[8]/first[8]-1)*100:null
 const change=span>0&&new Set(rows.map(r=>r[4])).size>1
 const comeback=rows.some(record=>outcome(record)==='won'&&rows.some(previous=>previous[0]<record[0]&&outcome(previous)==='lost'))
 const persistent=span>0&&rows.every(record=>outcome(record)==='lost')
 const g={rows,years:unique.length,comeback,persistent,last,span,diff,change,ix:rows.map(r=>clean(r[2]+' '+who(r)+' '+r[3]+' '+place(r)+' '+r[4]))}
 for(let r of rows)byId.set(key(r),g)
 return g
 })
}
function open(page,a){
 if(!['candidates','candidate'].includes(page))return false
 for(let i of ['start','parties','stories','recordsNav'])$(i).className=''
 document.title=title()+' | ರಾಜಕೀಯ'
 $('main').innerHTML='<section class=ca id=archive aria-live=polite>'+t('Loading election records…','ದಾಖಲೆಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ…')+'</section>'
 if(!load)load=new Promise((resolve,reject)=>{
 let s=document.createElement('script');s.src='candidate-records.js';s.onload=()=>{prepare();resolve()};s.onerror=reject;document.head.append(s)
 })
 let hash=location.hash
 load.then(()=>{if(hash!==location.hash)return
 if(page==='candidate'&&byId.has(a))profile(byId.get(a),a)
 else if(page==='candidate')$('archive').innerHTML='<a href="#candidates">'+t('Record unavailable. Browse the archive','ದಾಖಲೆ ಲಭ್ಯವಿಲ್ಲ. ಪಟ್ಟಿಯನ್ನು ನೋಡಿ')+' →</a>'
 else {
 let mode=a==='results'
 if(mode!==results||!mode&&state.y==='2004')Object.assign(state,{q:'',y:'',c:'',p:'',f:'',sort:'',limit:30})
 results=mode
 if(results){
  const [,,id,year]=hash.split('/')
  const d=find(id)
  const winner=d&&winners.get(year+'-'+boundaries[d.id][0])
  if(winner)Object.assign(state,{q:'',y:year,c:winner[3],p:'',f:'',sort:'votes',limit:30})
 }
 browse()
 }
 }).catch(()=>{if($('archive'))$('archive').innerHTML='<a href="" onclick="location.reload();return false">'+t('Reload records','ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ')+'</a>'})
 return true
}
function opts(items){return items.map(([v,l])=>'<option value="'+E(v)+'">'+E(l)+'</option>').join('')}
function select(id,items){return '<select id="ac'+id+'" aria-label="'+items[0][1]+'">'+opts(items)+'</select>'}
const changed=()=>t('Different party tickets','ಬೇರೆ ಪಕ್ಷಗಳಿಂದ ಸ್ಪರ್ಧೆ')
function browse(){
 const subset=filings.filter(record=>!!record[16]===results)
 const parties=[...new Set(subset.map(record=>record[4]))].sort()
 const seats=[...new Set(subset.map(record=>record[3]))].sort()
 const sorts=results?[['',t('Latest election','ಇತ್ತೀಚಿನ ಚುನಾವಣೆ')],['votes',t('Most votes','ಹೆಚ್ಚಿನ ಮತಗಳು')],['gap',t('Closest runners-up','ಕಡಿಮೆ ಅಂತರದ ಸೋಲು')]]:
  [['',t('Latest election','ಇತ್ತೀಚಿನ ಚುನಾವಣೆ')],['a',t('Highest assets','ಹೆಚ್ಚಿನ ಆಸ್ತಿ')],['g',t('Highest growth (%)','ಹೆಚ್ಚಿನ ಏರಿಕೆ (%)')],['d',t('Highest liabilities','ಹೆಚ್ಚಿನ ಸಾಲ')]]
 const options=results?[
  ['',t('Contests','ಸ್ಪರ್ಧೆಗಳು')],['won',t('Winners','ವಿಜೇತರು')],['second',t('Runners-up','ಎರಡನೇ ಸ್ಥಾನ')],['close',t('Lost by under 1,000 votes','1,000ಕ್ಕಿಂತ ಕಡಿಮೆ ಅಂತರದ ಸೋಲು')]
 ]:[
  ['',t('Profiles','ವಿವರಗಳು')],['repeat',t('Multiple elections','ಬಹು ಚುನಾವಣೆಗಳು')],['switch',changed()],['comeback',t('Won after a loss','ಸೋಲಿನ ಬಳಿಕ ಗೆಲುವು')],
  ['persistent',t('Repeat runs, no wins on file','ಮರುಸ್ಪರ್ಧೆ, ಗೆಲುವು ದಾಖಲಾಗಿಲ್ಲ')],['education',t('Below graduate level','ಪದವಿಗಿಂತ ಕಡಿಮೆ')],['cases',t('Cases declared','ಘೋಷಿತ ಪ್ರಕರಣಗಳು')],['loan',t('Outstanding loans','ಬಾಕಿ ಸಾಲ')]
 ]
 $('archive').innerHTML=`<div class="explorerLead">
  <small>${t('Karnataka Assembly','ಕರ್ನಾಟಕ ವಿಧಾನಸಭೆ')} · ${results?'2004':'2008'}–2023</small>
  <h1>${title()}</h1>
  <p>${results?t('Explore every recorded contest, from winners to the closest runners-up.','ವಿಜೇತರಿಂದ ಅತಿ ಕಡಿಮೆ ಅಂತರದಲ್ಲಿ ಸೋತವರವರೆಗೆ ಚುನಾವಣಾ ಫಲಿತಾಂಶ ನೋಡಿ.'):t('Follow candidates across elections. Compare their party tickets, assets and results on file.','ಚುನಾವಣೆಗಳಾದ್ಯಂತ ಅಭ್ಯರ್ಥಿಗಳ ಪಕ್ಷ, ಆಸ್ತಿ ಮತ್ತು ಲಭ್ಯ ಫಲಿತಾಂಶಗಳನ್ನು ಹೋಲಿಸಿ.')}</p>
 </div>
 <div class="caModes">
  <a href="#candidates" ${results?'':'aria-current="page"'}>${t('Affidavits','ಪ್ರಮಾಣಪತ್ರಗಳು')} <span>2008–2023</span></a>
  <a href="#candidates/results" ${results?'aria-current="page"':''}>${t('Results','ಫಲಿತಾಂಶಗಳು')} <span>2004–2023</span></a>
 </div>
 <div class="caForm">
  <input id="acq" type="search" autocomplete="off" aria-label="${t('Search candidates','ಅಭ್ಯರ್ಥಿ ಹುಡುಕಿ')}" placeholder="${t('Name, constituency or party','ಹೆಸರು, ಕ್ಷೇತ್ರ ಅಥವಾ ಪಕ್ಷ')}">
  ${select('y',[['',t('All elections','ಎಲ್ಲ ಚುನಾವಣೆಗಳು')],...yearList.filter(year=>results||year>2004).map(year=>[year,year])])}
  ${select('p',[['',t('All parties','ಎಲ್ಲ ಪಕ್ಷಗಳು')],...parties.map(name=>[name,name])])}
  ${select('c',[['',t('All seats','ಎಲ್ಲ ಕ್ಷೇತ್ರಗಳು')],...seats.map(name=>[name,name])])}
 </div>
 <div class="metricKeys">${options.map(([id,label])=>`<button data-af="${id}"><b id="count-${id}"></b>${label}</button>`).join('')}</div>
 ${results?'':`<div class="caChips">
  <button data-af="15">${t('15-year comparisons','15 ವರ್ಷಗಳ ಹೋಲಿಕೆ')}</button>
  <button data-af="family">${t('Family assets','ಕುಟುಂಬದ ಆಸ್ತಿ')}</button>
  <button data-af="growth">${t('Assets doubled','ಆಸ್ತಿ ದ್ವಿಗುಣ')}</button>
 </div>`}
 <p class="caHint" id="acHint"></p>
 <div class="caBar"><b id="acCount" aria-live="polite"></b>
 ${select('sort',[...sorts,['n',t('Name A–Z','ಹೆಸರಿನ ಕ್ರಮ')]])}
 <button id="acReset">${t('Clear filters','ತೆರವುಗೊಳಿಸಿ')}</button></div>
 <div id="acRows"></div><button class="btn" id="acMore">${t('Show more','ಇನ್ನಷ್ಟು ನೋಡಿ')} ↓</button>${method()}`
 function clearSeatLink(){
  if(location.hash.startsWith('#candidates/results/'))history.replaceState(history.state,'','#candidates/results')
 }
 for(const id of ['q','y','p','c','sort']){
  const control=$('ac'+id)
  control.value=state[id]
  control.oninput=()=>{clearSeatLink();state[id]=control.value;state.limit=30;listing()}
 }
 for(const button of document.querySelectorAll('[data-af]'))button.onclick=()=>{
  state.f=state.f===button.dataset.af?'':button.dataset.af
  state.limit=30
  listing()
 }
 $('acReset').onclick=()=>{clearSeatLink();Object.assign(state,{q:'',p:'',y:'',c:'',f:'',sort:'',limit:30});browse()}
 $('acMore').onclick=()=>{state.limit+=30;listing()}
 listing()
}
function method(){return '<details class=caMethod><summary>'+t('Coverage, calculations and sources','ವ್ಯಾಪ್ತಿ, ಲೆಕ್ಕಾಚಾರ ಮತ್ತು ಮೂಲಗಳು')+'</summary><p>'+t('2004 has results only. MyNeta lists no analysed Assembly affidavits that year. For 2008–2023 this archive covers available general election filings, excluding by-elections. Missing filings can leave gaps. Names and qualifications follow the source.','2004ರಲ್ಲಿ ಫಲಿತಾಂಶ ಮಾತ್ರ. ಮೈನೇತಾದಲ್ಲಿ ಆ ವರ್ಷದ ವಿಧಾನಸಭಾ ಪ್ರಮಾಣಪತ್ರಗಳ ವಿಶ್ಲೇಷಣೆ ಇಲ್ಲ. 2008–2023ರ ಲಭ್ಯವಿರುವ ಸಾರ್ವತ್ರಿಕ ಚುನಾವಣಾ ಪ್ರಮಾಣಪತ್ರಗಳು ಮಾತ್ರ. ಉಪಚುನಾವಣೆಗಳನ್ನು ಸೇರಿಸಿಲ್ಲ. ಹೆಸರು ಮತ್ತು ವಿದ್ಯಾರ್ಹತೆ ಮೂಲದಲ್ಲಿರುವಂತೆ ನೀಡಲಾಗಿದೆ.')+'</p><p>'+t('Links between results and filings require a unique match on year, seat, party and name after removing punctuation and spaces. Only MyNeta-linked records are grouped across elections, with conflicting matches separated. Liabilities use the positive affidavit grand total where available, otherwise the MyNeta summary. Summary amounts differing by more than ₹3 appear separately. Asset breakdowns use declared or calculated totals that reconcile to the summary within ₹3. The same person may appear more than once. Growth compares the first and last linked gross household declarations in nominal rupees. A party change refers to election tickets, including independent runs. It does not establish when party membership changed.','ವರ್ಷ, ಕ್ಷೇತ್ರ, ಪಕ್ಷ ಮತ್ತು ಹೆಸರು ಹೊಂದಿದಾಗ ಮಾತ್ರ ಫಲಿತಾಂಶದ ಕೊಂಡಿ ನೀಡಲಾಗಿದೆ. ಮೈನೇತಾ ಜೋಡಿಸಿದ ದಾಖಲೆಗಳಲ್ಲಿ ಹೊಂದಿಕೆಯಾಗುವವುಗಳನ್ನು ಮಾತ್ರ ಒಟ್ಟುಗೂಡಿಸಲಾಗಿದೆ. ಬಾಧ್ಯತೆಗಳಿಗೆ ಪ್ರಮಾಣಪತ್ರದ ಧನಾತ್ಮಕ ಮೊತ್ತ ಅಥವಾ ಮೈನೇತಾ ಸಾರಾಂಶ ಬಳಸಲಾಗಿದೆ. ₹3ಕ್ಕಿಂತ ಹೆಚ್ಚು ವ್ಯತ್ಯಾಸವಿದ್ದಲ್ಲಿ ಎರಡನ್ನೂ ತೋರಿಸಲಾಗಿದೆ. ಒಟ್ಟು ಆಸ್ತಿಗೆ ₹3ರೊಳಗೆ ಹೊಂದುವ ಘೋಷಿತ ಅಥವಾ ಲೆಕ್ಕ ಹಾಕಿದ ಮೊತ್ತಗಳನ್ನು ಬಳಸಲಾಗಿದೆ. ಒಬ್ಬರೇ ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ಬಾರಿ ಕಾಣಿಸಬಹುದು. ಆಸ್ತಿ ಏರಿಕೆ ಮೊದಲ ಮತ್ತು ಕೊನೆಯ ಘೋಷಿತ ಆಸ್ತಿಯ ಹೋಲಿಕೆ. ಹಣದುಬ್ಬರಕ್ಕೆ ಸರಿಹೊಂದಿಸಿಲ್ಲ. ಪಕ್ಷ ಬದಲಾವಣೆ ಎಂದರೆ ಪಕ್ಷೇತರ ಸ್ಪರ್ಧೆ ಸೇರಿದಂತೆ ಬೇರೆ ಗುರುತಿನಿಂದ ಸ್ಪರ್ಧಿಸಿರುವುದು.')+'</p>'+source('https://myneta.info/state_assembly.php?state=Karnataka','ADR / MyNeta')+' · '+source('https://myneta.info/karnataka2004/','MyNeta 2004')+' · '+source('https://billionballots.com/vidhan-sabha/KA/2004/KA-1/','Billion Ballots')+' · '+source('https://web.archive.org/web/20101009151251/http://eci.nic.in/eci_main/SR_KeyHighLights/SE_2004/StatisticalReports_KT_2004.pdf','ECI 2004')+'</details>'}
function matches(record){
 return !!record[16]===results&&(!state.y||record[0]==state.y)&&(!state.p||state.p===record[4])&&(!state.c||state.c===record[3])
}
function change(g){
 return g.diff==null?'—':(g.diff>0?'+':'')+fmt(+g.diff.toFixed(1))+'%'
}
function resultFor(record){
 return record[16]?record:related.get(key(record))
}
function outcome(record){
 const result=resultFor(record)
 if(result)return result[10]?'won':'lost'
 return record[10]?'won':'unknown'
}
function badge(record){
 const status=outcome(record)
 const text=status==='won'?t('Won','ಗೆಲುವು'):status==='lost'?t('Lost','ಸೋಲು'):t('Result unlinked','ಫಲಿತಾಂಶ ಜೋಡಿಸಿಲ್ಲ')
 return `<span class="outcome ${status}">${text}</span>`
}
function runnerGap(record){
 if(!record[16]||record[1].split('-')[1]!=='2')return null
 const winner=winners.get(record[0]+'-'+record[16])
 return winner?winner[17]-record[17]:null
}
function listing(){
 const query=clean(state.q)
 const entries=[]
 for(const group of groups){
  const record=group.rows.findLast((row,index)=>matches(row)&&group.ix[index].includes(query))
  if(record)entries.push({g:group,r:record})
 }
 const filters=results?{
  won:({r})=>!!r[10],second:({r})=>runnerGap(r)!=null,
  close:({r})=>runnerGap(r)!=null&&runnerGap(r)<1000
 }:{
  repeat:({g})=>g.span>0,switch:({g})=>g.change,comeback:({g})=>g.comeback,persistent:({g})=>g.persistent,
  education:({r})=>mapLayers.belowGraduate(r[6]),cases:({r})=>r[5]>0,loan:({r})=>r[15]>0,
  family:({r})=>r[13]>0||r[14]>0,15:({g})=>g.span===15&&g.diff!=null,growth:({g})=>g.diff>=100
 }
 for(const button of document.querySelectorAll('[data-af]')){
  const id=button.dataset.af
  button.setAttribute('aria-pressed',id===state.f)
  const count=$('count-'+id)
  if(count)count.textContent=fmt(id?entries.filter(filters[id]).length:entries.length)
 }
 const result=state.f?entries.filter(filters[state.f]):entries
 const order=state.sort||(state.f==='close'?'gap':state.f==='growth'?'g':'')
 const sortValues={g:entry=>entry.g.diff,d:entry=>entry.r[9],a:entry=>entry.r[8],votes:entry=>entry.r[17],gap:entry=>-(runnerGap(entry.r)??Infinity)}
 const value=sortValues[order]||(({r})=>r[0])
 result.sort((left,right)=>(order==='n'?0:(value(right)??-Infinity)-(value(left)??-Infinity))||right.g.span-left.g.span||left.r[2].localeCompare(right.r[2]))
 $('acHint').textContent=results?t('One entry per contest. Runner-up gaps use the winning vote total for that seat and year.','ಪ್ರತಿ ಸ್ಪರ್ಧೆಗೆ ಒಂದು ದಾಖಲೆ. ಅದೇ ವರ್ಷದ ಕ್ಷೇತ್ರದ ವಿಜೇತರ ಮತಗಳಿಂದ ಅಂತರ ಲೆಕ್ಕ ಹಾಕಲಾಗಿದೆ.'):
  t('One latest matching filing per profile. Career filters and growth use all linked years. Only known results count toward comebacks or repeated losses. Cases do not establish guilt.','ಪ್ರತಿ ವಿವರಕ್ಕೆ ಹೊಂದುವ ಇತ್ತೀಚಿನ ಪ್ರಮಾಣಪತ್ರ. ಸ್ಪರ್ಧೆ ಮತ್ತು ಆಸ್ತಿ ಏರಿಕೆಗೆ ಎಲ್ಲ ಜೋಡಿಸಿದ ವರ್ಷಗಳ ಬಳಕೆ. ಸೋಲು ಮತ್ತು ಮರುಗೆಲುವಿಗೆ ಲಭ್ಯ ಫಲಿತಾಂಶಗಳು ಮಾತ್ರ. ಪ್ರಕರಣಗಳು ಅಪರಾಧದ ಪುರಾವೆಯಲ್ಲ.')
 if(state.f==='education')$('acHint').textContent+=t(' Other and missing qualifications are excluded.',' ಇತರೆ ಹಾಗೂ ಮಾಹಿತಿ ಇಲ್ಲದ ವಿದ್ಯಾರ್ಹತೆಗಳನ್ನು ಸೇರಿಸಿಲ್ಲ.')
 $('acCount').textContent=fmt(result.length)+(results?t(' contests',' ಸ್ಪರ್ಧೆಗಳು'):t(' profiles',' ವಿವರಗಳು'))
 const labels=results?[t('Candidate','ಅಭ್ಯರ್ಥಿ'),t('Contest','ಸ್ಪರ್ಧೆ'),t('Rank','ಸ್ಥಾನ'),t('Votes','ಮತಗಳು')]:
  [t('Candidate','ಅಭ್ಯರ್ಥಿ'),t('Contest','ಸ್ಪರ್ಧೆ'),t('Assets','ಆಸ್ತಿ'),t('Liabilities','ಸಾಲ'),t('Cases','ಪ್ರಕರಣಗಳು'),t('Growth','ಏರಿಕೆ')]
 const mode=results?' caResult':''
 const header='<div class="caHead'+mode+'">'+labels.map(label=>'<span>'+label+'</span>').join('')+'</div>'
 const rows=result.slice(0,state.limit).map(({g,r})=>{
  const gap=runnerGap(r)
  const values=results?[r[1].split('-')[1],fmt(r[17])]:[rs(r[8]),rs(r[9]),fmt(r[5]),change(g)]
  const extra=results?(gap==null?'':t('Lost by ','ಅಂತರ ')+fmt(gap)):E(r[6]||'—')+' · '+(g.span?g.rows[0][0]+' → '+g.last[0]:r[0])
  return `<a class="caRow${mode}" href="#candidate/${key(r)}">
   <span><b>${E(who(r))}</b><small>${extra}</small></span>
   <span>${E(place(r))}<small>${r[0]} · ${E(r[4])}</small>${badge(r)}</span>
   ${values.map((value,index)=>`<span data-label="${labels[index+2]}">${value}</span>`).join('')}
  </a>`
 }).join('')
 $('acRows').innerHTML=rows?header+rows:'<p>'+t('No matches. Try fewer filters or search using English spelling.','ಹೊಂದಾಣಿಕೆ ಇಲ್ಲ. ಕಡಿಮೆ ಆಯ್ಕೆಗಳನ್ನು ಬಳಸಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಹುಡುಕಿ.')+'</p>'
 $('acMore').hidden=result.length<=state.limit
}
function timeline(group,id){
 if(group.rows.length<2)return ''
 return `<section class="career"><h2>${t('Election timeline','ಚುನಾವಣಾ ಇತಿಹಾಸ')}</h2>
  <p>${t('Linked contests only. A missing result does not mean a loss.','ಜೋಡಿಸಿದ ಸ್ಪರ್ಧೆಗಳು ಮಾತ್ರ. ಫಲಿತಾಂಶ ಇಲ್ಲದಿರುವುದು ಸೋಲು ಎಂದರ್ಥವಲ್ಲ.')}</p>
  <div>${group.rows.map(record=>{
   const result=resultFor(record)
   return `<a href="#candidate/${key(record)}" ${key(record)===id?'aria-current="page"':''}>
    <b>${record[0]} · ${E(record[4])}</b>${badge(record)}
    <strong>${E(place(record))}</strong>
    <span>${result?fmt(result[17])+' '+t('votes','ಮತಗಳು'):'—'}</span>
    <span>${t('Assets','ಆಸ್ತಿ')} · ${rs(record[8])}</span>
   </a>`
  }).join('')}</div></section>`
}
function profile(g,id){
 const rows=g.rows,first=rows[0],d=rows.find(r=>key(r)===id)||g.last
 document.title=who(d)+' · '+title()+' | ರಾಜಕೀಯ'
 const early=!!d[16]
 const filing=early?related.get(key(d)):d
 const career=filing?byId.get(key(filing)):g
 if(results!==early)Object.assign(state,{q:'',p:'',y:'',c:'',f:'',sort:'',limit:30})
 results=early
 const max=Math.max(1,...rows.map(r=>r[8]||0))
 const metric=(k,v)=>'<div><span>'+k+'</span><b>'+v+'</b></div>'
 const growth=g.diff!=null?metric(first[0]+' → '+g.last[0]+' · '+t('Asset growth','ಆಸ್ತಿ ಏರಿಕೆ'),change(g)):''
 const cross=r=>related.has(key(r))?' <a href="#candidate/'+key(related.get(key(r)))+'">'+(r[16]?t('Matching affidavit','ಹೊಂದುವ ಪ್ರಮಾಣಪತ್ರ'):t('Matching result','ಹೊಂದುವ ಫಲಿತಾಂಶ'))+' →</a>':''
 const info=r=>'<div class=caSource>'+source(linkFor(r),r[16]?'Billion Ballots · '+r[0]:'ADR / MyNeta · '+r[0])+cross(r)+(r[0]===2023&&find(r[1])?' <a href="#mla/'+r[1]+'">'+t('MLA profile','ಶಾಸಕರ ವಿವರ')+' →</a>':'')+'</div>'
 const filed=r=>'<article class="caFiling panel"><small>'+E(place(r))+' · '+E(r[4])+'</small> '+badge(r)+'<h2>'+r[0]+' · '+E(who(r))+'</h2>'+(r[16]?metric(t('Votes','ಮತಗಳು'),fmt(r[17]))+metric(t('Position','ಸ್ಥಾನ'),r[1].split('-')[1])+(r[0]===2018&&[20,60,147,176].includes(r[16])?'<p>'+t('The 2018 winner’s vote total differs across sources. This page uses Billion Ballots.','2018ರ ವಿಜೇತರ ಮತಗಳ ಸಂಖ್ಯೆಯಲ್ಲಿ ಮೂಲಗಳ ನಡುವೆ ವ್ಯತ್ಯಾಸವಿದೆ. ಇಲ್ಲಿ ಬಿಲಿಯನ್ ಬ್ಯಾಲಟ್ಸ್ ಅಂಕಿ ಬಳಸಲಾಗಿದೆ.')+'</p>':'')+'<p>'+t('Vote totals from the constituency result. Financial details are listed under affidavits.','ಫಲಿತಾಂಶ ಮಾತ್ರ. ಆಸ್ತಿ ವಿವರಗಳಿಗೆ ಪ್ರಮಾಣಪತ್ರಗಳ ಪಟ್ಟಿಯಲ್ಲಿ ಹುಡುಕಿ.')+'</p>':[
 [t('Declared assets','ಘೋಷಿತ ಆಸ್ತಿ'),rs(r[8])],
 [t('Movable','ಚರಾಸ್ತಿ'),rs(r[11])],
 [t('Immovable','ಸ್ಥಿರಾಸ್ತಿ'),rs(r[12])],
 [t('Spouse’s assets','ಜೀವನ ಸಂಗಾತಿಯ ಆಸ್ತಿ'),rs(r[13])],
 [t('Dependants’ assets','ಅವಲಂಬಿತರ ಆಸ್ತಿ'),rs(r[14])],
 [t('Liabilities','ಬಾಧ್ಯತೆಗಳು'),rs(r[9])],
 ...(r[18]!=null?[[t('MyNeta summary liabilities','ಮೈನೇತಾ ಸಾರಾಂಶದ ಬಾಧ್ಯತೆಗಳು'),rs(r[18])]]:[]),
 [t('Reported loans','ಘೋಷಿತ ಸಾಲ'),rs(r[15])],
 [t('Assets less liabilities','ಬಾಧ್ಯತೆ ಕಳೆದ ಆಸ್ತಿ'),rs(r[8]!=null&&r[9]!=null?r[8]-r[9]:null)],
 [t('Declared criminal cases','ಘೋಷಿತ ಕ್ರಿಮಿನಲ್ ಪ್ರಕರಣಗಳು'),fmt(r[5])],
 [t('Education','ವಿದ್ಯಾರ್ಹತೆ'),E(r[6])],
 [t('Age at filing','ಸಲ್ಲಿಕೆಯ ವಯಸ್ಸು'),fmt(r[7])]
 ].map(pair=>metric(...pair)).join(''))+info(r)+'</article>'
 $('archive').innerHTML='<a class=crumb href="#candidates'+(early?'/results':'')+'">← '+title()+'</a><div class=caLead><small>'+d[0]+' · '+E(place(d))+' · '+E(d[4])+'</small><h1>'+E(who(d))+'</h1><div>'+metric(t('Contests on file','ಲಭ್ಯ ಸ್ಪರ್ಧೆಗಳು'),rows.length)+growth+(g.diff==null?'':metric(t('Change in rupees','ರೂಪಾಯಿಗಳಲ್ಲಿ ಬದಲಾವಣೆ'),rs(g.last[8]-first[8])))+metric(t('Party tickets','ಸ್ಪರ್ಧಿಸಿದ ಪಕ್ಷಗಳು'),rows.map(r=>r[0]+' '+E(r[4])).join(' → '))+'</div></div>'+
 timeline(career,filing?key(filing):id)+
 (early?'':'<h2>'+t('Declared household assets','ಕುಟುಂಬದ ಘೋಷಿತ ಆಸ್ತಿ')+'</h2><div class=caPlot>'+rows.map(r=>'<a href="#candidate/'+key(r)+'" '+(key(r)===id?'aria-current="page"':'')+'><span>'+r[0]+' · '+E(r[4])+'</span><div><i style="width:'+100*(r[8]||0)/max+'%"></i></div><b>'+rs(r[8])+'</b></a>').join('')+'</div><p class=caHint>'+t('Spouse and dependant figures are included in household totals. Loans are bank and financial institution dues, plus individual or entity loans where listed. The 2008 form shows institutional loans only. Cases are disclosures, not proof of guilt. A dash indicates missing or unreconciled data.','ಜೀವನ ಸಂಗಾತಿ ಹಾಗೂ ಅವಲಂಬಿತರ ಆಸ್ತಿ ಕುಟುಂಬದ ಒಟ್ಟು ಆಸ್ತಿಯಲ್ಲಿದೆ. ಸಾಲದಲ್ಲಿ ಬ್ಯಾಂಕ್ ಹಾಗೂ ಹಣಕಾಸು ಸಂಸ್ಥೆಗಳ ಸಾಲ ಮತ್ತು ಲಭ್ಯವಿರುವ ವ್ಯಕ್ತಿ ಅಥವಾ ಸಂಸ್ಥೆಗಳ ಸಾಲ ಸೇರಿವೆ. 2008ರಲ್ಲಿ ಸಾಂಸ್ಥಿಕ ಸಾಲ ಮಾತ್ರ. ಪ್ರಕರಣಗಳು ಅಪರಾಧದ ಪುರಾವೆಯಲ್ಲ. ಗೆರೆ ಎಂದರೆ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ ಅಥವಾ ಮೊತ್ತ ಹೊಂದಿಕೆಯಾಗಿಲ್ಲ.')+'</p>')+
 '<div class=caFiles>'+[d,...rows.slice().reverse().filter(x=>x!==d)].map(filed).join('')+'</div>'+method()
}
function search(submit){
 if(!['#candidates','#candidate'].includes(location.hash.split('/')[0]))return false
 const s=$('q').value
 if(submit){Object.assign(state,{q:s,y:'',c:'',p:'',f:'',limit:30});route(results?'candidates/results':'candidates');return true}
 if(groups)$('matches').innerHTML=s.trim()?groups.filter(g=>!!g.last[16]===results&&g.ix.some(i=>i.includes(clean(s)))).slice(0,8).map(g=>'<button type=button onclick="route(\'candidate/'+key(g.last)+'\')">'+E(who(g.last))+' · '+g.last[0]+' · '+E(place(g.last))+'</button>').join(''):''
 return true
}
return {open,search}
})()
