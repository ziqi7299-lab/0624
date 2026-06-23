
const show=id=>{document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));document.getElementById(id).classList.add('active')}
document.getElementById('openPortfolio').onclick=()=>show('portfolio')
document.getElementById('dice').onclick=()=>show('capsule')
document.querySelectorAll('.back').forEach(b=>b.onclick=()=>show('desktop'))

const grid=document.querySelector('.grid')
for(let i=1;i<=7;i++){
 const img=document.createElement('img')
 img.src=`assets/portfolio/${i}.png`
 grid.append(img)
}

document.getElementById('draw').onclick=()=>{
 const n=Math.floor(Math.random()*6)+1
 document.getElementById('eggImg').src=`assets/capsule/${n}.png`
 document.getElementById('eggModal').classList.add('show')
}
document.getElementById('close').onclick=()=>eggModal.classList.remove('show')
