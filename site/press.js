const tr=(e,k)=>kn?k:e
function press(past,visit=go){
const t=tr,y=past?2018:2023,rows=data.map(d=>past?{...poll18[d.id],id:d.id}:{...d,p:short(d),female:mapLayers.women.has(d.id)}),count=f=>rows.filter(f).length
const assets=rows.filter(x=>x.a!=null).sort((a,b)=>b.a-a.a),top=assets.slice(0,10),sum=a=>a.reduce((s,x)=>s+x.a,0),share10=(100*sum(top)/sum(assets)).toFixed(1)
const groups=['INC','BJP','JD(S)',t('Others','ಇತರೆ')],pi=x=>Math.min(...[0,1,2].filter(i=>groups[i]===x.p),3),seats=groups.map((_,i)=>count(x=>pi(x)===i)),win=seats.indexOf(Math.max(...seats)),major=seats[win]>=113
const cases=count(x=>x.k>0),women=count(x=>x.female),young=count(x=>+x.age>0&&x.age<40),close=count(x=>x.margin<5000),tight=rows.slice().sort((a,b)=>a.margin-b.margin)[0],fams=count(x=>x.f)
const tabs=[t('Power','ಅಧಿಕಾರ'),t('Wealth','ಆಸ್ತಿ'),t('Cases','ಪ್ರಕರಣಗಳು'),t('Women','ಮಹಿಳೆಯರು'),t('Age','ವಯಸ್ಸು'),t('Close races','ಕಡಿಮೆ ಅಂತರ')]
if(!past)tabs.push(t('Political families','ರಾಜಕೀಯ ಕುಟುಂಬಗಳು'),t('Asset growth','ಆಸ್ತಿ ಏರಿಕೆ'),t('Education','ಶಿಕ್ಷಣ'))
let target=new URL(location.href).searchParams.get('insight')
let idx=target!=null&&/^[0-8]$/.test(target)?+target:Number(sessionStorage.storyIndex)||0
if(target!=null){let u=new URL(location.href);u.searchParams.delete('insight');history.replaceState(null,'',u)}
if(!Number.isInteger(idx)||idx<0||idx>=tabs.length)idx=0
const pts=[]
;[17,20,23,26,30,33,36,39].forEach((n,j)=>{for(let k=0;k<n;k++){let a=(k+.5)*Math.PI/n,r=112+j*24;pts.push([300-Math.cos(a)*r,296-Math.sin(a)*r,a])}})
pts.sort((a,b)=>a[2]-b[2])
const playback=electionPlayback($('lead'),tabs,idx,show)
function show(i,controls,manual){
idx=i
if(manual)sessionStorage.storyIndex=i
let yes=[x=>pi(x)===win,x=>top.includes(x),x=>x.k>0,x=>x.female,x=>+x.age>0&&x.age<40,x=>x.margin<5000,x=>!!x.f,x=>x.growth>=100,x=>mapLayers.belowGraduate(x.e)][i]
let known=[()=>true,x=>x.a!=null,x=>x.k!=null&&x.k!=='',()=>true,x=>+x.age>0,()=>true,x=>!!x.f,x=>x.growth!=null,x=>x.a!=null][i]
let list=rows.filter(yes),N=list.length,M=count(known),mark=s=>'<em>'+s+'</em>',num=mark(N)
let title=[
t(groups[win]+' won '+num+' of 224 seats.',groups[win]+'ಗೆ 224ರಲ್ಲಿ '+num+' ಸ್ಥಾನಗಳು.'),
t('Ten winners declared '+mark(share10+'%')+' of all assets.','ಹತ್ತು ವಿಜೇತರ ಪಾಲು ಒಟ್ಟು ಘೋಷಿತ ಆಸ್ತಿಯ '+mark(share10+'%')+'.'),
t(num+' winners declared criminal cases.',num+' ವಿಜೇತರು ಕ್ರಿಮಿನಲ್ ಪ್ರಕರಣಗಳನ್ನು ಘೋಷಿಸಿದ್ದಾರೆ.'),
t('Women won '+num+' of 224 seats.','ಮಹಿಳೆಯರು ಗೆದ್ದದ್ದು 224ರಲ್ಲಿ '+num+' ಸ್ಥಾನಗಳು.'),
t(num+' winners were under 40.',num+' ವಿಜೇತರ ವಯಸ್ಸು 40ಕ್ಕಿಂತ ಕಡಿಮೆ.'),
t(num+' seats were won by fewer than 5,000 votes.',num+' ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಗೆಲುವಿನ ಅಂತರ 5,000 ಮತಗಳಿಗಿಂತ ಕಡಿಮೆ.'),
t(num+' winners have relatives in politics.',num+' ವಿಜೇತರ ಸಂಬಂಧಿಕರು ರಾಜಕೀಯದಲ್ಲಿದ್ದಾರೆ.'),
t(num+' winners at least doubled their assets.',num+' ವಿಜೇತರ ಆಸ್ತಿ ಕನಿಷ್ಠ ದ್ವಿಗುಣಗೊಂಡಿದೆ.'),
t(num+' winners reported education below graduate level.',num+' ವಿಜೇತರು ಪದವಿಗಿಂತ ಕಡಿಮೆ ಶಿಕ್ಷಣ ಘೋಷಿಸಿದ್ದರು.')][i]
let copy=[
major?t('With 113 seats needed for a majority, '+groups[win]+' cleared the mark by '+(N-113)+'. BJP won 66 seats and JD(S) won 19.','ಬಹುಮತಕ್ಕೆ ಬೇಕಾದ 113 ಸ್ಥಾನಗಳಿಗಿಂತ '+(N-113)+' ಹೆಚ್ಚು. ಬಿಜೆಪಿ 66 ಹಾಗೂ ಜೆಡಿಎಸ್ 19 ಸ್ಥಾನಗಳನ್ನು ಗೆದ್ದವು.'):t('BJP fell nine seats short of the 113 needed for a majority. Congress won 80 seats and JD(S) won 37.','ಬಹುಮತಕ್ಕೆ ಬೇಕಾದ 113 ಸ್ಥಾನಗಳಿಗೆ ಬಿಜೆಪಿಗೆ 9 ಸ್ಥಾನಗಳ ಕೊರತೆಯಿತ್ತು. ಕಾಂಗ್ರೆಸ್ 80 ಹಾಗೂ ಜೆಡಿಎಸ್ 37 ಸ್ಥಾನಗಳನ್ನು ಗೆದ್ದವು.'),
t('The ten largest household declarations total '+cr(sum(top))+'. Based on '+M+' matched filings, before liabilities.','ಅತಿ ಹೆಚ್ಚು ಆಸ್ತಿ ಘೋಷಿಸಿದ ಹತ್ತು ಕುಟುಂಬಗಳ ಒಟ್ಟು ಆಸ್ತಿ '+amount(sum(top))+'. '+M+' ಪ್ರಮಾಣಪತ್ರಗಳ ಆಧಾರದಲ್ಲಿ, ಸಾಲ ಕಳೆಯುವ ಮೊದಲು.'),
t('Across '+M+' matched affidavits, '+(100*N/M).toFixed(1)+'% disclosed at least one case. A case alone does not establish guilt.',M+' ಪ್ರಮಾಣಪತ್ರಗಳಲ್ಲಿ '+(100*N/M).toFixed(1)+'% ರಷ್ಟು ಮಂದಿಗೆ ಕನಿಷ್ಠ ಒಂದು ಪ್ರಕರಣವಿದೆ. ಪ್ರಕರಣ ಇದ್ದ ಮಾತ್ರಕ್ಕೆ ಅಪರಾಧ ಸಾಬೀತಾಗುವುದಿಲ್ಲ.'),
t('That’s '+(N*100/224).toFixed(1)+'% of the Assembly. Explore the constituencies that elected women in '+y+'.','ಸದನದಲ್ಲಿ ಮಹಿಳೆಯರ ಪಾಲು '+(N*100/224).toFixed(1)+'%. ಮಹಿಳೆಯರನ್ನು ಆಯ್ಕೆ ಮಾಡಿದ ಕ್ಷೇತ್ರಗಳನ್ನು ನೋಡಿ.'),
t('Ages come from '+M+' election affidavits. The youngest winner was '+Math.min(...rows.filter(x=>+x.age).map(x=>+x.age))+'.',M+' ಚುನಾವಣಾ ಪ್ರಮಾಣಪತ್ರಗಳಲ್ಲಿನ ವಯಸ್ಸಿನ ಆಧಾರದಲ್ಲಿ. ಅತಿ ಕಿರಿಯ ವಿಜೇತರ ವಯಸ್ಸು '+Math.min(...rows.filter(x=>+x.age).map(x=>+x.age))+'.'),
t('The closest race was in '+seat(find(tight.id))+', where just '+tight.margin+' votes separated the top two candidates.',seat(find(tight.id))+' ಕ್ಷೇತ್ರದಲ್ಲಿ ಮೊದಲ ಇಬ್ಬರು ಅಭ್ಯರ್ಥಿಗಳ ನಡುವಿನ ಅಂತರ ಕೇವಲ '+tight.margin+' ಮತಗಳು.'),
t('These are documented relationships. Other seats remain unverified.','ದಾಖಲೆಗಳು ಲಭ್ಯವಿರುವ ಸಂಬಂಧಗಳನ್ನು ಮಾತ್ರ ತೋರಿಸಲಾಗಿದೆ. ಇತರ ಕ್ಷೇತ್ರಗಳ ಪರಿಶೀಲನೆ ಬಾಕಿಯಿದೆ.'),
t('Among '+M+' matched filings from 2018 and 2023. Changes can include property revaluations.','2018 ಮತ್ತು 2023ರ '+M+' ಹೋಲಿಸಬಹುದಾದ ಘೋಷಣೆಗಳ ಆಧಾರದಲ್ಲಿ. ಆಸ್ತಿ ಮರುಮೌಲ್ಯಮಾಪನವೂ ಕಾರಣವಾಗಿರಬಹುದು.'),
t('Based on '+M+' available affidavits. Other and missing qualifications are excluded from this count.',M+' ಲಭ್ಯ ಪ್ರಮಾಣಪತ್ರಗಳ ಆಧಾರದಲ್ಲಿ. ಇತರೆ ಮತ್ತು ಮಾಹಿತಿ ಇಲ್ಲದ ಅರ್ಹತೆಗಳನ್ನು ಈ ಲೆಕ್ಕದಲ್ಲಿ ಸೇರಿಸಿಲ್ಲ.')][i]
const colors=['#71b8ff','#ffab58','#71d9a4','#c7abd9']
const bucket=pi
let ordered=rows.slice().sort((a,b)=>bucket(a)-bucket(b))
let detail=x=>[x.p,amount(x.a),x.k==null?'—':x.k+t(' cases',' ಪ್ರಕರಣಗಳು'),x.female?t('Woman','ಮಹಿಳೆ'):t('Man','ಪುರುಷ'),x.age||'—',x.margin.toLocaleString('en-IN')+t(' votes',' ಮತಗಳು'),x.f||'—',x.growth==null?'—':pct(x.growth),x.e][i]
const labels=groups
let med=(assets[Math.floor((assets.length-1)/2)].a+assets[Math.floor(assets.length/2)].a)/2
let source=i===6?'#records/family':i===5||!i||i===3?'#sources':past?'https://myneta.info/karnataka2018/index.php?action=show_winners':'https://myneta.info/Karnataka2023/index.php?action=show_winners'
const graphic=i===0?'<div class=chamber><svg viewBox="0 0 600 315" role=group aria-label="'+t('Assembly seats','ವಿಧಾನಸಭಾ ಸ್ಥಾನಗಳು')+'">'+ordered.map((x,j)=>'<circle style="--seat:'+j+'" cx="'+pts[j][0]+'" cy="'+pts[j][1]+'" r="9" fill="'+colors[bucket(x)]+'" data-seatidx="'+j+'" role=button tabindex="'+(j?-1:0)+'" aria-label="'+x.n+' · '+seat(find(x.id))+' · '+detail(x)+'"/>').join('')+'<g class="majorityMark" pointer-events="none"><path d="M300 0V190" stroke="currentColor" stroke-dasharray="3 5" stroke-width="2"/><text x="300" y="211" text-anchor="middle" fill="currentColor" font-size="16">'+t('113 · Majority','113 · ಬಹುಮತ')+'</text></g><g class="seatTotal" fill="white" text-anchor="middle"><text x="300" y="261" font-size="48" font-family="Georgia">'+N+'</text><text x="300" y="290" font-size="16">'+(i===6?t('Documented','ದಾಖಲಾಗಿದೆ'):i?t('of ','ಒಟ್ಟು ')+M:groups[win])+'</text></g></svg><div class=caption>'+labels.map((l,j)=>{let v=count(x=>bucket(x)===j);return v?'<span class=key style="--c:'+colors[j]+'">'+l+' '+v+'</span>':''}).join('')+'</div><div id=hover></div></div>':topicGraphic(i,rows,list,M,tight,share10)
const metrics=[
 [t('Seats','ಸ್ಥಾನಗಳು'),224,'#all'],
 ...groups.slice(0,3).map((party,index)=>[party,seats[index],'#group/'+index]),
 [t('Median assets','ಮಧ್ಯಮ ಆಸ್ತಿ'),amount(med),'#story/ranking'],
 [tabs[3],women,'#story/women'],
 [t('Declared cases¹','ಪ್ರಕರಣ ಘೋಷಿಸಿದವರು¹'),cases,null]
]
if(!past)metrics.push([t('Below graduate','ಪದವಿಗಿಂತ ಕಡಿಮೆ'),count(member=>mapLayers.belowGraduate(member.e)),'#story/education'])
const brief=metrics.map(([label,value,url])=>{
 const content='<b>'+value+'</b><span>'+label+'</span>'
 if(past)return '<div>'+content+'</div>'
 return url?'<a href="'+url+'">'+content+'</a>':'<button id="caseList">'+content+'</button>'
}).join('')
$('lead').innerHTML='<div class=front><div class=topics>'+tabs.map((s,j)=>'<button aria-pressed="'+(i===j)+'" data-tab="'+j+'">'+s+'</button>').join('')+'</div><div class=feature><div class=story><small>'+t('Karnataka Assembly','ಕರ್ನಾಟಕ ವಿಧಾನಸಭೆ')+' &nbsp; / &nbsp; '+y+'</small><h1>'+title+'</h1><p>'+copy+'</p><button id=inspect aria-expanded=false>'+[t('Explore all seats','ಎಲ್ಲ ಕ್ಷೇತ್ರಗಳು'),t('See the top ten','ಮೊದಲ ಹತ್ತು'),t('View disclosures','ಘೋಷಣೆಗಳನ್ನು ನೋಡಿ'),t('Meet the winners','ವಿಜೇತರನ್ನು ನೋಡಿ'),t('Meet young MLAs','ಯುವ ಶಾಸಕರು'),t('See closest races','ನಿಕಟ ಸ್ಪರ್ಧೆಗಳು'),t('See family links','ಸಂಬಂಧಗಳನ್ನು ನೋಡಿ'),t('Explore growth','ಏರಿಕೆ ನೋಡಿ'),t('See education records','ಶಿಕ್ಷಣ ವಿವರ ನೋಡಿ')][i]+' ↓</button></div>'+graphic+'</div>'+controls+'</div><div class="brief'+(past?'':' linkedBrief')+'">'+brief+'</div><div class=byline><span>¹ '+t('Winners reporting cases · ','ಪ್ರಕರಣ ಘೋಷಿಸಿದ ವಿಜೇತರು · ')+assets.length+t(' affidavits matched',' ಪ್ರಮಾಣಪತ್ರಗಳು ಲಭ್ಯ')+'</span><a href="'+source+'">'+t('Sources','ಮೂಲಗಳು')+' ↗</a></div><div id=shortlist hidden></div>'
if(!past)$('caseList').onclick=()=>{
 playback.pause()
 if(i!==2)playback.choose(2)
 if($('shortlist').hidden)$('inspect').click()
 else $('shortlist').scrollIntoView({block:'start'})
}
if(i!==8)$('shortlist').insertAdjacentHTML('beforebegin','<details class="homeShare"><summary>'+t('Share this finding','ಈ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿ')+'</summary>'+social.tools(y+'-'+i,$('lead').querySelector('h1').textContent)+'</details>')
else $('shortlist').insertAdjacentHTML('beforebegin','<a class="homeShare" href="#story/education">'+t('Education story and share card','ಶಿಕ್ಷಣದ ವಿವರ ಮತ್ತು ಹಂಚಿಕೆ')+' →</a>')
let activeTab=$('lead').querySelector('[aria-pressed=true]');activeTab.parentElement.scrollLeft=Math.max(0,activeTab.offsetLeft-activeTab.parentElement.offsetLeft-50)
if(i===0){
let hint=t('Select a dot to explore a constituency','ಕ್ಷೇತ್ರದ ವಿವರಕ್ಕೆ ಒಂದು ಬಿಂದುವನ್ನು ಆಯ್ಕೆಮಾಡಿ')
$('hover').textContent=hint
let dots=$('lead').querySelectorAll('circle')
dots.forEach((el,j)=>{
let x=ordered[j],d=find(x.id)
el.onmouseenter=el.onfocus=()=>{$('hover').innerHTML=(!past?photo(d):'')+x.n+' · '+seat(d)+' · '+(i?x.p+' · ':'')+detail(x)}
el.onmouseleave=el.onblur=()=>{$('hover').textContent=hint}
el.onclick=()=>visit(x.id)
el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();visit(x.id)}else if(e.key.startsWith('Arrow')){e.preventDefault();let next=dots[(j+(/Right|Down/.test(e.key)?1:223)+224)%224];el.tabIndex=-1;next.tabIndex=0;next.focus()}}
})
}
$('lead').querySelectorAll('[data-tab]').forEach(button=>button.onclick=()=>{
 playback.choose(+button.dataset.tab)
 $('lead').querySelector('[aria-pressed=true]').focus({preventScroll:true})
})
$('inspect').onclick=()=>{
playback.pause()
let box=$('shortlist');box.hidden=!box.hidden;$('inspect').setAttribute('aria-expanded',!box.hidden)
if(box.hidden)return
if(!i)list=ordered
list.sort((a,b)=>[0,b.a-a.a,b.k-a.k,0,a.age-b.age,a.margin-b.margin,0,b.growth-a.growth,0][i])
box.innerHTML='<div class=line><h2>'+tabs[i]+' · '+list.length+'</h2><button class=btn id=dismiss>'+t('Close','ಮುಚ್ಚಿ')+' ×</button></div>'+list.map(x=>'<button class=pick><span>'+x.n+'</span><span>'+seat(find(x.id))+'</span><b>'+detail(x)+'</b></button>').join('')
box.querySelectorAll('.pick').forEach((b,j)=>b.onclick=()=>visit(list[j].id))
$('dismiss').onclick=()=>{box.hidden=true;$('inspect').setAttribute('aria-expanded','false');$('inspect').focus()}
box.scrollIntoView({block:'start'})
}
}
}
function electionPlayback(lead,tabs,start,render){
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)')
 const t=tr
 let active=start,paused=motion.matches,elapsed=0,lastFrame=0
 let touch,progress,playButton,expandButton,animate
 const duration=8000
 function toolbar(){
  return `<div class="broadcast">
   <button type="button" id="storyPlay"></button>
   <button type="button" id="storyPrev" aria-label="${t('Previous topic','ಹಿಂದಿನ ವಿಷಯ')}">←</button>
   <span class="storyPosition">${String(active+1).padStart(2,'0')} / ${String(tabs.length).padStart(2,'0')}</span>
   <div class="playTrack" aria-hidden="true">${tabs.map((topic,index)=>`<span class="${index<active?'played':''}">${index===active?'<i></i>':''}</span>`).join('')}</div>
   <button type="button" id="storyNext" aria-label="${t('Next topic','ಮುಂದಿನ ವಿಷಯ')}">→</button>
   <button type="button" id="storyExpand"></button>
  </div>`
 }
 function updateControls(){
  playButton.textContent=paused?'▶':'Ⅱ'
  playButton.title=paused?t('Play stories','ಪ್ರಾರಂಭಿಸಿ'):t('Pause stories','ವಿರಾಮ')
  playButton.setAttribute('aria-label',playButton.title)
  expandButton.hidden=!document.fullscreenEnabled
  expandButton.textContent=document.fullscreenElement===lead?'×':'⛶'
  expandButton.title=document.fullscreenElement===lead?t('Exit fullscreen','ಪೂರ್ಣ ಪರದೆಯಿಂದ ಹೊರಬನ್ನಿ'):t('Present fullscreen','ಪೂರ್ಣ ಪರದೆ')
  expandButton.setAttribute('aria-label',expandButton.title)
 }
 function settle(){
  if(animate)animate(0,true)
  animate=null
  lead.querySelector('.front').classList.add('settled')
 }
 function pause(){
  settle()
  paused=true
  updateControls()
 }
 function choose(index,manual=true){
  if(manual)paused=true
  active=(index+tabs.length)%tabs.length
  elapsed=0
  lastFrame=0
  render(active,toolbar(),manual)
  progress=lead.querySelector('.playTrack i')
  playButton=$('storyPlay')
  expandButton=$('storyExpand')
  updateControls()
  playButton.onclick=()=>{
   paused=!paused
   if(paused)settle()
   if(!paused){
    $('shortlist').hidden=true
    $('inspect').setAttribute('aria-expanded','false')
    const share=lead.querySelector('details.homeShare')
    if(share)share.open=false
   }
   updateControls()
  }
  for(const [button,step] of [['storyPrev',-1],['storyNext',1]]){
   $(button).onclick=()=>{
    choose(active+step)
    $(button).focus({preventScroll:true})
   }
  }
  expandButton.onclick=async()=>{
   try{
    if(document.fullscreenElement===lead)await document.exitFullscreen()
    else await lead.requestFullscreen()
   }catch{expandButton.hidden=true}
  }
  const graphic=lead.querySelector('.feature')
  graphic.ontouchstart=event=>{touch=event.touches.length===1?event.touches[0]:null}
  graphic.ontouchcancel=()=>{touch=null}
  graphic.ontouchend=event=>{
   if(!touch)return
   const end=event.changedTouches[0],distance=end.clientX-touch.clientX
   if(Math.abs(distance)>55&&Math.abs(distance)>1.6*Math.abs(end.clientY-touch.clientY))choose(active+(distance<0?1:-1))
   touch=null
  }
  const share=lead.querySelector('details.homeShare')
  if(share)share.ontoggle=()=>{if(share.open)pause()}
  animate=motion.matches?null:animateFinding(graphic,active)
  if(animate)animate(0,true)
 }
 function tick(now){
  if(!lead.isConnected){
   motion.removeEventListener('change',pause)
   return
  }
  const bounds=lead.getBoundingClientRect()
  const visible=!document.hidden&&bounds.bottom>0&&bounds.top<window.innerHeight
  const delta=visible&&lastFrame?Math.min(now-lastFrame,100):0
  lastFrame=visible?now:0
  if(animate&&visible&&animate(delta,motion.matches))animate=null
  if(!paused&&delta){
   elapsed+=delta
   progress.style.transform='scaleX('+Math.min(1,elapsed/duration)+')'
   if(elapsed>=duration)choose(active+1,false)
  }
  requestAnimationFrame(tick)
 }
 motion.addEventListener('change',pause)
 lead.onfullscreenchange=updateControls
 lead.onfocusin=event=>{
  if(!paused&&event.target!==playButton&&event.target!==expandButton)pause()
 }
 lead.onpointerover=event=>{
  if(event.pointerType==='mouse'&&event.target.closest('.chamber circle,.kinPair,#inspect,.homeShare'))pause()
 }
 choose(start,false)
 requestAnimationFrame(tick)
 return {choose,pause}
}

function animateFinding(graphic,index){
 let time=0
 const headline=graphic.querySelector('h1 em')
 const goal=parseFloat(headline.textContent)
 const counter=graphic.querySelector('.seatTotal text,.shareRing b')
 const ring=graphic.querySelector('.shareRing')
 const votes=Array.from(graphic.querySelectorAll('.voteCount'),node=>({node,total:Number(node.dataset.votes)}))
 const span=[2600,1750,1600,1950,1900,2350,1650,1800,1700][index]
 headline.parentElement.setAttribute('aria-label',headline.parentElement.textContent)
 const update=(node,value)=>{if(node&&node.textContent!==value)node.textContent=value}
 return (delta,finish)=>{
  time+=delta
  const fraction=finish?1:Math.min(1,time/span)
  const progress=1-(1-fraction)**3
  const filled=Math.min(goal,Math.max(0,Math.floor((time-650)/24)+1))
  const text=ring?(goal*progress).toFixed(1)+'%':String(index===0&&!finish?filled:Math.round(goal*progress))
  update(headline,text)
  update(counter,text)
  if(ring)ring.style.setProperty('--portion',goal*progress+'%')
  for(const {node,total} of votes)update(node,num(Math.round(total*progress)))
  return fraction===1
 }

}
function labelGrid(){
let labels=Array.from($('grid').querySelectorAll('th'),el=>el.textContent)
$('grid').querySelectorAll('td').forEach(el=>el.dataset.title=labels[el.cellIndex])
}
function polish(page){
$("candidatesNav").className=["candidate","candidates"].includes(page)?"on":"";
social.enhance(page)
let menu=$('mobileMenu'),nav=$('primaryNav')
function state(open){nav.classList.toggle('expanded',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
state(false)
menu.setAttribute('aria-label',tr('Menu','ಮೆನು'))
menu.onclick=()=>state(!nav.classList.contains('expanded'))
nav.onclick=()=>state(false)
$('all').onclick=()=>page==='2018'?$('yq').scrollIntoView({block:'center'}):directory()
$('start').onclick=()=>page==='2018'?scrollTo(0,0):home()

let t=tr
document.querySelectorAll('header nav>*').forEach(a=>{if(a.classList.contains('on')||page==='sources'&&a.hash==='#sources')a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
if(page==='mla'||page==='compare'||page==='all'){
let el=document.querySelector('main .identity, main .intro')
if(el)el.classList.add('pagehead')
}
if(page==='mla'&&current!=='george')document.querySelector('main .identity .tools')?.insertAdjacentHTML('beforeend','<a class=btn href="#candidate/2023-'+current+'">'+t('Affidavits','ಪ್ರಮಾಣಪತ್ರಗಳು')+'</a>')
if(page==='mla')document.querySelector('main .identity .tools')?.insertAdjacentHTML('beforeend','<a class=btn href="#elections/'+current+'">'+t('2018 vs 2023','2018 ಮತ್ತು 2023')+'</a>')
}
