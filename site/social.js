const social=(()=>{
const host=location.origin
const prefix=()=>kn?'kn-':'en-'
const titles=new Map()
const online=true
function tools(key,title){
titles.set(key,title)
const name=prefix()+key,img='share/'+name+'.png'
return '<div class="shareActions" data-key="'+key+'"><button type=button onclick="social.prepare(this,0)">'+tr('Share on X','X ನಲ್ಲಿ ಹಂಚಿ')+'</button><button type=button onclick="social.prepare(this,1)">'+tr('Share on WhatsApp','WhatsApp ನಲ್ಲಿ ಹಂಚಿ')+'</button><button type=button onclick="social.prepare(this,2)">'+tr('Copy caption','ಶೀರ್ಷಿಕೆ ನಕಲಿಸಿ')+'</button><a href="'+img+'" download="Rajakeeya-'+name+'.png">'+tr('Download PNG','ಚಿತ್ರ ಉಳಿಸಿ')+' ↓</a></div>'
}
function caption(k){
const t=tr,p=k.startsWith('2018'),year=p?'2018':k==='comparison'?'2018 → 2023':'2023',id=k.replace(/^20(18|23)-/,'')
const ask=t('Who won your constituency?','ನಿಮ್ಮ ಕ್ಷೇತ್ರದಲ್ಲಿ ಗೆದ್ದವರು ಯಾರು?')
const prompts={
'1':t('How much did the ten wealthiest winners declare?','ಅತಿ ಹೆಚ್ಚು ಆಸ್ತಿ ಘೋಷಿಸಿದ ಹತ್ತು ಮಂದಿಯ ಪಾಲೆಷ್ಟು?'),
'2':t('A declared case does not establish guilt.','ಪ್ರಕರಣ ದಾಖಲಾಗಿರುವುದೇ ಅಪರಾಧದ ಪುರಾವೆಯಲ್ಲ.'),
'3':t('How many of Karnataka’s 224 seats went to women?','ಕರ್ನಾಟಕದ 224 ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಮಹಿಳೆಯರು ಗೆದ್ದದ್ದು ಎಷ್ಟು?'),
'4':t('How old was your MLA at election time?','ಚುನಾವಣೆಯ ಸಮಯದಲ್ಲಿ ನಿಮ್ಮ ಶಾಸಕರ ವಯಸ್ಸೆಷ್ಟು?'),
'5':t('How close was the contest in your seat?','ನಿಮ್ಮ ಕ್ಷೇತ್ರದಲ್ಲಿ ಗೆಲುವಿನ ಅಂತರ ಎಷ್ಟಿತ್ತು?'),
'6':t('These are the family links documented so far.','ಇದುವರೆಗೆ ದೃಢಪಟ್ಟ ಸಂಬಂಧಗಳ ಲೆಕ್ಕವಿದು.'),
'7':t('Based on 150 matched filings from 2018 and 2023.','2018 ಮತ್ತು 2023ರ 150 ಹೋಲಿಸಬಹುದಾದ ಘೋಷಣೆಗಳ ಆಧಾರದಲ್ಲಿ.'),
'comparison':t('Did your constituency switch parties?','ನಿಮ್ಮ ಕ್ಷೇತ್ರದಲ್ಲಿ ಗೆದ್ದ ಪಕ್ಷ ಬದಲಾಯಿತೇ?')
}
let text=titles.get(k)+'\n\n'+(prompts[id]||ask)
if(id==='0')text=t('224 seats. 113 for a majority.','224 ಸ್ಥಾನಗಳು. ಬಹುಮತಕ್ಕೆ ಬೇಕಾಗಿದ್ದು 113.')+'\n\n'+(p?t('BJP 104 · Congress 80 · JD(S) 37 · Others 3','ಬಿಜೆಪಿ 104 · ಕಾಂಗ್ರೆಸ್ 80 · ಜೆಡಿಎಸ್ 37 · ಇತರೆ 3'):t('Congress 135 · BJP 66 · JD(S) 19 · Others 4','ಕಾಂಗ್ರೆಸ್ 135 · ಬಿಜೆಪಿ 66 · ಜೆಡಿಎಸ್ 19 · ಇತರೆ 4'))+'\n\n'+ask
if(k.startsWith('story-')){
let descriptions={
top:t('Just ten households accounted for 46.4% of the assets declared in 223 winning affidavits.','223 ವಿಜೇತರ ಒಟ್ಟು ಘೋಷಿತ ಆಸ್ತಿಯಲ್ಲಿ ಕೇವಲ ಹತ್ತು ಕುಟುಂಬಗಳ ಪಾಲು 46.4%.'),
close:t('Just 16 votes decided Jayanagar. How close was the race in your constituency?','ಜಯನಗರದಲ್ಲಿ ಗೆಲುವಿನ ಅಂತರ ಕೇವಲ 16 ಮತಗಳು. ನಿಮ್ಮ ಕ್ಷೇತ್ರದಲ್ಲಿ ಎಷ್ಟು?'),
pending:t('121 winners disclosed pending criminal cases. A pending case does not establish guilt.','121 ವಿಜೇತರು ಬಾಕಿ ಕ್ರಿಮಿನಲ್ ಪ್ರಕರಣಗಳನ್ನು ಘೋಷಿಸಿದ್ದರು. ಬಾಕಿ ಪ್ರಕರಣ ಅಪರಾಧದ ಪುರಾವೆಯಲ್ಲ.'),
double:t('Of 150 winners with comparable filings, 61 declared at least twice as much in assets as in 2018.','ಹೋಲಿಸಬಹುದಾದ 150 ಘೋಷಣೆಗಳಲ್ಲಿ 61 ಮಂದಿಯ ಆಸ್ತಿ 2018ರಿಂದ ಕನಿಷ್ಠ ದ್ವಿಗುಣಗೊಂಡಿದೆ.'),
minority:t('118 of 224 winners received less than half the votes. What was the vote share in your seat?','224 ವಿಜೇತರಲ್ಲಿ 118 ಮಂದಿಗೆ ಅರ್ಧಕ್ಕಿಂತ ಕಡಿಮೆ ಮತಗಳು ಬಂದವು. ನಿಮ್ಮ ಕ್ಷೇತ್ರದಲ್ಲಿ ಎಷ್ಟು?')}
text=descriptions[id.slice(6)]||titles.get(k)+'\n\n'+(id==='story-convictions'?t('As disclosed at filing. Check the affidavits for appeal details.','ಸಲ್ಲಿಕೆಯ ಸಂದರ್ಭದ ಮಾಹಿತಿ. ಮೇಲ್ಮನವಿ ವಿವರಗಳಿಗೆ ಪ್ರಮಾಣಪತ್ರ ನೋಡಿ.'):id==='story-fall'||id==='story-growth'?t('How did declared assets change from 2018 to 2023?','2018ರಿಂದ 2023ರವರೆಗೆ ಘೋಷಿತ ಆಸ್ತಿ ಹೇಗೆ ಬದಲಾಯಿತು?'):['story-lead','story-share','story-big'].includes(id)?t('Where does your constituency rank?','ನಿಮ್ಮ ಕ್ಷೇತ್ರದ ಸ್ಥಾನ ಯಾವುದು?'):t('What did your MLA declare?','ನಿಮ್ಮ ಶಾಸಕರು ಘೋಷಿಸಿದ ಆಸ್ತಿ ಮತ್ತು ಸಾಲ ಎಷ್ಟು?'))
}
return t('Karnataka Assembly','ಕರ್ನಾಟಕ ವಿಧಾನಸಭೆ')+' · '+year+'\n\n'+text+'\n\nರಾಜಕೀಯ | '+t('Your MLA. Your questions.','ನಿಮ್ಮ ಶಾಸಕರು. ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳು.')
}
async function prepare(b,mode){
const key=b.closest('.shareActions').dataset.key,name=prefix()+key,url=host+'/share/'+name+'.html',img='share/'+name+'.png',t=tr
const message=caption(key)
if(mode===2){try{await navigator.clipboard.writeText(message);const prev=b.textContent;b.textContent=t('Copied ✓','ನಕಲಾಗಿದೆ ✓');setTimeout(()=>b.textContent=prev,1800);return}catch{}}
document.getElementById('shareBox')?.remove()
const box=document.createElement('dialog')
box.id='shareBox';box.setAttribute('aria-labelledby','shareTitle')
box.innerHTML='<div class="shareTop"><h2 id=shareTitle>'+[t('Share on X','X ನಲ್ಲಿ ಹಂಚಿ'),t('Share on WhatsApp','WhatsApp ನಲ್ಲಿ ಹಂಚಿ'),t('Copy caption','ಶೀರ್ಷಿಕೆ ನಕಲಿಸಿ')][mode]+'</h2><button id=scClose aria-label="'+t('Close','ಮುಚ್ಚಿ')+'">×</button></div><img id=scImg><textarea id=scText rows=6 aria-label="'+t('Caption','ಬರಹ')+'"></textarea><div class=scOptions><button id=scCaption>'+t('Copy caption','ಬರಹ ನಕಲಿಸಿ')+'</button><button id=scImage>'+t('Copy image','ಚಿತ್ರ ನಕಲಿಸಿ')+'</button><a id=scFile>'+t('Download PNG','ಚಿತ್ರ ಉಳಿಸಿ')+' ↓</a></div><label id=scLabel><input id=scLink type=checkbox> '+t('Include insight link','ಲಿಂಕ್ ಸೇರಿಸಿ')+'</label><p id=scHelp></p><div class=scOptions><button id=scNative hidden>'+t('Share image via device','ಚಿತ್ರ ಹಂಚಿಕೊಳ್ಳಿ')+'</button><button id=scOpen></button></div><p id=scStatus role=status></p>'
document.body.append(box)
const el=id=>box.querySelector('#sc'+id),status=s=>el('Status').textContent=s
el('Img').src=img;el('Img').alt=titles.get(key)
el('File').href=img;el('File').download='Rajakeeya-'+name+'.png'
el('Text').value=message;el('Label').hidden=!online
const full=()=>el('Text').value.trim()+(el('Link').checked?'\n\n'+url:'')
const app=mode===1?'WhatsApp':'X'
const hint=t('The caption opens in '+app+'. Paste the copied image or attach the PNG before sending.','ಬರಹ '+app+' ನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ. ಕಳುಹಿಸುವ ಮೊದಲು ಚಿತ್ರವನ್ನು ಅಂಟಿಸಿ ಅಥವಾ PNG ಸೇರಿಸಿ.')
el('Help').textContent=mode===2?'':hint
el('Open').hidden=mode===2
el('Open').textContent=t('Copy image & open ','ಚಿತ್ರ ನಕಲಿಸಿ ಮತ್ತು ')+app+t(' ↗',' ತೆರೆಯಿರಿ ↗')
el('Close').onclick=()=>box.close()
box.onclose=()=>box.remove()
box.showModal()
el('Caption').onclick=async()=>{try{await navigator.clipboard.writeText(full());status(t('Caption copied.','ಬರಹ ನಕಲಾಗಿದೆ.'))}catch{el('Text').select();status(t('Use your device’s Copy command.','ನಕಲಿಸಲು Copy ಬಳಸಿ.'))}}
const blob=fetch(img).then(r=>{if(!r.ok)throw Error();return r.blob()}).catch(()=>null)
let file
blob.then(x=>{if(x){file=new File([x],name+'.png',{type:'image/png'});if(navigator.canShare?.({files:[file]}))el('Native').hidden=false}})
el('Native').onclick=async()=>{try{await navigator.share({files:[file],text:full()})}catch(e){if(e.name!=='AbortError')status(hint)}}
async function copyImage(){
try{await navigator.clipboard.write([new ClipboardItem({'image/png':blob})]);status(t('Image copied. Paste it into your post.','ಚಿತ್ರ ನಕಲಾಗಿದೆ. ಪೋಸ್ಟ್‌ನಲ್ಲಿ ಅಂಟಿಸಿ.'));return true}
catch{status(t('Image copy unavailable. Download the PNG and attach it manually.','ಚಿತ್ರ ನಕಲಾಗಲಿಲ್ಲ. PNG ಉಳಿಸಿ, ನಂತರ ಸೇರಿಸಿ.'));return false}
}
el('Image').onclick=copyImage
el('Open').onclick=async()=>{
const link=(mode===1?'https://wa.me/?text=':'https://twitter.com/intent/tweet?text=')+encodeURIComponent(full())
if(el('Open').dataset.ready){window.open(link,'_blank','noopener,noreferrer');return}
const ok=await copyImage()
el('Open').dataset.ready='1';el('Open').textContent=t('Open ','ತೆರೆಯಿರಿ · ')+app+' ↗'
if(!ok){el('File').click();return}
const win=window.open('about:blank','_blank')
if(win){win.opener=null;win.location.replace(link)}else status(t('Image copied. Select Open to continue.','ಚಿತ್ರ ನಕಲಾಗಿದೆ. ಮುಂದುವರಿಯಲು ತೆರೆಯಿರಿ.'))
}
}
function enhance(page){
if(page==='story'){
let h=document.querySelector('.report h1')
if(h){document.querySelector('.report .tools').outerHTML=tools('story-'+location.hash.split('/')[1],h.textContent);document.title=h.textContent+' | ರಾಜಕೀಯ'}
}
if(page==='stories'||page==='story'){
document.querySelectorAll('.issues a.issue').forEach(a=>{
let card=document.createElement('div');card.className='socialIssue'
a.replaceWith(card);card.append(a)
card.insertAdjacentHTML('beforeend',tools('story-'+a.hash.split('/')[1],a.querySelector('strong').textContent+' '+a.querySelector('h2').textContent))
})
}
if(page==='elections'){
let panel=document.querySelector('.yintro')
panel.insertAdjacentHTML('afterend',tools('comparison',panel.querySelector('strong').textContent+tr(' constituencies changed winning party.',' ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಗೆದ್ದ ಪಕ್ಷ ಬದಲಾಗಿದೆ.')))
}
}
return {tools,prepare,enhance}
})()
