function topicGraphic(index,rows,selected,knownCount,closest,wealthShare){
 const t=tr
 const tally=condition=>rows.filter(condition).length
 const band=(label,value,max,caption=value)=>`<div class="metricBand">
  <div><span>${label}</span><b>${caption}</b></div>
  <div class="meterRail"><i style="width:${max?100*value/max:0}%"></i></div>
 </div>`
 const panel=(title,content)=>`<div class="topicGraphic"><small>${title}</small>${content}</div>`
 const ring=(value,caption)=>`<div class="shareRing" style="--portion:${value}%"><b>${caption}</b></div>`
 const row=(label,value)=>`<div class="chartRow"><span>${label}</span><b>${value}</b></div>`
 switch(index){
 case 1:
  return panel(t('Share of declared assets','ಘೋಷಿತ ಆಸ್ತಿಯ ಪಾಲು'),
   ring(wealthShare,wealthShare+'%')+row(t('Ten largest filings','ಅತಿ ದೊಡ್ಡ ಹತ್ತು ಘೋಷಣೆಗಳು'),wealthShare+'%')+
   row(t('Remaining filings','ಉಳಿದ ಘೋಷಣೆಗಳು'),pct(100-wealthShare)))
 case 2:
  return panel(t('Cases reported at filing','ಸಲ್ಲಿಕೆ ವೇಳೆ ಘೋಷಿಸಿದ ಪ್ರಕರಣಗಳು'),
   [[0,0,'0'],[1,1,'1'],[2,4,'2–4'],[5,Infinity,'5+']].map(([low,high,label])=>
    band(label,tally(member=>member.k!=null&&member.k!==''&&+member.k>=low&&+member.k<=high),knownCount)).join(''))
 case 3:
  return panel(t('Each dot represents one seat','ಒಂದು ಬಿಂದು ಒಂದು ಕ್ಷೇತ್ರ'),
   '<div class="memberDots" aria-hidden="true">'+rows.map((member,position)=>position<selected.length?'<i class="lit" style="--dot:'+position+'"></i>':'<i></i>').join('')+'</div>'+
   row(t('Seats won by women','ಮಹಿಳೆಯರು ಗೆದ್ದ ಸ್ಥಾನಗಳು'),selected.length+' / '+rows.length))
 case 4:
  return panel(t('Age at filing','ಸಲ್ಲಿಕೆ ವೇಳೆಯ ವಯಸ್ಸು'),
   [[1,39,'< 40'],[40,49,'40–49'],[50,59,'50–59'],[60,69,'60–69'],[70,Infinity,'70+']].map(([low,high,label])=>
    band(label,tally(member=>+member.age>=low&&+member.age<=high),knownCount)).join(''))
 case 5:{
  const votes=closest.v??closest.votes
  return panel(t('Closest race','ಅತಿ ನಿಕಟ ಸ್ಪರ್ಧೆ')+' · '+seat(find(closest.id)),
   '<div class="raceGap">'+num(closest.margin)+' '+t('votes','ಮತಗಳು')+'</div>'+
   row(closest.n,`<span class="voteCount" data-votes="${votes}">${num(votes)}</span>`)+
   row(closest.runner||t('Runner-up','ಎರಡನೇ ಸ್ಥಾನ'),`<span class="voteCount" data-votes="${votes-closest.margin}">${num(votes-closest.margin)}</span>`))
 }
 case 6:
  return panel(t('Documented political relatives','ದಾಖಲಾದ ರಾಜಕೀಯ ಸಂಬಂಧಗಳು'),
   selected.slice(0,3).map(member=>`<a class="kinPair" href="#mla/${member.id}"><b>${member.n}</b><span>${member.f}</span></a>`).join(''))
 case 7:{
  const matched=rows.filter(member=>member.growth!=null)
  const sum=measure=>matched.reduce((total,member)=>total+measure(member),0)
  const before=sum(member=>member.h[2018]),after=sum(member=>member.a)
  return panel(t('Combined assets · matched filings','ಒಟ್ಟು ಆಸ್ತಿ · ಹೊಂದುವ ದಾಖಲೆಗಳು'),
   band('2018',before,Math.max(before,after),amount(before))+band('2023',after,Math.max(before,after),amount(after))+
   row(t('At least doubled','ಕನಿಷ್ಠ ದ್ವಿಗುಣ'),selected.length+' / '+knownCount))
 }
 case 8:{
  const graduates=tally(member=>['Graduate','Graduate Professional','Post Graduate','Doctorate','ಪದವಿ','ವೃತ್ತಿಪರ ಪದವಿ','ಸ್ನಾತಕೋತ್ತರ ಪದವಿ','ಡಾಕ್ಟರೇಟ್'].includes(member.e))
  return panel(t('Education declared','ಘೋಷಿತ ಶಿಕ್ಷಣ'),
   band(t('Graduate or higher','ಪದವಿ ಅಥವಾ ಹೆಚ್ಚಿನ ಶಿಕ್ಷಣ'),graduates,rows.length)+
   band(t('Below graduate level','ಪದವಿಗಿಂತ ಕಡಿಮೆ ಶಿಕ್ಷಣ'),selected.length,rows.length)+
   row(t('Other or unavailable','ಇತರೆ ಅಥವಾ ಮಾಹಿತಿ ಇಲ್ಲ'),rows.length-graduates-selected.length))
 }
 }
}

function homeDiscoveries(){
 const t=tr
 const stories=insights.stories()
 const highlights=['close','top','education'].map(id=>{
  const story=stories.find(item=>item.id===id)
  return `<a href="#story/${id}"><strong>${story.stat}</strong><span>${story.title}</span><b aria-hidden="true">↗</b></a>`
 }).join('')
 return `<section class="homeStories">
  <div class="homeHeading"><h2>${t('Did You Know?','ನಿಮಗೆ ಗೊತ್ತೇ?')}</h2><a href="#stories">${t('All stories','ಎಲ್ಲ ಕಥೆಗಳು')} (${stories.length}) →</a></div>
  <div class="homeHighlights">${highlights}</div>
 </section>`
}

function electionPreview(){
 const t=tr
 const groups=['INC','BJP','JD(S)']
 const counts=party=>groups.concat('Others').map((label,index)=>data.filter(member=>index===3?!groups.includes(party(member)):party(member)===label).length)
 const previous=counts(member=>poll18[member.id].p),current=counts(short)
 const switched=data.filter(member=>poll18[member.id].p!==short(member)).length
 const bars=(year,values)=>`<div class="yearBar"><b>${year}</b><div aria-hidden="true">${values.map(value=>`<i style="flex:${value}"></i>`).join('')}</div></div>`
 const totals=groups.concat(t('Others','ಇತರೆ')).map((party,index)=>{
  const difference=current[index]-previous[index]
  return `<div><b>${party}</b><span>${previous[index]} → ${current[index]}</span><strong>${difference>0?'+':''}${difference}</strong></div>`
 }).join('')
 return `<section class="electionPreview">
  <div class="homeHeading"><h2>${t('How Karnataka voted','ಕರ್ನಾಟಕದ ಮತದಾನ')} · 2018 → 2023</h2>
   <a href="#elections">${t('Compare elections','ಚುನಾವಣೆ ಹೋಲಿಸಿ')} →</a></div>
  <div class="changePanel"><div><small>${t('Party changes','ಪಕ್ಷ ಬದಲಾವಣೆ')}</small>
   <h3>${switched} ${t('seats changed winning party.','ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಗೆದ್ದ ಪಕ್ಷ ಬದಲಾಗಿದೆ.')}</h3></div>
   <div>${bars(2018,previous)}${bars(2023,current)}<div class="seatChanges">${totals}</div></div></div>
 </section>`
}

function landing(){
 const t=tr
 const seatOptions=members=>members.map(member=>`<option value="${member.id}">${seat(member)} · ${member.n}</option>`).join('')
 $('main').innerHTML=`
  <div class="homeWelcome">
   <div><b>${t('Know your MLA','ನಿಮ್ಮ ಶಾಸಕರನ್ನು ತಿಳಿಯಿರಿ')}</b>
    <span>${t('Explore 224 constituencies, election results and public affidavits.','224 ಕ್ಷೇತ್ರಗಳ ಚುನಾವಣಾ ಫಲಿತಾಂಶ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಪ್ರಮಾಣಪತ್ರಗಳನ್ನು ನೋಡಿ.')}</span></div>
   <button class="btn" id="findSeat">${t('Find my constituency','ನನ್ನ ಕ್ಷೇತ್ರ ಹುಡುಕಿ')} ↓</button>
  </div>
  <section id="lead"></section>
  ${homeDiscoveries()}
  <section class="atlas" id="homeAtlas">
   <div class="homeHeading"><h2>${t('Who won your constituency?','ನಿಮ್ಮ ಕ್ಷೇತ್ರದಲ್ಲಿ ಗೆದ್ದವರು ಯಾರು?')}</h2>
    <a href="#all">${t('All 224 MLAs','ಎಲ್ಲ 224 ಶಾಸಕರು')} →</a></div>
   <div class="mapSearch">
    <input id="mapQuery" type="search" aria-label="${t('Search by constituency or MLA','ಕ್ಷೇತ್ರ ಅಥವಾ ಶಾಸಕರ ಹೆಸರು ಹುಡುಕಿ')}" placeholder="${t('Search by constituency or MLA','ಕ್ಷೇತ್ರ ಅಥವಾ ಶಾಸಕರ ಹೆಸರು ಹುಡುಕಿ')}">
    <select id="pick" aria-label="${t('Choose a constituency','ಕ್ಷೇತ್ರ ಆಯ್ಕೆಮಾಡಿ')}">${seatOptions(data)}</select>
    <button class="btn" id="expandMap">${t('Expand map','ನಕ್ಷೆ ವಿಸ್ತರಿಸಿ')} ⤢</button>
   </div>
   <div class="layerMenu"><small id="layerHint"></small><div id="layerOptions" role="group" aria-labelledby="layerHint"></div></div>
   <div class="maplayout">
    <div class="mapbox">
     <div class="mapLabels"><div id="mapLegend"></div><div id="mapExplanation"></div><div id="isolateHint"></div></div>
     <svg id="state" viewBox="10 -5 366 565" aria-label="${t('Election winners by constituency','ಕ್ಷೇತ್ರವಾರು ವಿಜೇತರು')}" fill-rule="evenodd">
      ${data.map(member=>`<path id="ac${member.id}" data-seat="${member.id}" d="${boundaries[member.id][1]}"><title></title></path>`).join('')}
      <use id="outline" pointer-events="none" stroke="#102a30" stroke-width="2.5"/>
     </svg>
     <div class="zoom"><button id="zoomIn" aria-label="${t('Zoom in','ಹಿಗ್ಗಿಸಿ')}">+</button><button id="zoomOut" aria-label="${t('Zoom out','ಕುಗ್ಗಿಸಿ')}">−</button><button id="reset">${t('Reset','ಮರುಹೊಂದಿಸಿ')}</button></div>
     <span class="mapnote">${t('Approximate boundaries','ಅಂದಾಜು ಗಡಿಗಳು')} · <a href="#sources">${t('Map credits','ನಕ್ಷೆಯ ಮೂಲ')}</a></span>
    </div>
    <div class="peek"><small>${t('Constituency quick view','ಕ್ಷೇತ್ರದ ಸಂಕ್ಷಿಪ್ತ ವಿವರ')}</small>
     <div id="layerValue" aria-live="polite"></div><div id="preview"></div></div>
   </div>
  </section>
  ${electionPreview()}
  <section class="quick">
   <div class="homeHeading"><h2>${t('MLAs at a glance','ಶಾಸಕರ ಕಿರುಪರಿಚಯ')}</h2>
    <div class="tools"><a href="#candidates">${t('All candidates','ಎಲ್ಲ ಅಭ್ಯರ್ಥಿಗಳು')} →</a>
     <button class="btn" aria-label="${t('Previous MLAs','ಹಿಂದಿನ ಶಾಸಕರು')}" onclick="strip(-1)">←</button>
     <button class="btn" aria-label="${t('Next MLAs','ಮುಂದಿನ ಶಾಸಕರು')}" onclick="strip(1)">→</button></div>
   </div><div id="portraits"></div>
  </section>
  <a class="homeSources" href="#sources">${t('Sources, coverage and methodology','ಮೂಲಗಳು, ವ್ಯಾಪ್ತಿ ಮತ್ತು ವಿಧಾನ')} →</a>`
 press(false)
 strip(0)
 const atlas=$('homeAtlas'),svg=$('state'),query=$('mapQuery'),pick=$('pick')
 let scale=1
 function zoom(value){
  scale=Math.min(32,Math.max(1,value))
  const box=$('ac'+chosen).getBBox()
  const width=366/scale,height=565/scale
  svg.setAttribute('viewBox',scale===1?'10 -5 366 565':[box.x+(box.width-width)/2,box.y+(box.height-height)/2,width,height].join(' '))
 }
 function select(id){
  const member=find(id)
  if(!member)return
  $('preview').hidden=false
  chosen=id
  const previous=poll18[id]
  pick.value=id
  $('outline').setAttribute('href','#ac'+id)
  mapLayers.update(member)
  zoom(scale)
  $('preview').innerHTML=`
   <div class="identity">${photo(member)}<div><small>${t('AC','ಕ್ಷೇತ್ರ')} ${boundaries[id][0]} · ${seat(member)}</small>
    <h2>${member.n}</h2><b>${short(member)} · ${t('2023 winner','2023ರ ವಿಜೇತರು')}</b></div></div>
   ${bar(t('Vote share','ಮತಗಳ ಪಾಲು'),pct(share(member)),share(member)/100)}
   ${row(t('Winning margin','ಗೆಲುವಿನ ಅಂತರ'),num(member.margin)+' '+t('votes','ಮತಗಳು'))}
   ${row(t('Age at filing','ಸಲ್ಲಿಕೆ ವೇಳೆ ವಯಸ್ಸು'),member.age||'—')}
   ${row(t('Education','ಶಿಕ್ಷಣ'),member.e||'—')}
   ${row(t('Declared assets','ಘೋಷಿತ ಆಸ್ತಿ'),amount(member.a))}
   ${row(t('Assets less liabilities','ಸಾಲ ಕಳೆದ ನಂತರದ ಆಸ್ತಿ'),amount(member.net))}
   ${row(t('Pending cases at filing','ಸಲ್ಲಿಕೆ ವೇಳೆ ಬಾಕಿ ಪ್ರಕರಣಗಳು'),num(member.pending))}
   ${row(t('2018 winner','2018ರ ವಿಜೇತರು'),previous.n+' · '+previous.p)}
   <div class="tools">
    <a class="btn primary" href="#mla/${id}">${t('Full profile','ಪೂರ್ಣ ವಿವರ')} →</a>
    <a class="btn" href="#elections/${id}">2018 ↔ 2023</a>
    <button class="btn" onclick="compare(chosen)">${t('Compare MLAs','ಶಾಸಕರ ಹೋಲಿಕೆ')}</button>
    <button class="btn" onclick="card(chosen)">${t('Share report','ವರದಿ ಹಂಚಿ')} ↗</button>
    <button class="btn" id="shareSeat">${t('Share profile','ವಿವರ ಹಂಚಿ')}</button>
   </div>`
  const shareButton=$('shareSeat')
  shareButton.hidden=!navigator.share&&!navigator.clipboard
  shareButton.onclick=async()=>{
   const url=location.origin+'/?lang='+(kn?'kn':'en')+'#mla/'+id
   try{
    if(navigator.share)await navigator.share({title:seat(member)+' · '+member.n,url})
    else{
     await navigator.clipboard.writeText(url)
     shareButton.textContent=t('Link copied','ಲಿಂಕ್ ನಕಲಾಗಿದೆ')
    }
   }catch(error){
    if(error.name!=='AbortError')window.prompt(t('Copy profile link','ವಿವರದ ಲಿಂಕ್ ನಕಲಿಸಿ'),url)
   }
  }
 }
 $('findSeat').onclick=()=>{atlas.scrollIntoView();query.focus({preventScroll:true})}
 $('expandMap').onclick=()=>{
  if(document.fullscreenElement)document.exitFullscreen()
  else atlas.requestFullscreen()
 }
 if(!document.fullscreenEnabled)$('expandMap').hidden=true
 atlas.onfullscreenchange=()=>{
  $('expandMap').textContent=document.fullscreenElement?t('Exit full screen','ಪೂರ್ಣ ಪರದೆಯಿಂದ ಹೊರಬನ್ನಿ'):t('Expand map','ನಕ್ಷೆ ವಿಸ್ತರಿಸಿ')+' ⤢'
 }
 query.oninput=()=>{
  const options=data.filter(member=>match(member,query.value.trim()))
  pick.innerHTML=options.length?seatOptions(options):'<option>'+t('No matches','ಹೊಂದಾಣಿಕೆ ಇಲ್ಲ')+'</option>'
  pick.disabled=!options.length
  $('preview').hidden=!options.length
  if(options.length)select(options[0].id)
 }
 svg.onclick=event=>{
  if(!event.target.dataset.seat)return
  if(query.value){query.value='';pick.disabled=false;pick.innerHTML=seatOptions(data)}
  select(event.target.dataset.seat)
 }
 pick.onchange=()=>select(pick.value)
 $('zoomIn').onclick=()=>zoom(2*scale)
 $('zoomOut').onclick=()=>zoom(scale/2)
 $('reset').onclick=()=>zoom(1)
 mapLayers.setup()
 select(chosen)
}
