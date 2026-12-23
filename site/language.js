const requestedLang=new URLSearchParams(location.search).get('lang')
const kn=(['kn','en'].includes(requestedLang)?requestedLang:localStorage.a224lang)==='kn',resume=JSON.parse(sessionStorage.a224restore||'null')
sessionStorage.removeItem('a224restore')
document.documentElement.lang=kn?'kn':'en'
function switchLanguage(){
 sessionStorage.a224restore=JSON.stringify({topic,chosen,offset,filter,party,sortIndex:document.getElementById('sort')?.selectedIndex,term,current,selection,scroll:scrollY,query:document.getElementById('q').value,calc:document.getElementById('calc')?.hidden===false})
 localStorage.a224lang=kn?'en':'kn';let u=new URL(location.href);u.searchParams.set('lang',localStorage.a224lang);location.replace(u.href)
}
const language=document.getElementById('language')
for(const option of language.children)option.setAttribute('aria-pressed',option.lang===document.documentElement.lang)
for(let d of data){
 let [name,place]=names[d.id];d.search=[d.c,d.n,name,place]
 if(kn){
 d.n=name;d.place=place
 d.e=({'Graduate':'ಪದವಿ','Graduate Professional':'ವೃತ್ತಿಪರ ಪದವಿ','Post Graduate':'ಸ್ನಾತಕೋತ್ತರ ಪದವಿ','Doctorate':'ಡಾಕ್ಟರೇಟ್','Others':'ಇತರೆ'})[d.e]||d.e?.replace(/\D+/g,'')+'ನೇ ತರಗತಿ'
 if(!d.a)d.e=''
 if(d.f){let [relation,who]=d.f.split(' · ');d.f=({Son:'ಮಗ',Daughter:'ಮಗಳು',Brothers:'ಸಹೋದರರು',Mother:'ತಾಯಿ',Father:'ತಂದೆ',Spouse:'ಜೀವನ ಸಂಗಾತಿ',Nephew:'ಸಹೋದರ ಅಥವಾ ಸಹೋದರಿಯ ಮಗ'})[relation]+' · '+who}
 }
}
if(kn){
 document.getElementById('parties').textContent='ಪಕ್ಷಗಳು'
 document.getElementById('stories').textContent='ನಿಮಗೆ ಗೊತ್ತೇ?'
 for(let [id,txt] of Object.entries({start:'ಮುಖಪುಟ',all:'ಶಾಸಕರ ಪಟ್ಟಿ',cmp:'ಹೋಲಿಕೆ'}))document.getElementById(id).textContent=txt
 document.querySelector('nav a:last-child').textContent='ಮೂಲಗಳು'
 document.getElementById('q').placeholder='ಶಾಸಕರು ಅಥವಾ ಕ್ಷೇತ್ರ'
 document.getElementById('q').setAttribute('aria-label','ಶಾಸಕರು ಅಥವಾ ಕ್ಷೇತ್ರ')
}
function restore(){
 if(resume){
 topic=resume.topic;chosen=resume.chosen;offset=resume.offset;filter=resume.filter;party=resume.party;term=resume.term;current=resume.current;selection=resume.selection
 }
 render()
 if(resume){
 if($('sort')&&resume.sortIndex){$('sort').selectedIndex=resume.sortIndex;$('sort').onchange({target:$('sort')})}
 if($('calc')&&resume.calc)$('calc').hidden=false
 if(resume.query){$('q').value=resume.query;$('q').dispatchEvent(new Event('input'))}
 document.fonts.ready.then(()=>scrollTo(0,resume.scroll))
 }
}
function card(id){
 const d=find(id)
 const known=d.a!=null
 return reportCard({
  title:d.n,subtitle:seat(d)+'   ·   '+short(d),path:'mla/'+d.id,
  rows:[
   [tr('Vote share','ಮತಗಳ ಪಾಲು'),pct(share(d)),share(d)/100],
   [tr('Winning margin','ಗೆಲುವಿನ ಅಂತರ'),num(d.margin)],
   [tr('Education','ಶಿಕ್ಷಣ'),known?d.e:'—'],
   [tr('Declared assets','ಘೋಷಿತ ಆಸ್ತಿ'),amount(d.a)],
   [tr('Liabilities','ಸಾಲ'),amount(d.l)],
   [tr('Pending cases','ಬಾಕಿ ಪ್ರಕರಣಗಳು'),num(d.pending)]
  ],
  notes:[known?tr('Household declarations at filing.','ಪ್ರಮಾಣಪತ್ರದಲ್ಲಿ ಘೋಷಿಸಿದ ಕುಟುಂಬದ ವಿವರಗಳು.'):tr('Affidavit unavailable. Dashes indicate missing data.','ಪ್ರಮಾಣಪತ್ರ ಲಭ್ಯವಿಲ್ಲ. ಗೆರೆಗಳು ಮಾಹಿತಿ ಇಲ್ಲದಿರುವುದನ್ನು ಸೂಚಿಸುತ್ತವೆ.'),
   tr('A pending case does not establish guilt.','ಬಾಕಿ ಪ್ರಕರಣ ಅಪರಾಧದ ಪುರಾವೆಯಲ್ಲ.')]
 })
}

async function reportCard({title,subtitle,path,rows,notes}){
 const lang=kn?'kn':'en'
 const url=location.origin+'/?lang='+lang+'#'+path
 const fileName='Rajakeeya-'+path.replace('/','-')+'-'+lang+'.png'
 const dialog=document.createElement('dialog')
 dialog.className='reportPreview'
 dialog.setAttribute('aria-labelledby','previewTitle')
 dialog.innerHTML=`<div class="chartHead"><h2 id="previewTitle">${tr('Share a snapshot','ಚಿತ್ರ ಹಂಚಿ')}</h2>
 <button class="btn" aria-label="${tr('Close','ಮುಚ್ಚಿ')}">×</button></div>
 <canvas width="1080" height="1350" role="img"></canvas>
 <div class="shareActions"><button hidden data-send>${tr('Share image','ಚಿತ್ರ ಹಂಚಿ')} ↗</button>
 <button data-copy>${tr('Copy link','ಲಿಂಕ್ ನಕಲಿಸಿ')}</button>
 <a href="https://wa.me/?text=${encodeURIComponent(title+' · '+subtitle+' '+url)}" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
 <a hidden data-save>${tr('Download PNG','ಚಿತ್ರ ಉಳಿಸಿ')} ↓</a></div>
 <div role="status"></div></dialog>`
 document.body.append(dialog)
 const get=s=>dialog.querySelector(s)
 const status=get('[role=status]')
 const canvas=get('canvas')
 canvas.setAttribute('aria-label',[title,subtitle,...rows.map(([k,v])=>k+' '+v),...notes].join('. '))
 let objectUrl
 dialog.onclose=()=>{if(objectUrl)URL.revokeObjectURL(objectUrl);dialog.remove()}
 get('button').onclick=()=>dialog.close()
 get('[data-copy]').onclick=async()=>{
  try{await navigator.clipboard.writeText(url);status.textContent=tr('Link copied','ಲಿಂಕ್ ನಕಲಾಗಿದೆ')}
  catch{status.textContent=url}
 }
 dialog.showModal()
 await document.fonts.load('bold 40px Kanna','ರಾಜಕೀಯ').catch(()=>{})
 if(!dialog.open)return
 const ctx=canvas.getContext('2d')
 const green=document.documentElement.dataset.palette==='green'
 const ink=green?'#103b3a':'#751d2a',accent=green?'#a5e6d3':'#ffdc73'
 function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
 function line(value,x,y,size,color,width=944,align='left'){
  ctx.textAlign=align
  ctx.fillStyle=color
  ctx.font='bold '+size+'px Kanna,Arial,sans-serif'
  ctx.fillText(value,x,y,width)
 }
 rect(0,0,1080,1350,ink)
 line('ರಾಜಕೀಯ    /    '+tr('Karnataka Assembly','ಕರ್ನಾಟಕ ವಿಧಾನಸಭೆ')+'    ·    2023',68,92,36,accent)
 line(title,68,209,74,'white')
 line(subtitle,68,287,40,'white')
 rect(0,350,1080,765,'#fbfaf5')
 rows.forEach(([label,value,portion,color],i)=>{
  const y=425+123*i
  line(label,68,y,36,ink,490)
  line(value,1012,y,43,ink,425,'right')
  rect(68,y+35,944,portion==null?2:12,'#e4e4dc')
  if(portion!=null)rect(68,y+35,944*portion,12,color||ink)
 })
 notes.forEach((v,i)=>line(v,68,1180+i*50,30,'white'))
 line('ADR / MyNeta   ·   '+url.replace(/^https?:\/\//,''),68,1301,26,accent)
 const blob=await new Promise(resolve=>canvas.toBlob(resolve))
 if(!dialog.open||!blob)return
 const save=get('[data-save]')
 save.href=objectUrl=URL.createObjectURL(blob)
 save.download=fileName
 save.hidden=false
 const file=new File([blob],fileName,{type:'image/png'})
 if(navigator.canShare?.({files:[file]})){
  const send=get('[data-send]')
  send.hidden=false
  send.onclick=async()=>{
   try{await navigator.share({files:[file],text:title+' · '+url})}
   catch(e){if(e.name!=='AbortError')status.textContent=tr('Download the PNG to share it.','ಹಂಚಲು ಚಿತ್ರ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.')}
  }
 }
}
if(kn){
 const f=document.getElementById('sources'),urls=[...f.querySelectorAll('a')].map(a=>a.href),ref=(i,s)=>'<a href="'+urls[i]+'">'+s+'</a>'
 urls.splice(2,0,'https://www.adrindia.org/sites/default/files/Analysis_of_Vote_Share_and_Margin_of_Victory_of_Winners_Karnataka_Assembly_2023_Finalver_English.pdf')
 f.innerHTML='<h3>ಮಾಹಿತಿ ಮೂಲಗಳು ಮತ್ತು ಮಿತಿಗಳು</h3><p>ಮೇ 2023ರ ಕರ್ನಾಟಕ ವಿಧಾನಸಭಾ ಚುನಾವಣೆಯಲ್ಲಿ ಗೆದ್ದವರ ಮಾಹಿತಿ. ನಂತರದ ಪಕ್ಷ ಬದಲಾವಣೆಗಳು, ಉಪಚುನಾವಣೆಗಳು ಮತ್ತು ಪ್ರಕರಣಗಳಲ್ಲಿನ ಬದಲಾವಣೆಗಳು ಇದರಲ್ಲಿ ಸೇರಿಲ್ಲ.</p><p>'+ref(0,'ಎಡಿಆರ್ / ಮೈನೇತಾ')+' ಮೂಲದಿಂದ 223 ವಿಜೇತರ ಚಿತ್ರಗಳು ಮತ್ತು ಕುಟುಂಬದ ಘೋಷಿತ ಆಸ್ತಿ ವಿವರಗಳನ್ನು ಪಡೆಯಲಾಗಿದೆ. '+ref(1,'ಕೆ. ಜೆ. ಜಾರ್ಜ್ ಅವರ ಸ್ಪಷ್ಟ ಮತ್ತು ಸಂಪೂರ್ಣ ಪ್ರಮಾಣಪತ್ರ ಲಭ್ಯವಿರಲಿಲ್ಲ.')+' ಆಸ್ತಿಯ ಏರಿಕೆಯಲ್ಲಿ ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಮತ್ತು ಕುಟುಂಬದ ಘೋಷಣೆಗಳ ಬದಲಾವಣೆಯೂ ಸೇರಿರಬಹುದು. ಈ ಮೊತ್ತದಿಂದ ಅಕ್ರಮ ನಡೆದಿದೆ ಎಂದು ತೀರ್ಮಾನಿಸಲಾಗದು.</p><p>'+ref(2,'ಎಡಿಆರ್ ಚುನಾವಣಾ ವರದಿ')+' ಎಲ್ಲಾ 224 ಕ್ಷೇತ್ರಗಳ ಮತಗಳ ಮೂಲ. ವಿಜೇತರು ಪಡೆದ ಮತಗಳನ್ನು ಒಟ್ಟು ಚಲಾವಣೆಯಾದ ಮತಗಳಿಂದ ಭಾಗಿಸಿ ಮತಗಳ ಪಾಲನ್ನು ಲೆಕ್ಕ ಹಾಕಲಾಗಿದೆ. ಬಾಕಿ ಪ್ರಕರಣ ಎಂದರೆ ಅಪರಾಧ ಸಾಬೀತಾಗಿದೆ ಎಂದಲ್ಲ.</p><p>2008, 2013, 2018 ಮತ್ತು 2023ರ ಫಲಿತಾಂಶಗಳಲ್ಲಿ ಹೆಸರು ಮತ್ತು ಕ್ಷೇತ್ರ ಅಥವಾ ಅಭ್ಯರ್ಥಿ ಸಂಖ್ಯೆಯ ಆಧಾರದಲ್ಲಿ ಗೆಲುವುಗಳನ್ನು ಜೋಡಿಸಲಾಗಿದೆ. ಹಿಂದಿನ ಗೆಲುವುಗಳು ಮತ್ತು ರಾಜಕೀಯ ಸಂಬಂಧಗಳ ಪಟ್ಟಿ ಅಪೂರ್ಣವಾಗಿರಬಹುದು. ಹೆಸರುಗಳನ್ನು ಕನ್ನಡಕ್ಕೆ ಲಿಪ್ಯಂತರಿಸಲಾಗಿದೆ. ಮೂಲ ದಾಖಲೆಗಳಲ್ಲಿನ ಕೆಲವು ವಿವರಗಳು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿವೆ.</p><h3>ನಕ್ಷೆಯ ಮೂಲ</h3><p>'+ref(3,'India Electoral Boundaries (Whistling Citizen)')+' · '+ref(4,'DataMeet India')+' · '+ref(5,'ಮೂಲಗಳ ಪಟ್ಟಿ')+' · '+ref(6,'ರೂಪಾಂತರಿಸಿದ ನಕ್ಷೆ')+' · '+ref(7,'CC BY-SA 4.0')+'. ನಕ್ಷೆಯ ಗಡಿಗಳು ಅಂದಾಜು ಮಾತ್ರ. ಇವು ಅಧಿಕೃತ ಗಡಿಗಳಲ್ಲ.</p><span hidden id=method></span>'
}
if(kn) document.getElementById('recordsNav').textContent='ದಾಖಲೆಗಳು'
if(kn)document.getElementById('candidatesNav').textContent='ಅಭ್ಯರ್ಥಿಗಳು'
