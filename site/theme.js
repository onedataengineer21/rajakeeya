const themeRoot=document.documentElement
const themeURL=new URL(location.href)
const paletteChoice=themeURL.searchParams.get('theme')
themeRoot.dataset.palette=(paletteChoice||localStorage.rajakiyaTheme)==='green'?'green':'karnataka'
function mountThemes(){
 const buttons=document.querySelectorAll('#themes button')
 function sync(){
  for(const b of buttons){
   const label=b.dataset.palette==='green'?(kn?'ಹಸಿರು':'Forest green'):(kn?'ಕರ್ನಾಟಕ · ಕೆಂಪು ಮತ್ತು ಹಳದಿ':'Karnataka · Crimson & gold')
   b.title=label
   b.setAttribute('aria-label',label)
   b.setAttribute('aria-pressed',b.dataset.palette===themeRoot.dataset.palette)
  }
 }
 for(const b of buttons)b.onclick=()=>{
  localStorage.rajakiyaTheme=themeRoot.dataset.palette=b.dataset.palette
  let url=new URL(location.href)
  url.searchParams.delete('theme')
  history.replaceState(null,'',url)
  sync()
 }
 sync()
}
