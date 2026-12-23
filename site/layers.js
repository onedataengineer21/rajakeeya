const mapLayers=(()=>{
const women=new Set('7777 7933 9186 8971 6845 7526 7580 7624 7706 8347'.split(' '))
const t=(en,ka)=>kn?ka:en
const unknown=()=>t('No data','ಮಾಹಿತಿ ಇಲ್ಲ')
const gray='#adb7ba'
const belowDegree=new Set(['Illiterate','Literate','ಸಾಕ್ಷರ','5th Pass','8th Pass','10th Pass','12th Pass','5ನೇ ತರಗತಿ','8ನೇ ತರಗತಿ','10ನೇ ತರಗತಿ','12ನೇ ತರಗತಿ'])
const belowGraduate=qualification=>belowDegree.has(qualification)
function educationSummary(members){
 const count=members.filter(member=>belowGraduate(member.e)).length
 const other=members.filter(member=>['Others','ಇತರೆ'].includes(member.e)).length
 const missing=members.filter(member=>!member.e||['Not Given','Information not available'].includes(member.e)).length
 return '<b>'+t('Below graduate level','ಪದವಿಗಿಂತ ಕಡಿಮೆ ಶಿಕ್ಷಣ')+' · '+count+' / '+members.length+'</b> · '+t('Other','ಇತರೆ')+' '+other+' · '+unknown()+' '+missing
}
function education(){
 const levels=[
  ['Literate','ಸಾಕ್ಷರ','#cfb67a'],
  ['5th Pass','5ನೇ ತರಗತಿ','#f0ce94'],
  ['8th Pass','8ನೇ ತರಗತಿ','#e99a53'],
  ['10th Pass','10ನೇ ತರಗತಿ','#c55739'],
  ['12th Pass','12ನೇ ತರಗತಿ','#91354f'],
  ['Graduate','ಪದವಿ','#3187b5'],
  ['Graduate Professional','ವೃತ್ತಿಪರ ಪದವಿ','#248369'],
  ['Post Graduate','ಸ್ನಾತಕೋತ್ತರ ಪದವಿ','#524198'],
  ['Doctorate','ಡಾಕ್ಟರೇಟ್','#ae519b'],
  ['Others','ಇತರೆ','#75675c']
 ]
 return {
  title:t('Education','ಶಿಕ್ಷಣ'),
  labels:levels.map(([english,kannada])=>t(english,kannada)),
  colors:levels.map(level=>level[2]),
  index:member=>levels.findIndex(([english,kannada])=>member.e===english||member.e===kannada)
 }
}
function build(){
const cr=t(' cr',' ಕೋಟಿ')
const qualifications=education()
return {
 party:{title:t('Political party','ರಾಜಕೀಯ ಪಕ್ಷ'),labels:['INC','BJP','JD(S)','KRPP','SKP',t('Independent','ಪಕ್ಷೇತರ')],colors:['#377fba','#e68a3c','#42946d','#9160a8','#b14b65','#786848'],index:d=>['INC','BJP','JD(S)','KRPP','SKP','IND'].indexOf(short(d)),note:t('Party at the May 2023 election.','ಮೇ 2023ರ ಚುನಾವಣೆಯಲ್ಲಿದ್ದ ಪಕ್ಷ.')},
 age:{title:t('Age group','ವಯೋವರ್ಗ'),labels:[t('Under 40','40ಕ್ಕಿಂತ ಕಡಿಮೆ'),'40–49','50–59','60–69','70+',unknown()],colors:['#b9dfdb','#70bcb9','#358ca9','#36589a','#39245e',gray],index:d=>!Number(d.age)?5:d.age<40?0:d.age<50?1:d.age<60?2:d.age<70?3:4,note:t('Age in years at the time of filing.','ಪ್ರಮಾಣಪತ್ರ ಸಲ್ಲಿಸಿದಾಗಿನ ವಯಸ್ಸು (ವರ್ಷಗಳಲ್ಲಿ).')},
 gender:{title:t('Gender','ಲಿಂಗ'),labels:[t('Women','ಮಹಿಳೆಯರು'),t('Men','ಪುರುಷರು')],colors:['#b83b48','#55889f'],index:d=>women.has(d.id)?0:1,note:t('May 2023 winners · ','ಮೇ 2023ರ ವಿಜೇತರು · ')+link('https://myneta.info/karnataka2023/index.php?action=summary&subAction=winner_women','ADR / MyNeta')},
 education:{
  title:qualifications.title,
  labels:qualifications.labels.concat(unknown()),
  colors:qualifications.colors.concat(gray),
  index:member=>{
   const level=qualifications.index(member)
   return level<0?qualifications.labels.length:level
  },
  note:t('Education declared by the 2023 winners.','2023ರ ವಿಜೇತರು ಘೋಷಿಸಿದ ಶೈಕ್ಷಣಿಕ ಅರ್ಹತೆ.')+'<br>'+educationSummary(data)
 },
 assets:{title:t('Declared assets','ಘೋಷಿತ ಆಸ್ತಿ'),labels:['< ₹1'+cr,'₹1 – <5'+cr,'₹5 – <10'+cr,'₹10 – <50'+cr,'₹50 – <100'+cr,'₹100+'+cr,unknown()],colors:['#f7dfa2','#f5b963','#e7823b','#c34b40','#8d2955','#481c47',gray],index:d=>d.a==null?6:[1,5,10,50,100,Infinity].findIndex(v=>d.a<v*1e7),note:t('2023 household assets before liabilities, in crore rupees.','ಸಾಲ ಕಳೆಯುವ ಮುನ್ನದ ಕುಟುಂಬದ ಒಟ್ಟು ಆಸ್ತಿ (2023, ಕೋಟಿ ರೂ.).')},
 family:{title:t('Political family','ರಾಜಕೀಯ ಕುಟುಂಬ'),labels:[t('Yes · documented','ಹೌದು · ದಾಖಲೆ ಇದೆ'),t('No · verified','ಇಲ್ಲ · ದೃಢಪಟ್ಟಿದೆ'),t('Unverified','ದೃಢಪಟ್ಟಿಲ್ಲ')],colors:['#704693','#248673',gray],index:d=>d.f?0:d.familyVerifiedNo===true?1:2,note:t('Only documented relationships are marked Yes. Missing records stay unverified.','ದಾಖಲೆಯಿರುವ ಸಂಬಂಧಗಳಿಗೆ ಮಾತ್ರ ಹೌದು ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ. ಸಾಕ್ಷ್ಯ ಇಲ್ಲದಿದ್ದರೆ ದೃಢಪಟ್ಟಿಲ್ಲ ಎಂದು ತೋರಿಸಲಾಗಿದೆ.')}
}}
let mode='party',layers,focus=-1
function draw(){
 const layer=layers[mode],counts=layer.labels.map(()=>0)
 for(const d of data){
 const i=layer.index(d),path=$('ac'+d.id);counts[i]++
 path.setAttribute('fill',layer.colors[i]);path.style.opacity=focus===-1||focus===i?'1':'.16'
 path.querySelector('title').textContent=seat(d)+' · '+d.n+' · '+layer.labels[i]
 }
 $('mapLegend').innerHTML=layer.labels.map((l,i)=>'<button type="button" class="key" style="--c:'+layer.colors[i]+'" aria-pressed="'+(i===focus)+'" data-idx="'+i+'" '+(counts[i]?'':'disabled')+'>'+l+' <b>'+counts[i]+'</b></button>').join('')
 $('mapExplanation').innerHTML=layer.note
 $('layerOptions').innerHTML=Object.entries(layers).map(([id,m])=>'<button type="button" data-layer="'+id+'" aria-pressed="'+(mode===id)+'">'+m.title+'</button>').join('')
 update(find(chosen))
}
function update(d){
 if(!layers||!$("layerValue"))return
 const l=layers[mode],i=l.index(d)
 let value=l.labels[i]
 if(mode==='age'&&d.age)value=d.age+t(' years',' ವರ್ಷ')
 if(mode==='assets'&&d.a!=null)value=money(d.a)
 if(mode==='family'&&d.f)value=d.f
 $('layerValue').innerHTML='<span class="key" style="--c:'+l.colors[i]+'">'+l.title+'</span><b>'+value+'</b>'
}
function setup(){
 layers=build()
 const savedMode=sessionStorage.rajMapLayer
 mode=Object.hasOwn(layers,savedMode)?savedMode:'party';focus=-1
 $('layerOptions').onclick=e=>{let id=e.target.dataset.layer;if(!id)return;mode=id;focus=-1;sessionStorage.rajMapLayer=id;draw()}
 $('mapLegend').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=Number(b.dataset.idx);focus=focus===i?-1:i;draw()}
 $('layerHint').textContent=t('Colour by','ಬಣ್ಣದ ಆಧಾರ')
 $('isolateHint').textContent=t('Select a legend item to highlight its seats. Select again to clear.','ಕ್ಷೇತ್ರಗಳನ್ನು ಎದ್ದು ಕಾಣಿಸಲು ಬಣ್ಣದ ಗುಂಪನ್ನು ಆರಿಸಿ. ಮತ್ತೆ ಒತ್ತಿದರೆ ಎಲ್ಲವೂ ಕಾಣುತ್ತವೆ.')
 draw()
}
return {setup,update,women,education,educationSummary,belowGraduate}
})()
