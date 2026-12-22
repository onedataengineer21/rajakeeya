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
function prepare(){
 data.forEach(d=>namesBySeat.set(d.c,seat(d)))
 filings=window.candidateRows.flat()
 const matches=new Map()
 for(let r of filings){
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
 const g={rows,last,span,diff,change,ix:rows.map(r=>clean(r[2]+' '+who(r)+' '+r[3]+' '+place(r)+' '+r[4]))}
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
 browse()
 }
 }).catch(()=>{if($('archive'))$('archive').innerHTML='<a href="" onclick="location.reload();return false">'+t('Reload records','ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ')+'</a>'})
 return true
}
function opts(items){return items.map(([v,l])=>'<option value="'+E(v)+'">'+E(l)+'</option>').join('')}
function select(id,items){return '<select id="ac'+id+'" aria-label="'+items[0][1]+'">'+opts(items)+'</select>'}
const changed=()=>t('Different party tickets','ಬೇರೆ ಪಕ್ಷಗಳಿಂದ ಸ್ಪರ್ಧೆ')
function browse(){
 let subset=filings.filter(r=>!!r[16]===results),parties=[...new Set(subset.map(r=>r[4]))].sort(),seats=[...new Set(subset.map(r=>r[3]))].sort()
 const linked=groups.filter(g=>g.span),full=linked.filter(g=>g.span===15&&g.diff!=null)
 const stats=results?[[fmt(subset.length),t('Contest entries','ಸ್ಪರ್ಧೆಗಳು')],[yearList.length,t('Elections','ಚುನಾವಣೆಗಳು')],[224,t('Seats per election','ಪ್ರತಿ ಚುನಾವಣೆಯ ಕ್ಷೇತ್ರಗಳು')]]:[[fmt(filings.filter(r=>!r[16]).length),t('Affidavit entries','ಪ್ರಮಾಣಪತ್ರಗಳು')],[fmt(linked.length),t('Profiles across elections','ಬಹು ಚುನಾವಣೆಗಳ ವಿವರ')],[fmt(full.length),t('15-year comparisons','15 ವರ್ಷಗಳ ಹೋಲಿಕೆ')]]
 $('archive').innerHTML='<div class=caLead><small>'+t('Karnataka Assembly · 2004 – 2023','ಕರ್ನಾಟಕ ವಿಧಾನಸಭೆ · 2004 – 2023')+'</small><h1>'+title()+'</h1><p>'+t('Follow a candidate across elections, including contests they lost.','ಗೆದ್ದ ಮತ್ತು ಸೋತ ಚುನಾವಣೆಗಳಲ್ಲಿ ಅಭ್ಯರ್ಥಿಯ ವಿವರಗಳನ್ನು ಹೋಲಿಸಿ.')+'</p><div>'+stats.map(([v,l])=>'<span><b>'+v+'</b>'+l+'</span>').join('')+'</div></div><div class=caModes><a href="#candidates" '+(!results?'aria-current="page"':'')+'>'+t('Affidavits','ಪ್ರಮಾಣಪತ್ರಗಳು')+' <span>2008–2023</span></a><a href="#candidates/results" '+(results?'aria-current="page"':'')+'>'+t('Results','ಫಲಿತಾಂಶ')+' <span>2004–2023</span></a></div><div class=caForm><input id=acq type=search autocomplete=off aria-label="'+t('Search candidates','ಅಭ್ಯರ್ಥಿಗಳನ್ನು ಹುಡುಕಿ')+'" placeholder="'+t('Name, constituency or party','ಹೆಸರು, ಕ್ಷೇತ್ರ ಅಥವಾ ಪಕ್ಷ')+'">'+select('y',[['',t('All elections','ಎಲ್ಲ ಚುನಾವಣೆಗಳು')],...yearList.filter(y=>results||y>2004).map(y=>[y,y])])+select('p',[['',t('All parties','ಎಲ್ಲ ಪಕ್ಷಗಳು')],...parties.map(p=>[p,p])])+select('c',[['',t('All seats','ಎಲ್ಲ ಕ್ಷೇತ್ರಗಳು')],...seats.map(c=>[c,c])])+'</div><div class=caChips>'+[['',t('All candidates','ಎಲ್ಲ ಅಭ್ಯರ್ಥಿಗಳು')],['15',t('15 years','15 ವರ್ಷ')],['repeat',t('Repeat candidates','ಮತ್ತೆ ಸ್ಪರ್ಧಿಸಿದವರು')],['switch',changed()],['cases',t('Cases declared','ಘೋಷಿತ ಪ್ರಕರಣಗಳು')],['loan',t('Outstanding loans','ಬಾಕಿ ಸಾಲ')],['family',t('Family assets','ಕುಟುಂಬದ ಆಸ್ತಿ')]].map(([f,l])=>'<button data-af="'+f+'">'+l+'</button>').join('')+'</div><p class=caHint id=acHint></p><div class=caBar><b id=acCount></b>'+select('sort',[['',t('Latest election','ಇತ್ತೀಚಿನ ಚುನಾವಣೆ')],['a',t('Highest assets','ಅತಿ ಹೆಚ್ಚು ಆಸ್ತಿ')],['g',t('Highest growth (%)','ಅತಿ ಹೆಚ್ಚು ಏರಿಕೆ (%)')],['d',t('Highest liabilities','ಅತಿ ಹೆಚ್ಚು ಸಾಲ')],['n',t('Name A–Z','ಹೆಸರು A–Z')]])+'<button id=acReset>'+t('Clear filters','ಮರುಹೊಂದಿಸಿ')+'</button></div><div id=acRows></div><button class=btn id=acMore>'+t('Show more','ಇನ್ನಷ್ಟು ನೋಡಿ')+' ↓</button>'+method()
 document.querySelector('.caChips').hidden=results
 $('acsort').hidden=results
 for(let id of ['q','y','p','c','sort']){
 let el=$('ac'+id);el.value=state[id];el.oninput=()=>{state[id]=el.value;state.limit=30;listing()}
 }
 for(let b of document.querySelectorAll('[data-af]'))b.onclick=()=>{state.f=b.dataset.af;state.limit=30;listing()}
 $('acReset').onclick=()=>{Object.assign(state,{q:'',p:'',y:'',c:'',f:'',sort:'',limit:30});browse()}
 $('acMore').onclick=()=>{state.limit+=30;listing()}
 listing()
}
function method(){return '<details class=caMethod><summary>'+t('Coverage, calculations and sources','ವ್ಯಾಪ್ತಿ, ಲೆಕ್ಕಾಚಾರ ಮತ್ತು ಮೂಲಗಳು')+'</summary><p>'+t('2004 has results only. MyNeta lists no analysed Assembly affidavits that year. For 2008–2023 this archive covers available general election filings, excluding by-elections. Missing filings can leave gaps. Names and qualifications follow the source.','2004ರಲ್ಲಿ ಫಲಿತಾಂಶ ಮಾತ್ರ. ಮೈನೇತಾದಲ್ಲಿ ಆ ವರ್ಷದ ವಿಧಾನಸಭಾ ಪ್ರಮಾಣಪತ್ರಗಳ ವಿಶ್ಲೇಷಣೆ ಇಲ್ಲ. 2008–2023ರ ಲಭ್ಯವಿರುವ ಸಾರ್ವತ್ರಿಕ ಚುನಾವಣಾ ಪ್ರಮಾಣಪತ್ರಗಳು ಮಾತ್ರ. ಉಪಚುನಾವಣೆಗಳನ್ನು ಸೇರಿಸಿಲ್ಲ. ಹೆಸರು ಮತ್ತು ವಿದ್ಯಾರ್ಹತೆ ಮೂಲದಲ್ಲಿರುವಂತೆ ನೀಡಲಾಗಿದೆ.')+'</p><p>'+t('Links between results and filings require a unique match on year, seat, party and name after removing punctuation and spaces. Only MyNeta-linked records are grouped across elections, with conflicting matches separated. Liabilities use the positive affidavit grand total where available, otherwise the MyNeta summary. Summary amounts differing by more than ₹3 appear separately. Asset breakdowns use declared or calculated totals that reconcile to the summary within ₹3. The same person may appear more than once. Growth compares the first and last linked gross household declarations in nominal rupees. A party change refers to election tickets, including independent runs. It does not establish when party membership changed.','ವರ್ಷ, ಕ್ಷೇತ್ರ, ಪಕ್ಷ ಮತ್ತು ಹೆಸರು ಹೊಂದಿದಾಗ ಮಾತ್ರ ಫಲಿತಾಂಶದ ಕೊಂಡಿ ನೀಡಲಾಗಿದೆ. ಮೈನೇತಾ ಜೋಡಿಸಿದ ದಾಖಲೆಗಳಲ್ಲಿ ಹೊಂದಿಕೆಯಾಗುವವುಗಳನ್ನು ಮಾತ್ರ ಒಟ್ಟುಗೂಡಿಸಲಾಗಿದೆ. ಬಾಧ್ಯತೆಗಳಿಗೆ ಪ್ರಮಾಣಪತ್ರದ ಧನಾತ್ಮಕ ಮೊತ್ತ ಅಥವಾ ಮೈನೇತಾ ಸಾರಾಂಶ ಬಳಸಲಾಗಿದೆ. ₹3ಕ್ಕಿಂತ ಹೆಚ್ಚು ವ್ಯತ್ಯಾಸವಿದ್ದಲ್ಲಿ ಎರಡನ್ನೂ ತೋರಿಸಲಾಗಿದೆ. ಒಟ್ಟು ಆಸ್ತಿಗೆ ₹3ರೊಳಗೆ ಹೊಂದುವ ಘೋಷಿತ ಅಥವಾ ಲೆಕ್ಕ ಹಾಕಿದ ಮೊತ್ತಗಳನ್ನು ಬಳಸಲಾಗಿದೆ. ಒಬ್ಬರೇ ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ಬಾರಿ ಕಾಣಿಸಬಹುದು. ಆಸ್ತಿ ಏರಿಕೆ ಮೊದಲ ಮತ್ತು ಕೊನೆಯ ಘೋಷಿತ ಆಸ್ತಿಯ ಹೋಲಿಕೆ. ಹಣದುಬ್ಬರಕ್ಕೆ ಸರಿಹೊಂದಿಸಿಲ್ಲ. ಪಕ್ಷ ಬದಲಾವಣೆ ಎಂದರೆ ಪಕ್ಷೇತರ ಸ್ಪರ್ಧೆ ಸೇರಿದಂತೆ ಬೇರೆ ಗುರುತಿನಿಂದ ಸ್ಪರ್ಧಿಸಿರುವುದು.')+'</p>'+source('https://myneta.info/state_assembly.php?state=Karnataka','ADR / MyNeta')+' · '+source('https://myneta.info/karnataka2004/','MyNeta 2004')+' · '+source('https://billionballots.com/vidhan-sabha/KA/2004/KA-1/','Billion Ballots')+' · '+source('https://web.archive.org/web/20101009151251/http://eci.nic.in/eci_main/SR_KeyHighLights/SE_2004/StatisticalReports_KT_2004.pdf','ECI 2004')+'</details>'}
function matches(r){
 return !!r[16]===results&&(!state.y||r[0]==state.y)&&(!state.p||state.p===r[4])&&(!state.c||state.c===r[3])&&(state.f!=='cases'||r[5]>0)&&(state.f!=='loan'||r[15]>0)&&(state.f!=='family'||r[13]>0||r[14]>0)
}
function change(g){
 return g.diff==null?'—':(g.diff>0?'+':'')+fmt(+g.diff.toFixed(1))+'%'
}
function listing(){
 let result=[],q=clean(state.q)
 for(let g of groups){
 if(state.f==='15'&&(g.span!==15||g.diff==null)||state.f==='switch'&&!g.change||state.f==='repeat'&&!g.span)continue
 let r=g.rows.findLast((x,i)=>matches(x)&&g.ix[i].includes(q))
 if(r)result.push({g,r})
 }
 let val=({r,g})=>state.sort==='g'?g.diff:state.sort==='d'?r[9]:state.sort==='a'?r[8]:r[0]
 result.sort((a,b)=>(state.sort==='n'?0:(val(b)??-Infinity)-(val(a)??-Infinity))||b.g.span-a.g.span||a.r[2].localeCompare(b.r[2]))
 for(let b of document.querySelectorAll('[data-af]'))b.setAttribute('aria-pressed',b.dataset.af===state.f)
 $('acHint').textContent=results?t('One entry per contest. Results and affidavits are listed separately to avoid matching by name alone.','ಪ್ರತಿ ಸ್ಪರ್ಧೆಗೂ ಪ್ರತ್ಯೇಕ ದಾಖಲೆ. ಹೆಸರು ಮಾತ್ರ ಆಧರಿಸಿ ಜೋಡಿಸದಿರಲು ಫಲಿತಾಂಶ ಮತ್ತು ಪ್ರಮಾಣಪತ್ರಗಳನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ನೀಡಲಾಗಿದೆ.'):t('Latest matching contest shown. Growth uses all linked years. Coverage varies by seat. Shrirangapattana (2013) is missing from MyNeta’s list.','ಹೊಂದುವ ಇತ್ತೀಚಿನ ಸ್ಪರ್ಧೆ · ಏರಿಕೆಗೆ ಎಲ್ಲ ಲಭ್ಯ ವರ್ಷಗಳ ಹೋಲಿಕೆ. ಮೈನೇತಾ ಪಟ್ಟಿಯಲ್ಲಿ ಶ್ರೀರಂಗಪಟ್ಟಣದ (2013) ಮಾಹಿತಿ ಇಲ್ಲ.')
 $('acCount').textContent=fmt(result.length)+t(' profiles',' ವಿವರಗಳು')
 if(results){
 $('acCount').textContent=fmt(result.length)+t(' contests',' ಸ್ಪರ್ಧೆಗಳು')
 $('acRows').innerHTML=result.length?'<div class="caHead caResult">'+[t('Candidate','ಅಭ್ಯರ್ಥಿ'),t('Contest','ಸ್ಪರ್ಧೆ'),t('Rank','ಸ್ಥಾನ'),t('Votes','ಮತಗಳು')].map(v=>'<span>'+v+'</span>').join('')+'</div>'+result.slice(0,state.limit).map(({r})=>'<a class="caRow caResult" href="#candidate/'+key(r)+'"><span><b>'+E(r[2])+'</b><small>'+E(r[4])+'</small></span><span>'+E(r[3])+'<small>'+r[0]+'</small></span><span data-label="'+t('Rank','ಸ್ಥಾನ')+'">'+r[1].split('-')[1]+'</span><span data-label="'+t('Votes','ಮತಗಳು')+'">'+fmt(r[17])+'</span></a>').join(''):t('No matching contests','ಹೊಂದುವ ಸ್ಪರ್ಧೆಗಳಿಲ್ಲ')
 $('acMore').hidden=result.length<=state.limit
 return
 }
 let labels=[t('Candidate','ಅಭ್ಯರ್ಥಿ'),t('Contest','ಸ್ಪರ್ಧೆ'),t('Assets','ಆಸ್ತಿ'),t('Liabilities','ಸಾಲ'),t('Cases','ಪ್ರಕರಣಗಳು'),t('Growth','ಏರಿಕೆ')]
 $('acRows').innerHTML=result.length?'<div class=caHead>'+labels.map(l=>'<span>'+l+'</span>').join('')+'</div>'+result.slice(0,state.limit).map(({r,g})=>'<a class=caRow href="#candidate/'+key(r)+'"><span><b>'+E(who(r))+'</b><small>'+[...new Set(g.rows.map(x=>x[0]))].join(' · ')+'</small></span><span>'+E(place(r))+'<small>'+r[0]+' · '+E(r[4])+'</small></span>'+[rs(r[8]),rs(r[9]),fmt(r[5]),change(g)].map((v,i)=>'<span data-label="'+labels[i+2]+'">'+v+'</span>').join('')+'</a>').join(''):'<p>'+t('No matching profiles. Try fewer filters or search using English spelling.','ಹೊಂದುವ ವಿವರಗಳಿಲ್ಲ. ಆಯ್ಕೆಗಳನ್ನು ಕಡಿಮೆ ಮಾಡಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಹುಡುಕಿ.')+'</p>'
 $('acMore').hidden=result.length<=state.limit
}
function profile(g,id){
 const rows=g.rows,first=rows[0],d=rows.find(r=>key(r)===id)||g.last
 document.title=who(d)+' · '+title()+' | ರಾಜಕೀಯ'
 const early=!!d[16];results=early
 const max=Math.max(1,...rows.map(r=>r[8]||0))
 const metric=(k,v)=>'<div><span>'+k+'</span><b>'+v+'</b></div>'
 const growth=g.diff!=null?metric(first[0]+' → '+g.last[0]+' · '+t('Asset growth','ಆಸ್ತಿ ಏರಿಕೆ'),change(g)):''
 const cross=r=>related.has(key(r))?' <a href="#candidate/'+key(related.get(key(r)))+'">'+(r[16]?t('Matching affidavit','ಹೊಂದುವ ಪ್ರಮಾಣಪತ್ರ'):t('Matching result','ಹೊಂದುವ ಫಲಿತಾಂಶ'))+' →</a>':''
 const info=r=>'<div class=caSource>'+source(linkFor(r),r[16]?'Billion Ballots · '+r[0]:'ADR / MyNeta · '+r[0])+cross(r)+(r[0]===2023&&find(r[1])?' <a href="#mla/'+r[1]+'">'+t('MLA profile','ಶಾಸಕರ ವಿವರ')+' →</a>':'')+'</div>'
 const filed=r=>'<article class="caFiling panel"><small>'+E(place(r))+' · '+E(r[4])+(r[10]?' · '+t('Won','ಗೆಲುವು'):'')+'</small><h2>'+r[0]+' · '+E(who(r))+'</h2>'+(r[16]?metric(t('Votes','ಮತಗಳು'),fmt(r[17]))+metric(t('Position','ಸ್ಥಾನ'),r[1].split('-')[1])+(r[0]===2018&&[20,60,147,176].includes(r[16])?'<p>'+t('The 2018 winner’s vote total differs across sources. This page uses Billion Ballots.','2018ರ ವಿಜೇತರ ಮತಗಳ ಸಂಖ್ಯೆಯಲ್ಲಿ ಮೂಲಗಳ ನಡುವೆ ವ್ಯತ್ಯಾಸವಿದೆ. ಇಲ್ಲಿ ಬಿಲಿಯನ್ ಬ್ಯಾಲಟ್ಸ್ ಅಂಕಿ ಬಳಸಲಾಗಿದೆ.')+'</p>':'')+'<p>'+t('Vote totals from the constituency result. Financial details are listed under affidavits.','ಫಲಿತಾಂಶ ಮಾತ್ರ. ಆಸ್ತಿ ವಿವರಗಳಿಗೆ ಪ್ರಮಾಣಪತ್ರಗಳ ಪಟ್ಟಿಯಲ್ಲಿ ಹುಡುಕಿ.')+'</p>':[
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
