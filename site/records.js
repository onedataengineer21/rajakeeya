const civic=(()=>{
const t=(e,k)=>kn?k:e,R=d=>recordsData[d.id],gowda=['7187','7323']
for(const d of data)if(gowda.includes(d.id))d.f='Father · H. D. Deve Gowda'
const source=d=>gowda.includes(d.id)?'https://www.hindustantimes.com/cities/bengaluru-news/gowda-family-tree-exploring-3-generations-of-hd-deve-gowda-family-amid-prajwal-revanna-sexual-harassment-case-101714631936139.html':d.id==='8383'?nd:ie
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const prs='https://prsindia.org/files/mlatrack/karnataka/16/karnataka_assembly_term_16.csv'
const period=()=>t('20 May 2023 – 19 Dec 2024','20 ಮೇ 2023 – 19 ಡಿಸೆಂಬರ್ 2024')
const attendance=d=>{
let [,v,m,end]=R(d)
return '<b>'+(v==null?t('Unavailable','ಲಭ್ಯವಿಲ್ಲ'):v+'%')+'</b>'+(v==null?'':'<meter min="0" max="100" value="'+v+'"></meter>')+(m?' · '+t('Minister during term','ಅವಧಿಯಲ್ಲಿ ಸಚಿವರು'):'')+(end&&end<'2024-12-20'?' · '+t('Ended ','ಅವಧಿ ಮುಕ್ತಾಯ ')+end:'')
}
const wiki=y=>link('https://en.wikipedia.org/wiki/'+y+'_Karnataka_Legislative_Assembly_election','Wikipedia '+y)
const row=(l,r)=>'<div class="rrow"><div>'+l+'</div><div>'+r+'</div></div>'
function tickets(d){
const when=x=>x[3].match(/-(20\d\d)$/)?.[1]||x[0]
let event=['8465','7394','7415','6919','7760','7531'].includes(d.id)?link('https://indianexpress.com/article/cities/bangalore/karnataka-bengaluru-news-live-17-disqualified-mlas-join-bjp-bypolls-candidates-announce-congress-jds-6118930/lite/',t('Joined BJP · 14 Nov 2019','ಬಿಜೆಪಿ ಸೇರ್ಪಡೆ · 14 ನವೆಂಬರ್ 2019')):d.id==='7828'?link('https://www.newindianexpress.com/states/karnataka/2023/Apr/14/denied-bjp-ticket-former-deputy-cm-savadi-joins-congress-in-poll-bound-karnataka-2565937.html',t('Joined INC · 14 Apr 2023','ಕಾಂಗ್ರೆಸ್ ಸೇರ್ಪಡೆ · 14 ಏಪ್ರಿಲ್ 2023')):''
return R(d)[4].slice().sort((a,b)=>when(a)-when(b)||a[3].length-b[3].length).map(x=>link('https://myneta.info/'+(x[0]=='2008'?'karnatka':'karnataka')+x[0]+'/candidate.php?candidate_id='+x[1],when(x)+' '+esc(x[2]))).concat('2023 '+short(d)).join(' → ')+(event?'<br>'+event:'')
}
const pages=()=>({attendance:t('Attendance','ಹಾಜರಾತಿ'),funds:t('Local funds','ಸ್ಥಳೀಯ ಅನುದಾನ'),history:t('Election archive','ಚುನಾವಣಾ ಫಲಿತಾಂಶ'),party:t('Party changes','ಪಕ್ಷ ಬದಲಾವಣೆ'),family:t('Political families','ರಾಜಕೀಯ ಕುಟುಂಬಗಳು')})
const tabs=key=>'<div class="rtabs">'+Object.entries(pages()).map(([k,v])=>'<a '+(k===key?'aria-current="page"':'')+' href="#records/'+k+'">'+v+'</a>').join('')+'</div>'
function seatHistory(d){
 const old=poll18[d.id]
 const gap=d.margin-old.margin
 const history=[...recordsData[d.id][0],[2023,d.n,short(d)]]
 const years=history.map(([year,name,party])=>{
  const href='#candidates/results/'+d.id+'/'+year
  return `<a href="${href}"><small>${year} ↗</small><strong>${esc(party)}</strong><span>${esc(name)}</span></a>`
 }).join('')
 return `<section class="seatHistory"><div class="chartHead"><div><small>AC ${boundaries[d.id][0]} · ${seat(d)}</small>
  <h2>${t('Who won this seat?','ಈ ಕ್ಷೇತ್ರದಲ್ಲಿ ಗೆದ್ದವರು ಯಾರು?')}</h2></div>
  <a class="btn" href="#candidates/results/${d.id}/2023">${t('All 2023 results','2023ರ ಎಲ್ಲಾ ಫಲಿತಾಂಶಗಳು')} →</a></div>
  <div class="seatYears">${years}</div>
  <div class="gapTrend"><b>${t('Winning margin','ಗೆಲುವಿನ ಅಂತರ')}</b>
  ${[[2018,old.margin],[2023,d.margin]].map(([year,v])=>`<div>${year}<span class="scale"><i style="width:${100*v/Math.max(old.margin,d.margin,1)}%"></i></span><b>${num(v)}</b></div>`).join('')}
  <a href="#elections/${d.id}">${t('Margin change','ಮತಗಳ ಅಂತರದಲ್ಲಿ ಬದಲಾವಣೆ')} ${gap>0?'+':''}${num(gap)} →</a></div>
  <p>${t('General elections only','ಸಾರ್ವತ್ರಿಕ ಚುನಾವಣೆಗಳು ಮಾತ್ರ')} · ${history.slice(0,-1).map(([year])=>wiki(year)).join(' · ')} · <a href="#sources">${t('Sources and limitations','ಮೂಲಗಳು ಮತ್ತು ಮಿತಿಗಳು')}</a></p></section>`
}
function profile(d){
 document.querySelector('main .stats').insertAdjacentHTML('afterend',seatHistory(d))
$('main').insertAdjacentHTML('beforeend','<section class="rec panel"><small>'+seat(d)+'</small><h2>'+pages().attendance+'</h2>'+row(link(prs,'PRS · '+period()),attendance(d))+'<h2>'+t('Winning tickets for this MLA','ಈ ಶಾಸಕರು ಗೆದ್ದ ಪಕ್ಷಗಳು')+'</h2>'+tickets(d)+tabs('')+'</section>')
}
function funds(){
let fields=[t('Allocation','ಹಂಚಿಕೆ'),t('Released','ಬಿಡುಗಡೆ'),t('Spent','ವೆಚ್ಚ'),t('Works recommended','ಶಿಫಾರಸು ಮಾಡಿದ ಕಾಮಗಾರಿಗಳು'),t('Completed','ಪೂರ್ಣಗೊಂಡವು')]
return '<p>'+t('KLLADS statewide totals for legislators as of January 2026. Individual MLA spending is unavailable. The second year was still in progress.','ಜನವರಿ 2026ರವರೆಗೆ ಶಾಸಕರ ಸ್ಥಳೀಯ ಪ್ರದೇಶಾಭಿವೃದ್ಧಿ ಯೋಜನೆಯ ರಾಜ್ಯದ ಒಟ್ಟು ಲೆಕ್ಕ. ಪ್ರತ್ಯೇಕ ಶಾಸಕರ ವೆಚ್ಚ ಲಭ್ಯವಿಲ್ಲ. ಎರಡನೇ ವರ್ಷ ಇನ್ನೂ ಮುಗಿದಿರಲಿಲ್ಲ.')+'</p><div class="rfunds">'+[['2024–25',600,595,516.37,10454,1900],['2025–26',600,594,253.54,5001,121]].map(([y,...v])=>'<div class=panel><small>'+y+'</small><h2>'+(100*v[2]/v[1]).toFixed(1)+'% '+t('of releases spent','ಬಿಡುಗಡೆಯಾದ ಹಣದಲ್ಲಿ ವೆಚ್ಚ')+'</h2><meter max="'+v[1]+'" value="'+v[2]+'"></meter>'+fields.map((s,i)=>row(s,i<3?'₹'+v[i]+t(' crore',' ಕೋಟಿ'):v[i].toLocaleString('en-IN'))).join('')+'</div>').join('')+'</div><p>'+link('https://nithinpalal.com/satyameva-jayate/state-economic-surveys/karnataka/2025-26/12',t('Karnataka Economic Survey 2025–26 · §12.3.6','ಕರ್ನಾಟಕ ಆರ್ಥಿಕ ಸಮೀಕ್ಷೆ 2025–26 · §12.3.6'))+'</p>'
}
function open(page,k,y){
$('recordsNav').className=page==='records'?'on':''
if(page!=='records')return false
for(let id of ['start','stories','parties'])$(id).className=''
if(!Object.hasOwn(pages(),k))k='attendance'
document.title=pages()[k]+' | ರಾಜಕೀಯ'
let h='<section class=rec><small>'+t('Karnataka Assembly · Records','ಕರ್ನಾಟಕ ವಿಧಾನಸಭೆ · ದಾಖಲೆಗಳು')+'</small><h1>'+pages()[k]+'</h1>'+tabs(k)
let entries=[]
if(k==='funds'){$('main').innerHTML=h+funds()+'</section>';return true}
if(k==='attendance'){
h+='<p>'+period()+' · '+link(prs,'PRS Legislative Research · CSV')+' · '+link('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+'</p>'+t('2023 winners, sorted by reported attendance. Roles and partial terms affect comparability. PRS provides no question or debate counts in this file.','2023ರ ವಿಜೇತರು ಹಾಜರಾತಿ ಕ್ರಮದಲ್ಲಿ. ಹುದ್ದೆ ಮತ್ತು ಅವಧಿಯ ವ್ಯತ್ಯಾಸ ಹೋಲಿಕೆಯ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರುತ್ತದೆ. ಈ ಕಡತದಲ್ಲಿ ಪ್ರಶ್ನೆ ಹಾಗೂ ಚರ್ಚೆಗಳ ಸಂಖ್ಯೆ ಲಭ್ಯವಿಲ್ಲ.')
entries=data.slice().sort((a,b)=>(R(b)[1]??-1)-(R(a)[1]??-1)).map(d=>row(person(d),attendance(d)))
}
if(k==='history'){
let years=[2023,2018,2013,2008,2004,1999,1994]
y=years.includes(+y)?+y:2023
h+='<div class=rtabs>'+years.map(a=>'<a href="#records/history/'+a+'" '+(a===y?'aria-current="page"':'')+'>'+a+'</a>').join('')+'</div>'+t('General elections only. Boundaries changed in 2008. Earlier names are shown as published.','ಸಾರ್ವತ್ರಿಕ ಚುನಾವಣೆಗಳು ಮಾತ್ರ. 2008ರಲ್ಲಿ ಕ್ಷೇತ್ರಗಳ ಗಡಿ ಬದಲಾಗಿದೆ. ಹಳೆಯ ಹೆಸರುಗಳು ಮೂಲದಲ್ಲಿರುವಂತಿವೆ.')+'<p>'+(y===2023?link('https://myneta.info/Karnataka2023/index.php?action=show_winners','MyNeta'):wiki(y)+' · '+link('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0'))+'</p>'
entries=y<2008?archiveData[y].map(([c,n,p])=>row(esc(c),esc(n)+' · '+esc(p))):data.map(d=>{if(y===2023)return row(seat(d),person(d));let [,n,p]=R(d)[0].find(x=>x[0]===y);return row(seat(d),y===2018?'<a href="#2018/'+d.id+'/profile">'+esc(n)+' · '+esc(p)+' →</a>':esc(n)+' · '+esc(p))})
}
if(k==='party'){
h+=t('MLAs who previously won under another party or as independents. Matched MyNeta wins include by-elections. These are election years, not joining dates. Coverage is partial.','ಹಿಂದೆ ಬೇರೆ ಪಕ್ಷದಿಂದ ಅಥವಾ ಪಕ್ಷೇತರರಾಗಿ ಗೆದ್ದ ಶಾಸಕರು. ಮೈನೇತಾದಲ್ಲಿ ಹೊಂದಿಕೆಯಾದ ಉಪಚುನಾವಣೆಗಳೂ ಸೇರಿವೆ. ವರ್ಷಗಳು ಚುನಾವಣೆಯವು. ಮಾಹಿತಿ ಅಪೂರ್ಣವಾಗಿದೆ.')
entries=data.filter(d=>R(d)[4].some(x=>x[2]!==d.p)).map(d=>row(person(d),tickets(d)))
}
if(k==='family'){
h+=t('Reported links only. Missing profiles may also have relatives in politics.','ವರದಿಯಾದ ಸಂಬಂಧಗಳು ಮಾತ್ರ. ಇತರ ಶಾಸಕರಿಗೂ ರಾಜಕೀಯದಲ್ಲಿ ಸಂಬಂಧಿಕರು ಇರಬಹುದು.')+'<div class=rtrees>'+[['7225','6799'],['7181','6988'],['7229','6845'],['7778','8465','8416'],gowda].map((ids,i)=>'<div class=panel><small>'+[t('Father → Son','ತಂದೆ → ಮಗ'),t('Father → Son','ತಂದೆ → ಮಗ'),t('Father → Daughter','ತಂದೆ → ಮಗಳು'),t('Brothers','ಸಹೋದರರು'),t('Sons of H. D. Deve Gowda','ಎಚ್. ಡಿ. ದೇವೇಗೌಡರ ಪುತ್ರರು')][i]+'</small>'+ids.map(id=>person(find(id))).join('')+'</div>').join('')+'</div>'
entries=data.filter(d=>d.f).map(d=>row(person(d),link(source(d),d.f)))
}
$('main').innerHTML=h+'<div class=rsearch><input id=rquery type=search placeholder="'+t('Search these records','ದಾಖಲೆಗಳಲ್ಲಿ ಹುಡುಕಿ')+'"><b id=rcount aria-live=polite></b></div><div class=panel id=rrows>'+entries.join('')+'</div></section>'
$('rquery').oninput=()=>{let count=0;for(let el of $('rrows').children){el.hidden=!el.textContent.toLowerCase().includes($('rquery').value.trim().toLowerCase());if(!el.hidden)count++}$('rcount').textContent=count+' / '+entries.length}
$('rquery').oninput()
return true
}
return {open,profile,source}
})()
