const find=document.querySelector('#find')
if(find){
 const rows=[...document.querySelectorAll('.chapters li')]
 const normal=s=>s.toLowerCase().replace(/['’ʼ]/g,'').trim()
 find.parentElement.hidden=false
 find.addEventListener('input',()=>{
  const text=normal(find.value)
  rows.forEach((row,i)=>row.hidden=text!==''&&(/^\d+$/.test(text)?Number(text)!==i:!normal(row.textContent).includes(text)))
  document.querySelector('#none').hidden=rows.some(row=>!row.hidden)
 })
}
const menu=document.querySelector('.sidebar details')
if(menu){
 const mobile=matchMedia('(max-width:980px)')
 const setup=()=>menu.open=!mobile.matches
 setup();mobile.addEventListener('change',setup)
 const here=menu.querySelector('[aria-current=page]')
 if(here)menu.ontoggle=()=>{
   if(menu.open){const nav=menu.querySelector('nav');nav.scrollTop=here.offsetTop-nav.clientHeight*.42}
 }
 if(here && menu.open)document.fonts.ready.then(()=>menu.ontoggle())
 const anchors=Array.from(document.querySelectorAll('.onpage a[href^="#section-"]'))
 if(anchors.length){
  const sections=anchors.map(a=>document.getElementById(a.hash.slice(1)))
  const check=()=>{
   let current=0
   sections.forEach((section,i)=>{if(section&&section.getBoundingClientRect().top<=146)current=i})
   anchors.forEach((link,i)=>link.classList.toggle('now',current===i))
  }
  addEventListener('scroll',check,{passive:true});check()
 }
}
