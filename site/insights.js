const insights=(()=>{
const degree=new Set(data.filter(d=>['Graduate','Graduate Professional','Post Graduate','Doctorate'].includes(d.e)).map(d=>d.id))
const t=(en,ka)=>kn?ka:en
const md=xs=>{let s=xs.slice().sort((a,b)=>a-b),i=s.length>>1;return !s.length?null:s.length%2?s[i]:(s[i-1]+s[i])/2}
const parties=['INC','BJP','JD(S)','IND','KRPP','SKP']
const colors=['#337baa','#d87b2d','#448e63','#8d6988','#966241','#566c7d']
const group=p=>data.filter(d=>short(d)===p)
const total=r=>r.reduce((v,d)=>v+d.a,0)
const ratio=d=>d.a?100*d.l/d.a:null
const shareText=d=>share(d).toFixed(2)+'%'
const valid=d=>d.a!=null
const tags=()=>({all:t('All stories','ಎಲ್ಲ ಕಥೆಗಳು'),people:t('People','ಜನಪ್ರತಿನಿಧಿಗಳು'),wealth:t('Wealth','ಆಸ್ತಿ'),election:t('Elections','ಚುನಾವಣೆ'),cases:t('Case disclosures','ಪ್ರಕರಣಗಳು')})
function stories(){
 let grow=data.filter(d=>d.growth!=null)
 let all=data.slice()
 const closest=data.slice().sort((left,right)=>left.margin-right.margin).slice(0,1)
 let defs=[
 ['women','people',data.filter(member=>mapLayers.women.has(member.id)),t('women won seats in the 224-member Assembly','ಮಹಿಳೆಯರು 224 ಸದಸ್ಯರ ವಿಧಾನಸಭೆಗೆ ಆಯ್ಕೆಯಾದರು'),t('Each dot represents one Assembly seat. The highlighted dots count women elected in May 2023.','ಪ್ರತಿ ಬಿಂದು ಒಂದು ಕ್ಷೇತ್ರ. ಬಣ್ಣದ ಬಿಂದುಗಳು ಮೇ 2023ರಲ್ಲಿ ಆಯ್ಕೆಯಾದ ಮಹಿಳೆಯರ ಸಂಖ್ಯೆ.'),member=>short(member)],
 ['education','people',eligible.filter(member=>mapLayers.belowGraduate(member.e)),t('winners reported education below graduate level','ವಿಜೇತರು ಪದವಿಗಿಂತ ಕಡಿಮೆ ಶಿಕ್ಷಣ ಘೋಷಿಸಿದ್ದರು'),t('Counts school or literacy levels in the available affidavits. Other and missing qualifications are excluded from the count.','ಲಭ್ಯ ಪ್ರಮಾಣಪತ್ರಗಳಲ್ಲಿ ಶಾಲಾ ಶಿಕ್ಷಣ ಅಥವಾ ಸಾಕ್ಷರತೆ ನಮೂದಿಸಿದವರ ಸಂಖ್ಯೆ. ಇತರೆ ಮತ್ತು ಮಾಹಿತಿ ಇಲ್ಲದವರನ್ನು ಸೇರಿಸಿಲ್ಲ.'),member=>member.e],
 ['young','people',eligible.filter(member=>+member.age>0&&+member.age<40).sort((left,right)=>left.age-right.age),t('winners were under 40 when they filed','ವಿಜೇತರು ಪ್ರಮಾಣಪತ್ರ ಸಲ್ಲಿಸಿದಾಗ 40 ವರ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ವಯಸ್ಸಿನವರಾಗಿದ್ದರು'),t('Age at filing, youngest first. One affidavit was unavailable.','ಪ್ರಮಾಣಪತ್ರ ಸಲ್ಲಿಸಿದಾಗಿನ ವಯಸ್ಸು, ಕಿರಿಯರಿಂದ ಆರಂಭ. ಒಂದು ಪ್ರಮಾಣಪತ್ರ ಲಭ್ಯವಿಲ್ಲ.'),member=>member.age],
 ['top','wealth',eligible.slice(0,10),t('of all declared assets came from just ten households','ಘೋಷಿತ ಆಸ್ತಿಯ ಈ ಪಾಲು ಹತ್ತು ಕುಟುಂಬಗಳದ್ದು'),t('The ten largest declarations divided by the total of all 223 available filings.','ಅತಿ ಹೆಚ್ಚು ಆಸ್ತಿ ಘೋಷಿಸಿದ ಹತ್ತು ಕುಟುಂಬಗಳ ಒಟ್ಟು ಮೊತ್ತವನ್ನು 223 ಕುಟುಂಬಗಳ ಮೊತ್ತದಿಂದ ಭಾಗಿಸಲಾಗಿದೆ.'),d=>amount(d.a),pct(100*total(eligible.slice(0,10))/total(eligible))],
 ['close','election',closest,t('votes decided Jayanagar','ಮತಗಳ ಅಂತರದಲ್ಲಿ ಜಯನಗರದ ಗೆಲುವು'),t('The closest of 224 races. The margin is the difference between the two highest vote totals.','224 ಕ್ಷೇತ್ರಗಳಲ್ಲೇ ಅತಿ ಕಡಿಮೆ ಗೆಲುವಿನ ಅಂತರ. ಮೊದಲ ಇಬ್ಬರ ಮತಗಳ ವ್ಯತ್ಯಾಸ.'),d=>num(d.margin)+t(' votes',' ಮತಗಳು'),num(closest[0].margin)],
 ['debt','wealth',eligible.filter(d=>d.l>d.a).sort((a,b)=>ratio(b)-ratio(a)),t('winners declared liabilities above their assets','ವಿಜೇತರ ಸಾಲ ಮತ್ತು ಬಾಧ್ಯತೆಗಳು ಆಸ್ತಿಗಿಂತ ಹೆಚ್ಚಿದ್ದವು'),t('Liabilities as a percentage of assets. More than 100% means declared liabilities exceeded gross assets.','ಆಸ್ತಿಗೆ ಹೋಲಿಸಿದ ಸಾಲದ ಶೇಕಡಾವಾರು ಪ್ರಮಾಣ. ಶೇ. 100 ಮೀರಿದರೆ ಬಾಧ್ಯತೆಗಳು ಆಸ್ತಿಗಿಂತ ಹೆಚ್ಚು.'),d=>pct(ratio(d))],
 ['double','wealth',grow.filter(d=>d.growth>=100).sort((a,b)=>b.growth-a.growth),t('winners declared at least twice their 2018 assets','ವಿಜೇತರ ಘೋಷಿತ ಆಸ್ತಿ ಕನಿಷ್ಠ ದ್ವಿಗುಣವಾಗಿದೆ'),t('Nominal change between 2018 and 2023 for '+grow.length+' matched households. A low starting value can produce a large percentage.','2018 ಮತ್ತು 2023ರ '+grow.length+' ಕುಟುಂಬಗಳ ಘೋಷಿತ ಮೊತ್ತಗಳ ಹೋಲಿಕೆ. ಆರಂಭಿಕ ಮೊತ್ತ ಕಡಿಮೆ ಇದ್ದರೆ ಶೇಕಡಾವಾರು ಏರಿಕೆ ಹೆಚ್ಚಾಗಬಹುದು.'),d=>pct(d.growth)],
 ['minority','election',all.filter(d=>share(d)<50).sort((a,b)=>share(a)-share(b)),t('MLAs won with less than half the vote','ವಿಜೇತರಿಗೆ ಅರ್ಧಕ್ಕಿಂತ ಕಡಿಮೆ ಮತಗಳು ಬಂದವು'),t('Winner’s votes divided by total votes polled. The filter uses unrounded shares.','ವಿಜೇತರು ಪಡೆದ ಮತಗಳನ್ನು ಒಟ್ಟು ಚಲಾವಣೆಯಾದ ಮತಗಳಿಂದ ಭಾಗಿಸಲಾಗಿದೆ. ಪೂರ್ಣ ನಿಖರತೆಯೊಂದಿಗೆ ಆಯ್ಕೆ ಮಾಡಲಾಗಿದೆ.'),shareText],
 ['pending','cases',eligible.filter(d=>d.pending>0).sort((a,b)=>b.pending-a.pending),t('winners disclosed pending criminal cases','ವಿಜೇತರು ಬಾಕಿ ಕ್ರಿಮಿನಲ್ ಪ್ರಕರಣಗಳನ್ನು ಘೋಷಿಸಿದ್ದರು'),t('Number of pending cases per winner at filing. A pending case does not establish guilt.','ಪ್ರಮಾಣಪತ್ರ ಸಲ್ಲಿಸಿದಾಗ ಬಾಕಿ ಇದ್ದ ಪ್ರಕರಣಗಳ ಸಂಖ್ಯೆ. ಅಪರಾಧ ಸಾಬೀತಾಗಿದೆ ಎಂದರ್ಥವಲ್ಲ.'),d=>num(d.pending)],
 ['convictions','cases',eligible.filter(d=>d.convicted>0).sort((a,b)=>b.convicted-a.convicted),t('winners reported cases with convictions','ವಿಜೇತರು ಶಿಕ್ಷೆಯಾದ ಪ್ರಕರಣಗಳನ್ನು ಘೋಷಿಸಿದ್ದರು'),t('Cases with convictions reported at filing. Check the original affidavit for appeal details.','ಪ್ರಮಾಣಪತ್ರದಲ್ಲಿ ತಿಳಿಸಿದ ಶಿಕ್ಷೆಯಾದ ಪ್ರಕರಣಗಳು. ಮೇಲ್ಮನವಿ ವಿವರಕ್ಕೆ ಮೂಲ ದಾಖಲೆ ನೋಡಿ.'),d=>num(d.convicted)],
 ['big','election',all.sort((a,b)=>b.margin-a.margin).slice(0,10),t('largest victory margins','ಅತಿ ದೊಡ್ಡ ಗೆಲುವಿನ ಅಂತರಗಳು'),t('Ten largest leads by vote count. Constituency sizes vary.','ಮತಗಳ ಸಂಖ್ಯೆಯಲ್ಲಿ ಅತಿ ದೊಡ್ಡ ಹತ್ತು ಅಂತರಗಳು. ಕ್ಷೇತ್ರಗಳ ಗಾತ್ರ ಭಿನ್ನವಾಗಿರುತ್ತದೆ.'),d=>num(d.margin)],
 ['fall','wealth',grow.filter(d=>d.growth<0).sort((a,b)=>a.growth-b.growth),t('winners declared lower asset values in 2023','ವಿಜೇತರ ಘೋಷಿತ ಆಸ್ತಿ ಮೌಲ್ಯ 2023ರಲ್ಲಿ ಇಳಿಯಿತು'),t('A decrease from 2018 among '+grow.length+' matched filings.','ಹೋಲಿಕೆಗೆ ಲಭ್ಯವಿರುವ '+grow.length+' ದಾಖಲೆಗಳಲ್ಲಿ 2018ಕ್ಕಿಂತ ಇಳಿಕೆ.'),d=>pct(d.growth)],
 ['ranking','wealth',eligible,t('household asset declarations ranked','ಕುಟುಂಬಗಳ ಆಸ್ತಿ ಮೌಲ್ಯದ ಶ್ರೇಣಿ'),t('Gross assets before liabilities, highest first.','ಸಾಲ ಕಳೆಯುವ ಮುನ್ನದ ಒಟ್ಟು ಆಸ್ತಿ, ಹೆಚ್ಚು ಮೊತ್ತದಿಂದ ಆರಂಭ.'),d=>money(d.a)],
 ['ratio','wealth',eligible.slice().sort((a,b)=>ratio(b)-ratio(a)),t('liability-to-asset ratios','ಆಸ್ತಿಗೆ ಹೋಲಿಸಿದ ಸಾಲದ ಪ್ರಮಾಣಗಳು'),t('Total liabilities divided by gross declared assets.','ಒಟ್ಟು ಸಾಲ ಮತ್ತು ಬಾಧ್ಯತೆಗಳನ್ನು ಘೋಷಿತ ಆಸ್ತಿಯಿಂದ ಭಾಗಿಸಲಾಗಿದೆ.'),d=>pct(ratio(d))],
 ['growth','wealth',grow.sort((a,b)=>b.growth-a.growth),t('comparable filings across five years','ಐದು ವರ್ಷಗಳ ಅಂತರದ ಹೋಲಿಕೆಗಳು'),t('Total change and compounded annual change from 2018 to 2023. These are household disclosures, not investment returns.','2018ರಿಂದ 2023ರವರೆಗೆ ಒಟ್ಟು ಬದಲಾವಣೆ ಮತ್ತು ವಾರ್ಷಿಕ ಚಕ್ರವೃದ್ಧಿ ದರ. ಇವು ಕುಟುಂಬದ ಆಸ್ತಿ ಘೋಷಣೆಗಳು.'),d=>pct(d.growth)+' / '+pct(100*(Math.pow(d.a/d.h[2018],.2)-1))],
 ['lead','election',data.slice().sort((a,b)=>a.margin-b.margin),t('seats ranked by victory margin','ಗೆಲುವಿನ ಅಂತರದ ಪ್ರಕಾರ ಕ್ಷೇತ್ರಗಳು'),t('Smallest lead first, measured in votes.','ಮತಗಳ ಅಂತರ ಕಡಿಮೆ ಇರುವ ಕ್ಷೇತ್ರದಿಂದ ಆರಂಭ.'),d=>num(d.margin)],
 ['share','election',data.slice().sort((a,b)=>share(b)-share(a)),t('seats ranked by winning vote share','ವಿಜೇತರ ಮತಗಳ ಪಾಲಿನ ಪ್ರಕಾರ ಕ್ಷೇತ್ರಗಳು'),t('Winner’s votes as a percentage of votes polled.','ಚಲಾವಣೆಯಾದ ಒಟ್ಟು ಮತಗಳಲ್ಲಿ ವಿಜೇತರು ಪಡೆದ ಶೇಕಡಾವಾರು ಪಾಲು.'),shareText]]
 return defs.map(([id,cat,r,title,why,value,stat])=>({id,cat,r,title,why,value,stat:stat||num(r.length)}))
}
const storyTitle=()=>t('Did You Know?','ನಿಮಗೆ ಗೊತ್ತೇ?')
const label=()=>t('Karnataka Assembly · May 2023','ಕರ್ನಾಟಕ ವಿಧಾನಸಭೆ · ಮೇ 2023')
const issues=()=>t('Pending cases do not establish guilt. Disclosures reflect the filing date.','ಬಾಕಿ ಪ್ರಕರಣ ಅಪರಾಧದ ಪುರಾವೆಯಲ್ಲ. ಇವು ಸಲ್ಲಿಕೆಯ ದಿನದ ವಿವರಗಳು.')
function distribution(cat){
 let wealth=cat==='wealth',f=wealth?d=>d.a/1e7:share,bins=wealth?[0,1,10,50,100,Infinity]:[0,30,40,50,60,Infinity],r=wealth?eligible:data
 return '<section class="panel hist"><h2>'+(wealth?t('Household assets in ₹ crore','ಕುಟುಂಬದ ಆಸ್ತಿ (₹ ಕೋಟಿ)'):t('Winning vote share (%)','ವಿಜೇತರ ಮತಗಳ ಪಾಲು (%)'))+'</h2>'+bins.slice(1).map((v,i)=>{let n=r.filter(d=>f(d)>=bins[i]&&f(d)<v).length;return bar(v===Infinity?bins[i]+'+':bins[i]+' – <'+v,num(n),n/r.length)}).join('')+'</section>'
}
const rankings=new Set(['ranking','ratio','growth','lead','share','big'])
function visual(story){
 const first=story.r[0]
 if(story.id==='close'){
  return `<div class="finishBoard">
   <div class="finishWinner">${photo(first)}<div><small>${seat(first)} · ${short(first)}</small><b>${first.n}</b></div></div>
   <div>${t('Winner','ವಿಜೇತರು')}<b>${num(first.v)}</b></div>
   <div>${t('Runner-up','ಎರಡನೇ ಸ್ಥಾನ')}<b>${num(first.second)}</b></div>
   <div>${t('Winning margin','ಗೆಲುವಿನ ಅಂತರ')}<b>${num(first.margin)}</b></div>
  </div>`
 }
 const matched=story.id==='double'||story.id==='fall'
 const denominator=matched?data.filter(member=>member.growth!=null).length:story.cat==='election'||story.id==='women'?data.length:eligible.length
 const shareOfAssets=story.id==='top'
 const percent=shareOfAssets?100*total(story.r)/total(eligible):100*story.r.length/denominator
 const unit=matched?t('matched filings','ಹೋಲಿಸಬಹುದಾದ ದಾಖಲೆಗಳು'):denominator===data.length?t('seats','ಕ್ಷೇತ್ರಗಳು'):t('affidavits','ಪ್ರಮಾಣಪತ್ರಗಳು')
 const caption=shareOfAssets?amount(total(story.r))+' / '+amount(total(eligible)):num(story.r.length)+' / '+num(denominator)+' '+unit
 if(story.id==='women'||story.id==='minority'){
  const dots=data.map((member,index)=>`<circle cx="${5+index%28*10}" cy="${5+Math.floor(index/28)*10}" r="3.5" fill="${index<story.r.length?'currentColor':'#d6ded9'}"/>`).join('')
  return `<figure class="storyPlot"><svg viewBox="0 0 280 80" aria-hidden="true">${dots}</svg><figcaption>${caption}</figcaption></figure>`
 }
 return `<figure class="storyPlot"><div class="storyTrack"><i style="width:${percent}%"></i></div><figcaption>${caption}${shareOfAssets?'':' · '+pct(percent)}</figcaption></figure>`
}
function storyTools(story){
 const title=story.stat+' '+story.title
 if(story.cat!=='people')return social.tools('story-'+story.id,title)
 const url=location.origin+'/?lang='+(kn?'kn':'en')+'#story/'+story.id
 const message=encodeURIComponent(label()+' · '+title+' '+url)
 return `<div class="shareActions">
  <a href="https://twitter.com/intent/tweet?text=${message}" target="_blank" rel="noopener">${t('Share on X','X ನಲ್ಲಿ ಹಂಚಿ')}</a>
  <a href="https://wa.me/?text=${message}" target="_blank" rel="noopener">${t('Share on WhatsApp','WhatsApp ನಲ್ಲಿ ಹಂಚಿ')}</a>
  ${navigator.canShare?'<button onclick="insights.save(true)">'+t('Share image','ಚಿತ್ರ ಹಂಚಿ')+' ↗</button>':''}
  <button onclick="insights.save(false)">${t('Download PNG','ಚಿತ್ರ ಉಳಿಸಿ')} ↓</button>
 </div>`
}
function storyCard(story,featured){
 const destination='#story/'+story.id
 const action=t('See names and sources','ಹೆಸರು ಮತ್ತು ಮೂಲ ನೋಡಿ')
 return `<article class="discovery${featured?' spotlight':''}">
  <a href="${destination}">
   <div class="storyCopy">
    <small>${tags()[story.cat]}</small>
    <h2><strong>${story.stat}</strong> ${story.title}</h2>
    ${featured||story.cat==='cases'?'<p>'+story.why+'</p>':''}
   </div>
   ${visual(story)}
   <span class="readStory">${action} →</span>
  </a>
  ${story.cat!=='people'?'<details><summary>'+t('Share or download','ಹಂಚಿ ಅಥವಾ ಉಳಿಸಿ')+'</summary>'+storyTools(story)+'</details>':''}
 </article>`
}
function seatPicker(){
 const choices=data.map(member=>`<option value="${member.id}">${seat(member)}</option>`).join('')
 return `<div class="marginPicker">
  <label for="storySeat">${t('How close was your seat?','ನಿಮ್ಮ ಕ್ಷೇತ್ರದಲ್ಲಿ ಗೆಲುವಿನ ಅಂತರ ಎಷ್ಟು?')}</label>
  <select id="storySeat"><option value="">${t('Choose a constituency','ಕ್ಷೇತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ')}</option>${choices}</select>
  <div id="seatResult" aria-live="polite"></div>
 </div>`
}
function showMargin(event){
 const member=find(event.target.value)
 $('seatResult').innerHTML=member?`<a href="#mla/${member.id}">${member.n} · ${short(member)} ↗</a>
  <b>${num(member.margin)} ${t('votes','ಮತಗಳು')}</b> · ${pct(share(member))} ${t('vote share','ಮತಗಳ ಪಾಲು')}`:''
}
function browse(cat){
 const labels=tags()
 if(!Object.hasOwn(labels,cat))cat='all'
 const collection=stories().filter(story=>cat==='all'||cat===story.cat)
 const lead=collection.find(story=>story.id==='close')||collection[0]
 const features=collection.filter(story=>story!==lead&&!rankings.has(story.id))
 const lists=collection.filter(story=>rankings.has(story.id))
 const filters=Object.entries(labels).map(([id,name])=>`<a href="#stories/${id}" ${id===cat?'aria-current="page"':''}>${name}</a>`).join('')
 const index=lists.map(story=>`<a href="#story/${story.id}"><b>${story.stat}</b> ${story.title}<span>→</span></a>`).join('')
 return `<section class="discoveryPage">
  <div class="storyMast"><div><small>${label()}</small><h1>${storyTitle()}</h1></div>
   <div class="storyFilters" role="group" aria-label="${t('Story topics','ವಿಷಯಗಳು')}">${filters}</div>
  </div>
  ${storyCard(lead,true)}
  ${lead.id==='close'?seatPicker():''}
  <div class="storyGrid">${features.map(story=>storyCard(story,false)).join('')}</div>
  ${lists.length?`<h2>${t('Explore the rankings','ಶ್ರೇಯಾಂಕಗಳನ್ನು ನೋಡಿ')}</h2><div class="storyIndex">${index}</div>`:''}
  ${cat==='cases'?'<a href="#parties">'+t('Compare by party','ಪಕ್ಷವಾರು ಹೋಲಿಕೆ')+' →</a>':''}
  ${['all','wealth','election'].includes(cat)?'<div class=panels>'+['wealth','election'].filter(topic=>cat==='all'||cat===topic).map(distribution).join('')+'</div>':''}
  <a href="#sources">${t('Sources and methods','ಮೂಲ ಮತ್ತು ವಿಧಾನ')} →</a>
 </section>`
}
const partyTitle=()=>t('Party comparison','ಪಕ್ಷಗಳ ಹೋಲಿಕೆ')
const subsets={5:d=>degree.has(d.id),6:d=>d.pending>0,7:d=>d.convicted>0,10:d=>share(d)<50}
function partyMeasures(){
 function count(r,f){return r.length?r.filter(f).length+' / '+r.length:'—'}
 return [
 [t('Seats won','ಗೆದ್ದ ಕ್ಷೇತ್ರಗಳು'),r=>r.length],
 [t('Available affidavits','ಲಭ್ಯ ಪ್ರಮಾಣಪತ್ರಗಳು'),(r,a)=>a.length],
 [t('Total assets','ಒಟ್ಟು ಆಸ್ತಿ'),(r,a)=>amount(a.length?total(a):null)],
 [t('Median assets','ಆಸ್ತಿಯ ಮಧ್ಯಮ ಮೌಲ್ಯ'),(r,a)=>amount(md(a.map(d=>d.a)))],
 [t('Median liabilities','ಸಾಲದ ಮಧ್ಯಮ ಮೌಲ್ಯ'),(r,a)=>amount(md(a.map(d=>d.l)))],
 [t('Median age','ಮಧ್ಯಮ ವಯಸ್ಸು'),(r,a)=>num(md(a.map(d=>+d.age)))],
 [t('Graduate or higher','ಪದವಿ ಅಥವಾ ಹೆಚ್ಚಿನ ಶಿಕ್ಷಣ'),(r,a)=>count(a,d=>degree.has(d.id)),5],
 [t('Pending cases','ಬಾಕಿ ಪ್ರಕರಣಗಳಿರುವವರು'),(r,a)=>count(a,d=>d.pending>0),6],
 [t('Reported convictions','ಶಿಕ್ಷೆ ಘೋಷಿಸಿದವರು'),(r,a)=>count(a,d=>d.convicted>0),7],
 [t('Median winning margin','ಗೆಲುವಿನ ಮಧ್ಯಮ ಅಂತರ'),r=>num(md(r.map(d=>d.margin)))],
 [t('Median winning share','ವಿಜೇತರ ಮತಪಾಲಿನ ಮಧ್ಯಮ ಮೌಲ್ಯ'),r=>pct(md(r.map(share)))],
 [t('Below 50% of votes','ಅರ್ಧಕ್ಕಿಂತ ಕಡಿಮೆ ಮತ'),r=>count(r,d=>share(d)<50),10]]
}
function partyChart(slug){
 const metrics=[
  ['assets',2,a=>total(a),amount],
  ['median',3,a=>md(a.map(d=>d.a)),amount],
  ['education',6,a=>100*a.filter(d=>degree.has(d.id)).length/a.length,pct],
  ['pending',7,a=>100*a.filter(d=>d.pending>0).length/a.length,pct],
  ['margin',9,a=>md(a.map(d=>d.margin)),num]
 ]
 const measures=partyMeasures()
 const [key,i,compute,format]=metrics.find(m=>m[0]===slug)||metrics[0]
 const title=measures[i][0]
 const rate=i===6||i===7
 const rows=parties.map((party,index)=>{
  const members=group(party)
  const sample=i===9?members:members.filter(valid)
  const value=compute(sample)
  const base=rate?measures[i][1](members,sample):sample.length+' '+(i===9?t('seats','ಸ್ಥಾನಗಳು'):t('filings','ದಾಖಲೆಗಳು'))
  return {party,index,value,base,label:format(value)}
 }).sort((a,b)=>b.value-a.value)
 const max=rate?100:Math.max(...rows.map(r=>r.value))
 const description=i===9?t('Median difference in votes between first and second place.','ಮೊದಲ ಮತ್ತು ಎರಡನೇ ಸ್ಥಾನಗಳ ಮತಗಳ ಅಂತರದ ಮಧ್ಯಮ ಮೌಲ್ಯ.'):
  t('223 of 224 affidavits available. One INC filing is missing.','224ರಲ್ಲಿ 223 ಪ್ರಮಾಣಪತ್ರಗಳು ಲಭ್ಯ. ಕಾಂಗ್ರೆಸ್‌ನ ಒಂದು ದಾಖಲೆ ಲಭ್ಯವಿಲ್ಲ.')
 const caution=i===7?t('Pending cases do not establish guilt.','ಬಾಕಿ ಪ್ರಕರಣ ಅಪರಾಧದ ಪುರಾವೆಯಲ್ಲ.'):t('Small groups can be misleading.','ಸಣ್ಣ ಗುಂಪುಗಳನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಹೋಲಿಸಿ.')
 const panel=document.querySelector('.partyChart')
 panel.innerHTML=`<div class="chartHead"><div><small>${label()}</small><h2>${title}</h2></div>
  <button class="btn" id="shareParty">${t('Share chart','ಚಾರ್ಟ್ ಹಂಚಿ')} ↗</button></div>
  <div class="chartTabs">${metrics.map(([k,j])=>`<button data-metric="${k}" aria-pressed="${k===key}">${measures[j][0]}</button>`).join('')}</div>
  <div class="chartBars">${rows.map(r=>`<a href="#group/${r.index}"><b>${r.party}</b><span class="scale"><i style="width:${100*r.value/max}%;background:${colors[r.index]}"></i></span><span>${r.base}</span><strong>${r.label}</strong></a>`).join('')}</div>
  <p>${description} ${caution} <a href="#sources">${t('Sources','ಮೂಲಗಳು')} ↗</a></p>`
 for(const b of panel.querySelectorAll('[data-metric]'))b.onclick=()=>{
  const next=b.dataset.metric
  history.replaceState(history.state,'','#parties/'+next)
  partyChart(next)
  panel.querySelector('[aria-pressed=true]').focus({preventScroll:true})
 }
 $('shareParty').onclick=()=>reportCard({
  title,subtitle:t('Karnataka · Elected MLAs','ಕರ್ನಾಟಕ · ಆಯ್ಕೆಯಾದ ಶಾಸಕರು'),
  path:'parties/'+key,rows:rows.map(r=>[r.party+'   ·   '+r.base,r.label,r.value/max,colors[r.index]]),
  notes:[description,caution]
 })
}
function partyPage(){
 let dims=partyMeasures()
 let rows=parties.map(group)
 return '<div class=intro><small>'+label()+'</small><h1>'+partyTitle()+'</h1><p>'+t('Compare elected members only. Select a group to see its winners. IND groups independent MLAs.','ಗೆದ್ದವರ ವಿವರಗಳ ಹೋಲಿಕೆ. ಹೆಸರುಗಳನ್ನು ನೋಡಲು ಪಕ್ಷ ಆರಿಸಿ. IND ಎಂದರೆ ಪಕ್ಷೇತರರು.')+'</p></div><div class=seatbar>'+rows.map((r,i)=>'<i style="background:'+colors[i]+';flex:'+r.length+'"></i>').join('')+'</div><div class=fields>'+parties.map((p,i)=>'<a class=btn href="#group/'+i+'"><i style="background:'+colors[i]+'"></i>'+p+' · '+rows[i].length+' →</a>').join('')+'</div><section class="partyChart"></section><div class="wrap partygrid"><table><tr><th>'+t('Measure','ವಿವರ')+'</th>'+parties.map(p=>'<th>'+p+'</th>').join('')+'</tr>'+dims.map(([l,f,j])=>'<tr><td>'+l+'</td>'+rows.map((r,i)=>'<td>'+(subsets[j]&&r.some(subsets[j])?'<a href="#group/'+i+'/'+j+'">'+f(r,r.filter(valid))+'</a>':f(r,r.filter(valid)))+'</td>').join('')+'</tr>').join('')+'</table></div>'+note(t('Fractions count MLAs, not individual cases. The median is the middle value. Financial, age, education and case measures use available filings. One INC affidavit is missing. Small groups can be misleading.','ಭಿನ್ನರಾಶಿಗಳು ಶಾಸಕರ ಸಂಖ್ಯೆಯನ್ನು ತೋರಿಸುತ್ತವೆ. ಮಧ್ಯಮ ಮೌಲ್ಯ ಎಂದರೆ ಕ್ರಮವಾಗಿ ಜೋಡಿಸಿದಾಗ ಮಧ್ಯದಲ್ಲಿರುವ ಮೌಲ್ಯ. ಆಸ್ತಿ, ವಯಸ್ಸು, ಶಿಕ್ಷಣ ಮತ್ತು ಪ್ರಕರಣಗಳಿಗೆ ಲಭ್ಯ ದಾಖಲೆಗಳನ್ನು ಬಳಸಲಾಗಿದೆ. ಕಾಂಗ್ರೆಸ್‌ನ ಒಂದು ದಾಖಲೆ ಲಭ್ಯವಿಲ್ಲ. ಸಣ್ಣ ಗುಂಪುಗಳನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಹೋಲಿಸಿ.'))+'<p>'+issues()+'</p><a href="#sources">'+t('Sources and limitations','ಮೂಲಗಳು ಮತ್ತು ಮಿತಿಗಳು')+' →</a>'
}
function records(r,value,l,cat){
 return '<div class=wrap><table><tr><th>'+t('MLA and seat','ಶಾಸಕರು ಮತ್ತು ಕ್ಷೇತ್ರ')+'</th><th>'+l+'</th><th>'+t('Source','ಮೂಲ')+'</th></tr>'+r.map(d=>'<tr><td>'+person(d)+'</td><td class=money>'+value(d)+'</td><td>'+(cat==='election'?link(pdf,'ADR'):aff(d))+'</td></tr>').join('')+'</table></div>'
}
function detail(s){
 if(!s)return browse('all')
 let heading={women:t('Party','ಪಕ್ಷ'),education:t('Education','ಶಿಕ್ಷಣ'),young:t('Age','ವಯಸ್ಸು'),top:'₹',double:'%',fall:'%',growth:t('Total / annual','ಒಟ್ಟು / ವಾರ್ಷಿಕ'),ratio:'%',debt:'%',share:'%',minority:'%',pending:t('Pending','ಬಾಕಿ'),convictions:t('Convictions','ಶಿಕ್ಷೆಯಾದ ಪ್ರಕರಣಗಳು'),ranking:'₹'}[s.id]||t('Margin','ಅಂತರ')
 return '<div class=crumb><a href="#stories/'+s.cat+'">← '+storyTitle()+'</a></div><section class=report><small>'+label()+'</small><h1>'+s.stat+' '+s.title+'</h1><p>'+s.why+'</p>'+storyTools(s)+'<div id=message role=status></div></section><div class=fields><a href="#sources">'+t('Sources and method','ಮೂಲ ಮತ್ತು ವಿಧಾನ')+'</a> · '+(s.id==='women'?link('https://myneta.info/karnataka2023/index.php?action=summary&subAction=winner_women','ADR / MyNeta'):s.cat==='election'?link(pdf,'ADR'):link(base+'Karnataka2023/index.php?action=show_winners&sort=default','ADR / MyNeta'))+'</div>'+(s.cat==='cases'?note(issues()):'')+records(s.r,s.value,heading,s.cat)
}
async function save(shareIt){
 let s=stories().find(d=>d.id===location.hash.split('/')[1]);if(!s)return
 let c=document.createElement('canvas');c.width=c.height=1080
 let ctx=c.getContext('2d')
 await document.fonts.load('bold 52px Kanna','ರಾಜಕೀಯ')
 ctx.fillStyle='#113d3b';ctx.fillRect(0,0,1080,1080)
 function draw(v,y,size,color='#fff'){ctx.fillStyle=color;ctx.font='bold '+size+'px Kanna, Arial';ctx.fillText(v,68,y,944)}
 draw('ರಾಜಕೀಯ     /     '+label(),104,33,'#ffdb9f')
 draw(s.stat,305,136,'#ffdb9f')
 function paragraph(str,y,size,step){let line='';ctx.font='bold '+size+'px Kanna, Arial';for(let w of str.split(' ')){if(ctx.measureText(line+' '+w).width>935){draw(line,y,size);line='';y+=step}line+=(line?' ':'')+w}draw(line,y,size);return y}
 let end=paragraph(s.title,415,52,79)
 paragraph(s.why,end+94,30,48)
 draw(s.cat==='cases'?issues():t('May 2023 election records','ಮೇ 2023ರ ಚುನಾವಣಾ ದಾಖಲೆಗಳು'),913,24,'#cae3dd')
 draw('ADR / MyNeta   ·   '+location.host+'/#story/'+s.id,996,25,'#ffdb9f')
 let blob=await new Promise(resolve=>c.toBlob(resolve)),file=new File([blob],'Rajakiya-'+s.id+'-'+(kn?'kn':'en')+'.png',{type:'image/png'})
 if(shareIt&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file],title:s.title});return}catch(e){if(e.name==='AbortError')return}}
 let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 $('message').textContent=t('Image downloaded.','ಚಿತ್ರ ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ.')
}
function partySummary(measures,members){
 const filings=members.filter(valid)
 const cells=measures.map(([name,measure])=>
  '<div><dt>'+name+'</dt><dd>'+measure(members,filings)+'</dd></div>'
 ).join('')
 return '<dl class="party-summary">'+cells+'</dl><p class="party-context">'+
  t('Financial, age, education and case figures use available affidavits. Case counts show MLAs, not individual cases.',
    'ಆಸ್ತಿ, ಸಾಲ, ವಯಸ್ಸು, ಶಿಕ್ಷಣ ಮತ್ತು ಪ್ರಕರಣಗಳ ಅಂಕಿಅಂಶಗಳು ಲಭ್ಯ ಪ್ರಮಾಣಪತ್ರಗಳನ್ನು ಆಧರಿಸಿವೆ. ಪ್ರಕರಣಗಳ ಅಂಕಿಗಳು ಶಾಸಕರ ಸಂಖ್ಯೆಯನ್ನು ಸೂಚಿಸುತ್ತವೆ.')+'</p>'
}
function shareGroup(p){
 const members=group(p),filings=members.filter(valid)
 const measures=partyMeasures()
 reportCard({
  title:p==='IND'?t('Independents','ಪಕ್ಷೇತರರು'):p,
  subtitle:t('Karnataka · Elected MLAs','ಕರ್ನಾಟಕ · ಆಯ್ಕೆಯಾದ ಶಾಸಕರು'),
  path:'group/'+parties.indexOf(p),
  rows:[0,2,3,6,7,9].map(i=>[measures[i][0],measures[i][1](members,filings)]),
  notes:[t('Available affidavits','ಲಭ್ಯ ಪ್ರಮಾಣಪತ್ರಗಳು')+' · '+filings.length+' / '+members.length,issues()]
 })
}
function groupPage(p,j){
 const members=group(p)
 const measures=partyMeasures()
 const filter=measures.find(([, ,key])=>key===Number(j))
 const r=filter?members.filter(subsets[j]):members
 let [title,fn]=({5:[t('Graduate or higher','ಪದವಿ ಅಥವಾ ಹೆಚ್ಚಿನ ಶಿಕ್ಷಣ'),d=>d.e],6:[t('Pending cases','ಬಾಕಿ ಪ್ರಕರಣಗಳು'),d=>d.pending],7:[t('Convictions declared','ಶಿಕ್ಷೆಯಾದ ಪ್ರಕರಣಗಳು'),d=>d.convicted],10:[t('Vote share','ಮತಗಳ ಪಾಲು'),shareText]})[j]||[t('Declared assets','ಘೋಷಿತ ಆಸ್ತಿ'),d=>amount(d.a)]
 const filterHeading=filter?'<div class="party-filter"><h2>'+filter[0]+' · '+r.length+'</h2><a href="#group/'+parties.indexOf(p)+'">'+t('Show all MLAs','ಎಲ್ಲ ಶಾಸಕರನ್ನು ನೋಡಿ')+'</a></div>':''
 return '<div class=crumb><a href="#parties">← '+partyTitle()+'</a></div>'+
  '<div class="intro party-heading"><small>'+label()+'</small><h1>'+p+' · '+members.length+'</h1><button class=btn id=groupShare>'+t('Share party summary','ಪಕ್ಷದ ವಿವರ ಹಂಚಿ')+' ↗</button></div>'+
  partySummary(measures,members)+filterHeading+((j==='6'||j==='7')?note(issues()):'')+
  records(r,fn,title,j==='10'?'election':'wealth')
}
function open(page,a,b){
 let partyPageActive=['parties','group'].includes(page),storyActive=['stories','story'].includes(page)
 $('parties').className=partyPageActive?'on':'';$('stories').className=storyActive?'on':''
 if(!partyPageActive&&!storyActive)return false
 $('start').className=''
 let p=parties[Number(a)]
 document.title=(partyPageActive?partyTitle():storyTitle())+' | ರಾಜಕೀಯ'
 $('main').innerHTML=page==='group'&&p?groupPage(p,b):partyPageActive?partyPage():page==='story'?detail(stories().find(s=>s.id===a)):browse(a)
 if(partyPageActive&&document.querySelector('.partyChart'))partyChart(a)
 if(page==='group'&&p)$('groupShare').onclick=()=>shareGroup(p)
 if($('storySeat'))$('storySeat').onchange=showMargin
 return true
}
return {open,save,stories}
})()
