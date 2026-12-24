'use strict';
(()=>{
if(!document.getElementById('winter'))return;
const sky=document.getElementById('winter'),g=sky.getContext('2d');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const start=performance.now(),round=Math.round;
const dark='#291448',white='#fff9ed',gold='#ffcb4c',red='#f5384a';
const flakes=Array.from({length:290},()=>[Math.random(),Math.random(),Math.random()]);
let w,h;
function block(x,y,a,b,color){
 g.fillStyle=color;g.fillRect(round(x),round(y),round(a),round(b));
}
function disc(x,y,r,c){
 for(let i=-r;i<=r;i++){
  const half=round(Math.sqrt(r*r-i*i));
  block(x-half,y+i,half*2+1,1,c);
 }
}
function sparkle(x,y,r,c){
 block(x-r,y,2*r+1,1,c);block(x,y-r,1,2*r+1,c);
 block(x,y,1,1,white);
}
function flake(x,y){
 sparkle(x,y,4,white);
 for(let i of [-1,1])for(let j of [-1,1]){
  block(x+i*2,y+j*2,1,1,white);
  block(x+i*3,y+j,1,1,white);block(x+i,y+j*3,1,1,white);
 }
}
function deer(x,y,t){
 g.save();g.translate(x,y);
 const stride=round(3*Math.sin(t));
 for(let j=0;j<4;j++){
  const bx=j<2?-6:3,dx=(j%2?1:-1)*stride;
  block(bx,1,2,4,dark);block(bx+dx/2,4,2,2,'#eb985c');
  block(bx+dx,5,2,2,dark);
 }
 block(-10,-4,4,3,white);
 block(-8,-4,15,7,dark);block(-7,-4,13,6,'#b55c38');
 block(-6,-4,10,2,'#ffb369');block(-5,1,10,1,white);
 block(3,-8,5,9,'#e88343');block(2,-4,6,2,red);block(6,-3,2,2,gold);
 for(let k of [0,5]){
  block(k,-16,2,6,gold);block(k-2,-14,3,2,gold);block(k+1,-12,3,2,gold);
 }
 block(0,-10,5,2,'#ffb369');block(4,-11,8,7,dark);
 block(5,-10,6,6,'#f49350');block(8,-9,2,2,dark);
 block(10,-7,5,3,white);block(13,-8,3,3,red);block(14,-8,1,1,white);
 g.restore();
}
function sleigh(x,y,t){
 g.save();g.translate(round(x),round(y));
 for(let i=0;i<45;i++)block(12+i,1+3*Math.sin(i*.15)-i*.09,1,1,gold);
 for(let k=0;k<2;k++)deer(29+27*k,round(-1-k*3+2*Math.sin(t*10+k)),t*10+k);
 // Bag of toys, pom-pom, rosy nose and white beard.
 disc(-11,-4,9,'#ab2446');disc(-12,-5,7,red);
 block(-15,-15,6,3,gold);block(-16,-17,8,3,red);
 block(-7,-8,15,13,dark);block(-6,-8,13,11,red);
 block(6,-8,5,4,white);block(9,-9,4,4,'#318f71');
 block(-7,-20,14,13,dark);block(-6,-18,12,10,white);
 block(-2,-17,9,6,'#ffba83');block(3,-15,2,2,dark);block(6,-13,3,2,'#ff6352');
 block(-5,-12,5,5,white);block(-1,-10,8,5,white);block(0,-5,4,2,white);
 block(-8,-22,13,6,red);block(-12,-23,11,4,red);block(-14,-22,5,5,red);
 disc(-13,-16,2,white);block(-8,-19,15,3,white);
 // Curled gold runners.
 block(-14,7,3,5,gold);block(7,7,3,5,gold);
 block(-20,12,35,2,gold);block(14,10,4,3,gold);block(17,8,2,3,white);
 block(-22,-3,7,7,dark);block(-19,0,33,8,dark);block(-16,8,27,2,dark);
 block(-21,-3,6,5,red);block(-18,1,31,5,red);block(-15,6,25,2,'#b71d42');
 block(-23,-4,8,2,gold);block(-17,0,31,2,gold);block(12,-3,3,5,gold);
 sparkle(-6,4,2,white);g.restore();
}
function forest(t){
 for(let layer=0;layer<3;layer++){
  const y0=h*(.825+layer*.07),color=['#7462c8','#403b9d','#221e68'][layer];
  const snow=['#dfd9ff','#aba9fa','#797aec'][layer];
  const gap=round(h*(.045+.024*layer));
  const drift=t*(layer+1)*1.2;
  for(let x=-gap;x<w+gap*2;x+=gap){
   const u=x-drift,y=round(y0+Math.sin(x*.026+layer*4)*h*.026);
   block(u-gap/2,y-1,gap+1,h-y+10,color);
   const size=round(gap*(.64+.32*Math.sin(x*7)+Math.abs(u/w-.5)));
   block(u-size*.23,y-size*.32,size*.46,size*.36,color);
   for(let j=0;j<3;j++){
    const r=round(size*(.26+j*.095)),top=y-size+j*size*.25;
    for(let row=0;row<=r;row+=2){
     block(u-row,top+row,row*2+2,3,row<r*.48?snow:color);
    }
   }
  }
 }
}
function draw(now){
 if(!sky.isConnected)return;
 const still=reduced.matches,t=still?2.12:(now-start)/1000;
 h=Math.min(500,Math.max(204,round(400*sky.clientHeight/sky.clientWidth)));
 w=Math.max(1,round(h*sky.clientWidth/sky.clientHeight));
 if(sky.width!==w||sky.height!==h){sky.width=w;sky.height=h}
 g.clearRect(0,0,w,h);
 const mx=w*.76,my=h*.16,r=round(Math.min(w*.089,h*.09));
 for(let i=5;i>=1;i--)disc(mx,my,r+i*4,'#ffd3840a');
 disc(mx,my,r,'#ffda8b');disc(mx-1,my-1,r-1,'#fff3be');
 disc(mx-r*.36,my+r*.3,round(r*.18),'#ffe4a1');disc(mx+r*.36,my-r*.32,round(r*.13),'#ffe4a1');
 flakes.slice(0,68).forEach(([x,y,z],i)=>{
  const n=Math.sin(i+t*3);
  sparkle(x*w,y*h*.78,n>.65?2:0,z>.5?'#fff2ab':'#b8c2ff');
 });
 forest(t);
 const size=Math.max(1,round(Math.min(w/156,h/178)));
 const x=(w+112*size)*t/4.35-75*size,y=h*(.254+.044*Math.sin(t*1.85));
 for(let i=0;i<52;i++){
  const p=(i/52+t*.86)%1;
  sparkle(x-(17+p*76)*size,y+size*(9+Math.sin(i*43+p*3)*p*10),i%6?0:1,i%2?gold:white);
 }
 g.save();g.scale(size,size);sleigh(x/size,y/size,t);g.restore();
 // Three depths of snowfall, swept diagonally as the village appears.
 const gust=Math.max(0,t-3.72)**2;
 flakes.forEach(([a,b,z],i)=>{
  const px=((w+16)*a+Math.sin(t*1.45+i)*7+(12*t+gust*121)*z)%(w+16)-8;
  const py=(b*(h+16)+(t+gust*2)*h*(.06+.28*z*z))%(h+16)-8;
  g.globalAlpha=.22+z*.77;
  if(i%21===0)flake(px,py);
  else if(i%8===0)sparkle(px,py,1,white);
  else block(px,py,z>.7?2:1,z>.7?2:1,white);
 });
 g.globalAlpha=1;
 if(!still)requestAnimationFrame(draw);
}
draw(start);
})();
