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
 for(let [id,txt] of Object.entries({start:'ಮುಖಪುಟ',all:'ಶಾಸಕರ ಪಟ್ಟಿ',cmp:'ಹೋಲಿಕೆ',list:'ನನ್ನ ಪಟ್ಟಿ'}))document.getElementById(id).textContent=txt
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
async function card(id){await document.fonts.load('bold 36px Kanna','ರಾಜಕೀಯ');
 const d=find(id),c=document.createElement('canvas');c.width=1080;c.height=1080
 let ctx=c.getContext('2d')
 ctx.fillStyle=(document.documentElement.dataset.palette==='green'?'#103b3a':'#841f2d');ctx.fillRect(0,0,1080,1080)
 function line(s,y,size,color='#fff',x=65,width=950){ctx.fillStyle=color;ctx.font='bold '+size+'px Kanna,Arial';ctx.fillText(s,x,y,width)}
 line('ರಾಜಕೀಯ     /     '+(kn?'ಕರ್ನಾಟಕ':'Karnataka')+' 2023',100,36,(document.documentElement.dataset.palette==='green'?'#ffda9c':'#f4c542'))
 line(d.n,245,74);line(seat(d)+'  ·  '+short(d),327,42,(document.documentElement.dataset.palette==='green'?'#b6d8d1':'#ffe7cd'))
 let labels=kn?['ಮತಗಳ ಪಾಲು','ಗೆಲುವಿನ ಅಂತರ','ಘೋಷಿತ ಆಸ್ತಿ','ಸಾಲ ಕಳೆದ ಬಳಿಕ','ಬಾಕಿ ಪ್ರಕರಣಗಳು']:['Vote share','Winning margin','Declared assets','After liabilities','Pending cases']
 ;[pct(share(d)),num(d.margin),amount(d.a),amount(d.net),num(d.pending)].forEach((v,i)=>{line(labels[i],455+92*i,38,(document.documentElement.dataset.palette==='green'?'#c6dfd9':'#ffe7cd'),65,530);line(v,455+92*i,42,'white',630,400)})
 line(kn?'ಮೇ 2023ರ ಮಾಹಿತಿ · ಬಾಕಿ ಪ್ರಕರಣ ಎಂದರೆ ಅಪರಾಧ ಸಾಬೀತಾಗಿದೆ ಎಂದಲ್ಲ.':'May 2023 disclosures · A pending case does not establish guilt.',950,26)
 line('ADR / MyNeta   ·   '+location.host+'/?lang='+(kn?'kn':'en')+'#mla/'+id,1014,25,(document.documentElement.dataset.palette==='green'?'#ffda9c':'#f4c542'))
 let a=document.createElement('a');a.download='ರಾಜಕೀಯ-'+d.id+'-'+(kn?'kn':'en')+'.png';a.href=c.toDataURL();a.click()
}
if(kn){
 const f=document.getElementById('sources'),urls=[...f.querySelectorAll('a')].map(a=>a.href),ref=(i,s)=>'<a href="'+urls[i]+'">'+s+'</a>'
 urls.splice(2,0,'https://www.adrindia.org/sites/default/files/Analysis_of_Vote_Share_and_Margin_of_Victory_of_Winners_Karnataka_Assembly_2023_Finalver_English.pdf')
 f.innerHTML='<h3>ಮಾಹಿತಿ ಮೂಲಗಳು ಮತ್ತು ಮಿತಿಗಳು</h3><p>ಮೇ 2023ರ ಕರ್ನಾಟಕ ವಿಧಾನಸಭಾ ಚುನಾವಣೆಯಲ್ಲಿ ಗೆದ್ದವರ ಮಾಹಿತಿ. ನಂತರದ ಪಕ್ಷ ಬದಲಾವಣೆಗಳು, ಉಪಚುನಾವಣೆಗಳು ಮತ್ತು ಪ್ರಕರಣಗಳಲ್ಲಿನ ಬದಲಾವಣೆಗಳು ಇದರಲ್ಲಿ ಸೇರಿಲ್ಲ.</p><p>'+ref(0,'ಎಡಿಆರ್ / ಮೈನೇತಾ')+' ಮೂಲದಿಂದ 223 ವಿಜೇತರ ಚಿತ್ರಗಳು ಮತ್ತು ಕುಟುಂಬದ ಘೋಷಿತ ಆಸ್ತಿ ವಿವರಗಳನ್ನು ಪಡೆಯಲಾಗಿದೆ. '+ref(1,'ಕೆ. ಜೆ. ಜಾರ್ಜ್ ಅವರ ಸ್ಪಷ್ಟ ಮತ್ತು ಸಂಪೂರ್ಣ ಪ್ರಮಾಣಪತ್ರ ಲಭ್ಯವಿರಲಿಲ್ಲ.')+' ಆಸ್ತಿಯ ಏರಿಕೆಯಲ್ಲಿ ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಮತ್ತು ಕುಟುಂಬದ ಘೋಷಣೆಗಳ ಬದಲಾವಣೆಯೂ ಸೇರಿರಬಹುದು. ಈ ಮೊತ್ತದಿಂದ ಅಕ್ರಮ ನಡೆದಿದೆ ಎಂದು ತೀರ್ಮಾನಿಸಲಾಗದು.</p><p>'+ref(2,'ಎಡಿಆರ್ ಚುನಾವಣಾ ವರದಿ')+' ಎಲ್ಲಾ 224 ಕ್ಷೇತ್ರಗಳ ಮತಗಳ ಮೂಲ. ವಿಜೇತರು ಪಡೆದ ಮತಗಳನ್ನು ಒಟ್ಟು ಚಲಾವಣೆಯಾದ ಮತಗಳಿಂದ ಭಾಗಿಸಿ ಮತಗಳ ಪಾಲನ್ನು ಲೆಕ್ಕ ಹಾಕಲಾಗಿದೆ. ಬಾಕಿ ಪ್ರಕರಣ ಎಂದರೆ ಅಪರಾಧ ಸಾಬೀತಾಗಿದೆ ಎಂದಲ್ಲ.</p><p>2008, 2013, 2018 ಮತ್ತು 2023ರ ಫಲಿತಾಂಶಗಳಲ್ಲಿ ಹೆಸರು ಮತ್ತು ಕ್ಷೇತ್ರ ಅಥವಾ ಅಭ್ಯರ್ಥಿ ಸಂಖ್ಯೆಯ ಆಧಾರದಲ್ಲಿ ಗೆಲುವುಗಳನ್ನು ಜೋಡಿಸಲಾಗಿದೆ. ಹಿಂದಿನ ಗೆಲುವುಗಳು ಮತ್ತು ರಾಜಕೀಯ ಸಂಬಂಧಗಳ ಪಟ್ಟಿ ಅಪೂರ್ಣವಾಗಿರಬಹುದು. ಹೆಸರುಗಳನ್ನು ಕನ್ನಡಕ್ಕೆ ಲಿಪ್ಯಂತರಿಸಲಾಗಿದೆ. ಮೂಲ ದಾಖಲೆಗಳಲ್ಲಿನ ಕೆಲವು ವಿವರಗಳು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿವೆ.</p><h3>ನಕ್ಷೆಯ ಮೂಲ</h3><p>'+ref(3,'India Electoral Boundaries (Whistling Citizen)')+' · '+ref(4,'DataMeet India')+' · '+ref(5,'ಮೂಲಗಳ ಪಟ್ಟಿ')+' · '+ref(6,'ರೂಪಾಂತರಿಸಿದ ನಕ್ಷೆ')+' · '+ref(7,'CC BY-SA 4.0')+'. ನಕ್ಷೆಯ ಗಡಿಗಳು ಅಂದಾಜು ಮಾತ್ರ. ಇವು ಅಧಿಕೃತ ಗಡಿಗಳಲ್ಲ.</p><span hidden id=method></span>'
}
if(kn) document.getElementById('recordsNav').textContent='ದಾಖಲೆಗಳು'
if(kn)document.getElementById('candidatesNav').textContent='ಅಭ್ಯರ್ಥಿಗಳು'
