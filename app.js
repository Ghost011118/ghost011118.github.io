const ctx=document.querySelector('#art').getContext('2d'),pi=Math.PI;
let phase=0;
function draw(angle){
 const w=1100,h=1000;
 ctx.clearRect(0,0,w,h);
 ctx.lineWidth=1;ctx.strokeStyle='#d8d6cc';
 for(let x=50;x<=1050;x+=50)for(let y=50;y<=950;y+=50){ctx.fillStyle='#c3c2bc';ctx.fillRect(x,y,2,2)}
 ctx.save();ctx.translate(550,500);
 for(let radius of [310,443]){ctx.beginPath();ctx.arc(0,0,radius,0,pi*2);ctx.stroke()}
 ctx.rotate(-.27);
 const circles=[];
 for(let i=0;i<228;i++){
  const t=2*pi*i/228,a=2*t+angle,r=225+113*Math.cos(3*t);
  const x=r*Math.cos(a),y=r*Math.sin(a),z=143*Math.sin(3*t);
  circles.push({x:x*1.055,y:y*.9+z*.38,z:z*.9-y*.38,r:95+12*Math.sin(3*t+.3),i});
 }
 circles.sort((a,b)=>a.z-b.z);
 for(const c of circles){
  ctx.beginPath();ctx.arc(c.x,c.y,c.r,0,2*pi);
  ctx.fillStyle='#f8f7f2';ctx.fill();ctx.lineWidth=2.6;
  ctx.strokeStyle=c.i>83&&c.i<111?'#f14a26':'#181b17';ctx.stroke()
 }
 ctx.restore();
 for(const [x,y] of [[50,50],[1050,50],[50,950],[1050,950]]){
  ctx.strokeStyle='#60615b';ctx.lineWidth=1.7;ctx.beginPath();ctx.moveTo(x-10,y);ctx.lineTo(x+10,y);ctx.moveTo(x,y-10);ctx.lineTo(x,y+10);ctx.stroke()
 }
}
draw(phase);
document.querySelector('#turn').onclick=()=>{phase+=pi/5;draw(phase)};
document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('details').forEach(x=>{if(x!==d)x.open=false})}));

