const electionView=(()=>{
const t=(e,k)=>kn?k:e,old=d=>poll18[d.id],changed=d=>short(d)!==old(d).p
const party=['INC','BJP','JD(S)'],n=v=>v==null?'—':Number(v).toLocaleString('en-IN')
const amount=v=>v==null?'—':cr(v)
const path=(d,dual=false)=>'#'+(dual?'elections':'2018')+'/'+d.id
let focusId='7799',layer=0,zoom=1,dual=false,active=false,query='',filter=0
function now(d){return {...d,p:short(d),female:mapLayers.women.has(d.id),share:100*d.v/d.total,k:d.k==null||d.k===''?null:+d.k}}
function layers(){
const education=mapLayers.education()
return [
[t('Party','ಪಕ್ಷ'),[...party,t('Others','ಇತರೆ')],['#377fba','#e68a3c','#42946d','#9160a8'],x=>party.includes(x.p)?party.indexOf(x.p):3],
[t('Assets','ಆಸ್ತಿ'),['< ₹1','₹1–<5','₹5–<20','₹20–<100','₹100+'].map(a=>a+t(' cr',' ಕೋಟಿ')),['#a9dfda','#57baba','#328ca6','#385d94','#342557'],x=>x.a==null?-1:[1,5,20,100,Infinity].findIndex(a=>x.a<a*1e7)],
[t('Age','ವಯಸ್ಸು'),['<40','40–49','50–59','60–69','70+'],['#abded9','#60b9b9','#3087a1','#36589a','#39245e'],x=>!+x.age?-1:[40,50,60,70,Infinity].findIndex(a=>x.age<a)],
[t('Gender','ಲಿಂಗ'),[t('Women','ಮಹಿಳೆಯರು'),t('Men','ಪುರುಷರು')],['#b83b48','#55889f'],x=>x.female?0:1],
[education.title,education.labels,education.colors,education.index],
[t('Declared cases','ಘೋಷಿತ ಪ್ರಕರಣಗಳು'),['0','1','2–4','5+'],['#70b6a8','#efc273','#d97b45','#913a38'],x=>x.k==null||!isFinite(x.k)?-1:x.k<2?x.k:x.k<5?2:3]
]}
function maps(){
let [title,labels,colors,idx]=layers()[layer]
let d=find(focusId),b=boundaries[d.id]
$('ymaps').innerHTML=(dual?[2018,2023]:[2018]).map(y=>{
let counts=labels.map(()=>0).concat(0)
let shapes=data.map(a=>{let x=y===2018?old(a):now(a),i=idx(x);counts[i<0?labels.length:i]++
return '<path data-id="'+a.id+'" d="'+boundaries[a.id][1]+'" fill="'+(colors[i]||'#afb9bc')+'"><title>'+seat(a)+' · '+x.n+' · '+(labels[i]||'—')+'</title></path>'}).join('')
const summary=title===mapLayers.education().title?'<div class=ylegend>'+mapLayers.educationSummary(y===2018?data.map(old):data)+'</div>':''
return '<div class=ymap><h2>'+y+'</h2>'+summary+'<div class=ylegend>'+labels.concat(t('Unknown','ಮಾಹಿತಿ ಇಲ್ಲ')).map((l,i)=>counts[i]?'<span><i style="background:'+(colors[i]||'#afb9bc')+'"></i>'+l+' <b>'+counts[i]+'</b></span>':'').join('')+'</div><svg viewBox="10 -5 366 565" fill-rule="evenodd">'+shapes+'<path class=selected d="'+b[1]+'" fill="none"/></svg></div>'
}).join('')
for(let svg of $('ymaps').querySelectorAll('svg')){
let r=svg.querySelector('.selected').getBBox(),w=366/zoom,h=565/zoom
if(zoom>1)svg.setAttribute('viewBox',[r.x+r.width/2-w/2,r.y+r.height/2-h/2,w,h].join(' '))
svg.onclick=e=>{if(e.target.dataset.id)pick(e.target.dataset.id)}
}
}
function pick(id){
focusId=id;document.title=(dual?'2018 × 2023':'2018')+' · '+seat(find(id))+' | ರಾಜಕೀಯ';history.replaceState(null,'',path(find(id),dual));$('ypick').value=id;draw()
}
function draw(){
maps()
let d=find(focusId),x=old(d),z=now(d)
let line=(l,a,b)=>'<div class=yline><span>'+l+'</span><b>'+a+'</b>'+(dual?'<b>'+b+'</b>':'')+'</div>'
let same=x.mid&&recordsData[d.id][4].some(r=>r[0]==='2018'&&r[1]===x.mid)
let delta=same&&x.a&&z.a?'<p>'+t('Same winner · declared asset change','ಅದೇ ವಿಜೇತರು · ಘೋಷಿತ ಆಸ್ತಿ ಬದಲಾವಣೆ')+' <b>'+((z.a/x.a-1)*100).toFixed(1)+'%</b></p>':''
let sex=a=>a.female?t('Woman','ಮಹಿಳೆ'):t('Man','ಪುರುಷ')
$('ycard').innerHTML='<small>AC '+boundaries[d.id][0]+' · '+seat(d)+'</small><h2>'+(dual?(changed(d)?t('Party changed','ಪಕ್ಷ ಬದಲಾಗಿದೆ'):t('Same party','ಅದೇ ಪಕ್ಷ')):x.n)+'</h2>'+line(t('Election','ಚುನಾವಣೆ'),2018,2023)+(dual?line(t('Winner','ವಿಜೇತರು'),x.n,z.n):'')+line(t('Party','ಪಕ್ಷ'),x.p,z.p)+line(t('Votes','ಮತಗಳು'),n(x.votes),n(z.v))+line(t('Vote share','ಮತಗಳ ಪಾಲು'),x.share+'%',z.share.toFixed(2)+'%')+line(t('Margin','ಗೆಲುವಿನ ಅಂತರ'),n(x.margin),n(z.margin))+line(t('Age','ವಯಸ್ಸು'),x.age||'—',z.age||'—')+line(t('Gender','ಲಿಂಗ'),sex(x),sex(z))+line(t('Education','ಶಿಕ್ಷಣ'),x.e,z.e)+line(t('Assets','ಆಸ್ತಿ'),amount(x.a),amount(z.a))+line(t('Liabilities','ಸಾಲ'),amount(x.l),amount(z.l))+line(t('Declared cases','ಘೋಷಿತ ಪ್ರಕರಣಗಳು'),x.k??'—',z.k??'—')+(dual?delta:'<p>'+t('Runner-up','ಎರಡನೇ ಸ್ಥಾನ')+' · '+x.runner+'</p>')+'<div class=rtabs>'+(x.mid?'<a href="#candidate/2018-'+x.mid+'">'+t('Affidavits','ಪ್ರಮಾಣಪತ್ರಗಳು')+'</a>':'')+(x.mid?link('https://myneta.info/karnataka2018/candidate.php?candidate_id='+x.mid,'MyNeta 2018'):'')+'<a href="'+path(d,!dual)+'">'+(dual?t('2018 profile','2018ರ ವಿವರ'):t('Compare with 2023','2023ರೊಂದಿಗೆ ಹೋಲಿಸಿ'))+'</a><a href="#mla/'+d.id+'">'+t('2023 profile','2023ರ ವಿವರ')+'</a></div>'
}
const matches=(d,s)=>[d.c,seat(d),old(d).n,old(d).p,dual?d.n:''].join(' ').toLowerCase().includes(s.trim().toLowerCase())
function listing(){
let rows=data.filter(d=>matches(d,query)&&(!filter||filter===1&&changed(d)||filter===2&&!changed(d)||filter===3&&old(d).female||filter===4&&old(d).k>0))
$('ycount').textContent=rows.length+' / 224'
$('ylist').innerHTML=rows.map(d=>'<a class=yline href="'+path(d,dual)+'"><strong>'+seat(d)+'</strong><span>'+old(d).n+' · '+old(d).p+'</span><span>'+(dual?d.n+' · '+short(d):amount(old(d).a))+'</span></a>').join('')||t('No matches','ಫಲಿತಾಂಶಗಳಿಲ್ಲ')
}
function search(submit){
if(!active)return false
let s=$('q').value
$('matches').innerHTML=!s?'':data.filter(d=>matches(d,s)).slice(0,10).map(d=>'<button type=button onclick="route(\''+path(d,dual).slice(1)+'\')">'+seat(d)+' · '+old(d).n+'</button>').join('')
if(submit){query=s;filter=0;$('yfilter').value=0;$('yq').value=s;listing();$('matches').innerHTML='';$('yq').scrollIntoView()}
return true
}
function open(page,id){
active=['2018','elections'].includes(page);dual=page==='elections'
if(find(id)&&['mla','2018','elections'].includes(page))focusId=id
let d=find(focusId)
$('years').innerHTML='<div class=rtabs><a href="'+path(d)+'" '+(active&&!dual?'aria-current="page"':'')+'>2018</a><a href="#home" '+(!active?'aria-current="page"':'')+'>2023</a><a href="'+path(d,true)+'" '+(dual?'aria-current="page"':'')+'>'+t('Compare elections','ಚುನಾವಣೆಗಳ ಹೋಲಿಕೆ')+'</a></div>'
if(!active)return false
for(let k of ['recordsNav','parties','stories','start'])$(k).className=''
document.title=(dual?'2018 × 2023':'2018')+' · '+seat(d)+' | ರಾಜಕೀಯ'
query='';filter=0
let flipped=data.filter(changed).length
let title=dual?t('What changed in five years?','ಐದು ವರ್ಷಗಳಲ್ಲಿ ಏನು ಬದಲಾಯಿತು?'):t('Karnataka Assembly · 2018','ಕರ್ನಾಟಕ ವಿಧಾನಸಭೆ · 2018')
let stat=(a,b)=>'<div><strong>'+a+'</strong>'+b+'</div>'
let count=(fn,test)=>data.map(fn).filter(test).length
let pair=test=>count(old,test)+(dual?' → '+count(now,test):'')
$('main').innerHTML='<section class=yp><div class=yintro><small>'+(dual?'2018 → 2023':'2018')+' &nbsp; / &nbsp; 224 '+t('constituencies','ಕ್ಷೇತ್ರಗಳು')+'</small><h1>'+title+'</h1><div class=ystats>'+(dual?stat(flipped,t('Seats that changed party','ಪಕ್ಷ ಬದಲಾದ ಕ್ಷೇತ್ರಗಳು'))+stat(224-flipped,t('Same party','ಅದೇ ಪಕ್ಷ')):stat(104,'BJP')+stat(80,'INC')+stat(37,'JD(S)')+stat(3,t('Others','ಇತರೆ')))+stat(pair(x=>x.female),t('Seats won by women','ಮಹಿಳೆಯರು ಗೆದ್ದ ಕ್ಷೇತ್ರಗಳು'))+stat(pair(x=>+x.k>0),t('Winners declaring cases¹','ಪ್ರಕರಣ ಘೋಷಿಸಿದ ವಿಜೇತರು¹'))+'</div></div><div class=rtabs id=ylayers></div><select id=ypick>'+data.map(a=>'<option value="'+a.id+'">'+seat(a)+' · '+old(a).n+'</option>').join('')+'</select><div class="ygrid '+(dual?'yd':'')+'"><div><div id=ymaps></div><div class=yzoom><button id=yminus>−</button><button id=yreset>1×</button><button id=yplus>+</button></div></div><article class=panel id=ycard></article></div><p class=ynote>¹ '+t('Counts are by seat. Cases declared at filing do not establish guilt. Case counts cover 221 seats in 2018 and 223 in 2023. The 2018 affidavit match is unresolved for Athani, Gubbi and Kolar. A dash means unavailable.','ಲೆಕ್ಕ ಕ್ಷೇತ್ರವಾರು. ಘೋಷಿತ ಪ್ರಕರಣಗಳು ಅಪರಾಧ ಸಾಬೀತಾದುದನ್ನು ಸೂಚಿಸುವುದಿಲ್ಲ. ಪ್ರಕರಣಗಳ ಮಾಹಿತಿ 2018ರಲ್ಲಿ 221 ಹಾಗೂ 2023ರಲ್ಲಿ 223 ಕ್ಷೇತ್ರಗಳಿಗೆ ಲಭ್ಯವಿದೆ. ಅಥಣಿ, ಗುಬ್ಬಿ ಮತ್ತು ಕೋಲಾರದ 2018ರ ಪ್ರಮಾಣಪತ್ರಗಳ ಹೊಂದಿಕೆ ಖಚಿತವಾಗಿಲ್ಲ. ಗೆರೆ ಎಂದರೆ ಮಾಹಿತಿ ಇಲ್ಲ.')+'</p><h2>'+t('Explore all constituencies','ಎಲ್ಲ ಕ್ಷೇತ್ರಗಳನ್ನು ನೋಡಿ')+'</h2><div class=rsearch><input id=yq type=search placeholder="'+t('Name or constituency','ಹೆಸರು ಅಥವಾ ಕ್ಷೇತ್ರ')+'"><select id=yfilter>'+[t('All seats','ಎಲ್ಲ ಕ್ಷೇತ್ರಗಳು'),t('Party changed','ಪಕ್ಷ ಬದಲಾಗಿದೆ'),t('Same party','ಅದೇ ಪಕ್ಷ'),t('Women','ಮಹಿಳೆಯರು')+' · 2018',t('Declared cases','ಘೋಷಿತ ಪ್ರಕರಣಗಳು')+' · 2018'].map((l,i)=>!dual&&(i===1||i===2)?'':'<option value="'+i+'">'+l+'</option>').join('')+'</select><b id=ycount></b></div><div class=yline><b>'+t('Seat','ಕ್ಷೇತ್ರ')+'</b><b>2018</b><b>'+(dual?'2023':t('Assets','ಆಸ್ತಿ'))+'</b></div><div id=ylist></div><p class=ynote>'+link('https://myneta.info/karnataka2018/index.php?action=show_winners','MyNeta')+' · '+link('https://prsindia.org/files/mlatrack/karnataka/15/karnataka_assembly_term_15.csv','PRS Legislative Research · CC BY 4.0')+' · '+link('https://en.wikipedia.org/wiki/2018_Karnataka_Legislative_Assembly_election','Wikipedia 2018 · CC BY-SA 4.0')+' · <a href="#sources">'+t('Map and 2023 sources','ನಕ್ಷೆ ಹಾಗೂ 2023ರ ಮೂಲಗಳು')+'</a></p></section>'
$('ypick').value=focusId;$('ypick').onchange=e=>pick(e.target.value)
function controls(){$('ylayers').innerHTML=layers().map(([l],i)=>'<button data-layer="'+i+'" aria-pressed="'+(i===layer)+'">'+l+'</button>').join('')}
controls();$('ylayers').onclick=e=>{if(e.target.dataset.layer!=null){layer=+e.target.dataset.layer;controls();maps()}}
for(let [id,v] of [['yplus',2],['yminus',.5],['yreset',0]])$(id).onclick=()=>{zoom=Math.max(1,Math.min(32,zoom*v));maps()}
$('yq').oninput=e=>{query=e.target.value;listing()};$('yfilter').onchange=e=>{filter=+e.target.value;listing()}
$('ylist').onclick=e=>{let a=e.target.closest('a');if(a){e.preventDefault();pick(a.hash.split('/')[1]);$('ypick').scrollIntoView({block:'start'})}};draw();listing()
if(!dual){
 $('start').className='on'
 document.querySelector('.yintro').outerHTML='<section id=lead></section><h2 class=mapheading>'+t('Who won your constituency?','ನಿಮ್ಮ ಕ್ಷೇತ್ರದಲ್ಲಿ ಗೆದ್ದವರು ಯಾರು?')+'</h2>'
 press(true,id=>{pick(id);$('ycard').scrollIntoView({block:'center'})})
}
return true
}
return {open,search}
})()
