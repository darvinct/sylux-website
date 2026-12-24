(()=>{
const $ = id => document.getElementById(id);
if(!$('square') || $('square').dataset.ready) return;
$('square').dataset.ready='yes';
function dot(parent,x,y,css=''){
 const i=document.createElement('i');
 i.style.cssText='left:'+x+'%;top:'+y+'%;animation-delay:-'+Math.random()*12+'s;'+css;
 $(parent).append(i);
}
for(let i=0;i<74;i++){
 const w=Math.random()*3+1.5;
 dot('snow',Math.random()*100,-2,'width:'+w+'px;height:'+w+'px;opacity:'+(Math.random()*.6+.26)+';animation-duration:'+(7+Math.random()*13)+'s');
}
// Coordinates in the 1671 × 941 village illustration. Keep the lights on the fir.
const lights=[
 [826,211],[843,223],[835,271],[812,291],[879,299],[851,325],[773,337],
 [842,355],[909,365],[811,375],[756,395],[836,403],[889,417],[729,433],
 [817,432],[763,456],[918,469],[850,482],[787,504],[924,500],[823,517],
 [716,541],[887,555],[758,552],[964,580],[803,592],[865,612],[697,590],
 [749,616],[895,651],[942,640],[717,679],[878,694],[657,710],[980,699]
];
lights.forEach(([x,y])=>dot('lights',100*x/1671,100*y/941));

'use strict';
(()=>{
if(!$('winter'))return;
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

'use strict';
// Feet (not heads) navigate the snow around the spruce and its presents.
// The outline follows the tree's tapered silhouette in scene coordinates.
const VillagePath=(()=>{
 const rim=[
  {x:812,y:135},{x:858,y:135},{x:1090,y:775},
  {x:1090,y:840},{x:580,y:840},{x:580,y:775}
 ];
 const edges=rim.map((p,i)=>[p,rim[(i+1)%rim.length]]);
 const cross=(a,b,p)=>(b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x);
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const inside=p=>edges.every(([a,b])=>cross(a,b,p)>1e-6);
 // Intersect the open interior of the convex outline with a line segment.
 // Travelling along a boundary or touching a corner is allowed.
 function clear(start,end){
  let lo=0,hi=1;
  for(const [a,b] of edges){
   const s=cross(a,b,start)-1e-6,d=cross(a,b,end)-1e-6-s;
   if(Math.abs(d)<1e-9){if(s<=0)return true;continue}
   const t=-s/d;
   if(d>0)lo=Math.max(lo,t);else hi=Math.min(hi,t);
   if(lo>=hi-1e-10)return true;
  }
  return false;
 }
 function safe(p,minY=580){
  if(!inside(p))return {x:p.x,y:p.y};
  let best=null,bestDist=Infinity;
  for(let [a,b] of edges){
   if(a.y<minY&&b.y<minY)continue;
   if(a.y<minY)a={x:a.x+(b.x-a.x)*(minY-a.y)/(b.y-a.y),y:minY};
   if(b.y<minY)b={x:b.x+(a.x-b.x)*(minY-b.y)/(a.y-b.y),y:minY};
   const dx=b.x-a.x,dy=b.y-a.y;
   const t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1)));
   const q={x:a.x+t*dx,y:a.y+t*dy};
   // Move one pixel outward so rounding the rendered feet cannot cross the outline.
   const length=Math.hypot(dx,dy)||1;
   q.x+=dy/length*2;q.y=Math.max(minY,q.y-dx/length*2);
   const d=dist(p,q);
   if(!inside(q)&&d<bestDist){best=q;bestDist=d}
  }
  return best||{x:p.x,y:842};
 }
 function route(start,end,minY=580){
  if(clear(start,end))return [end];
  // Shortest visible chain of corners. Only the side and front corners are
  // accessible: never cut across the tree, or fly over its top.
  const points=[start,end,...rim.filter(p=>p.y>=minY)];
  const costs=points.map(()=>Infinity),parents=points.map(()=>-1),done=new Set();
  costs[0]=0;
  for(let i=0;i<points.length;i++){
   let at=-1;
   for(let j=0;j<points.length;j++)if(!done.has(j)&&(at<0||costs[j]<costs[at]))at=j;
   if(at<0||!Number.isFinite(costs[at]))break;
   if(at===1){
    const path=[];
    while(at!==0){path.unshift(points[at]);at=parents[at]}
    return path;
   }
   done.add(at);
   for(let j=1;j<points.length;j++){
    if(done.has(j)||!clear(points[at],points[j]))continue;
    const cost=costs[at]+dist(points[at],points[j]);
    if(cost<costs[j]){costs[j]=cost;parents[j]=at}
   }
  }
  return []; // Never take an unsafe shortcut if no path is available.
 }
 return {inside,clear,safe,route};
})();

'use strict';
(()=>{
// The scene and hit targets use the same coordinates as the 1671 by 941 background.
const cast=[
 // Name, activity, coat, shaded coat, trim, hat, shaded hat, hair, skin, hair style
 ['Pip','jalan-jalan','#367be6','#344999','#ffcb45','#f44356','#a51746','#592d44','#ffcc92',0],
 ['Noel','mengantar kado','#21ab85','#17516a','#fff2cd','#db2b42','#9e1540','#422442','#bb754d',1],
 ['Mimi','menghias manusia salju','#ffb530','#cb522a','#fe5470','#ffde79','#f8993d','#713041','#ffcc99',2],
 ['Lumi','melempar bola salju','#18c5bb','#235675','#ff7960','#58e7c0','#1c8c99','#463151','#ef9e68',0],
 ['Mochi','menangkap bola salju','#dd6bbe','#863682','#fff184','#b889ff','#7141bf','#483365','#ffccaa',3],
 ['Nori','meluncur dengan sepatu es','#ed5460','#a42a65','#ffe8a0','#f88eb5','#c33878','#96402b','#ffce95',4],
 ['Kiko','terbang membawa bintang','#a688f0','#633ea2','#ffedac','#4ec695','#257067','#66407a','#ffd0ae',5],
 ['Oyen','mengejar salju']
];
const ink='#291b49', ivory='#fff8dc',shade='#b9c6fa';
const square=document.getElementById('square'),ctx=square.getContext('2d');
const region=document.getElementById('villagers');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const clock=()=>performance.now()/1000;
const round=Math.round;
function rect(x,y,w,h,color){
 ctx.fillStyle=color;
 ctx.fillRect(round(x),round(y),w,h);
}
// Pixel-stepped silhouettes, drawn at the native sprite scale.
function box(x,y,w,h,color,r=1){
 rect(x+r,y,w-2*r,h,color);
 rect(x,y+r,w,h-2*r,color);
 if(r>1)rect(x+1,y+1,w-2,h-2,color);
}
function puff(x,y,size,color){
 for(let i=-size;i<=size;i++){
  const half=round(Math.sqrt(size*size-i*i));
  rect(x-half,y+i,half*2+1,1,color);
 }
}
function shadeFoot(x,y,w){
 box(x-w,y-4,w*2,9,'#42388755',3);
 box(x-w*.63,y-3,round(w*1.26),6,'#39297970',2);
}
function mitten(x,y,color){
 box(x-3,y-3,7,7,ink,2);
 box(x-2,y-2,5,5,color);
 rect(x-1,y-2,2,1,ivory);
}
function hat(id,c,d,trim){
 if(id===4){
  for(const x of [-8,3]){
   box(x,-46,6,13,ink,2);box(x+1,-45,4,12,ivory);rect(x+2,-43,2,7,c);
  }
 }else if(id===5){
  for(let i=0;i<6;i++){
   rect(-8+i,-37-i*2,16-2*i,3,ink);rect(-7+i,-37-i*2,14-2*i,2,c);
  }
  star(0,-48,1);
 }else if(id===3){ // pointed knit ears
  for(const x of [-10,4]){
   rect(x,-42,6,7,ink);rect(x+1,-41,4,6,c);rect(x+2,-39,2,4,'#ff98bd');
  }
 } else {
  const x=id===1?-9:-2;
  if(id===1){box(-10,-39,11,8,ink);box(-9,-38,10,8,c)}
  puff(x,-40,4,ink);puff(x,-40,3,ivory);
  rect(x-2,-39,5,2,shade);
 }
 box(-10,-37,20,9,ink,3);box(-9,-36,18,9,d,3);
 box(-8,-36,15,8,c,3);rect(-6,-36,8,1,ivory);
 for(let i=-6;i<8;i+=4)rect(i,-34,2,3,d);
 box(-12,-32,24,6,ink,2);box(-11,-31,22,4,id===1?ivory:c);
 rect(-9,-31,17,1,ivory);rect(-10,-28,20,1,id===1?shade:d);
 if(id===0)for(let i=-8;i<10;i+=4)rect(i,-30,2,2,trim);
 if(id===2){box(-2,-32,5,5,trim);rect(0,-31,2,2,ivory)}
}
function head(person,t,mood){
 const [,,coat,dark,trim,cap,band,hair,skin,style]=person;
 if(style===2||style===3){
  box(-11,-26,22,17,ink,3);box(-10,-24,20,14,hair,2);
  for(let i=0;i<3;i++){box(-13+i,-22+i*3,5,6,ink);rect(-12+i,-21+i*3,3,4,hair)}
  rect(-10,-13,4,2,trim);
 }
 box(-10,-29,21,14,ink,3);box(-9,-28,19,12,hair,2);
 box(-8,-24,19,10,ink,2);box(-7,-25,17,10,skin,2);
 rect(-6,-16,14,2,skin);rect(-6,-15,14,1,'#d97e60');
 rect(-8,-22,2,4,skin);
 box(-9,-28,18,5,hair);
 rect(-8,-25,3,5,hair);rect(-5,-24,3,2,hair);rect(-2,-25,3,2,hair);rect(5,-25,3,2,hair);
 rect(-5,-25,4,1,'#aa5b56');
 const offset=mood==='laugh'||mood==='angry'?0:2;
 for(const x of [-4+offset,3+offset]){
  if(mood==='laugh'){
   rect(x-1,-20,1,2,ink);rect(x,-21,2,1,ink);rect(x+2,-20,1,2,ink);
  } else if(mood==='angry'){
   rect(x,-20,2,3,ink);rect(x-1,-22,3,1,'#7d354a');rect(x+(x<0?1:-1),-21,2,1,ink);
  } else if(mood==='hit'||t%3.7<.13)rect(x,-19,3,1,ink);
  else{rect(x,-21,2,4,ink);rect(x,-21,1,1,'#fff')}
  rect(x+(x<0?-2:1),-17,3,1,'#ff6a75');
 }
 if(mood==='laugh'){box(-2,-18,5,4,ink);rect(-1,-16,3,2,'#ff5c6c')}
 else if(mood==='angry'){rect(-1,-17,4,1,ink);rect(-2,-16,1,1,ink);rect(3,-16,1,1,ink)}
 else if(mood==='hit')rect(1,-17,2,2,ink);
 else rect(1,-17,2,1,ink);
 if(style===2||style===3){box(-12,-25,6,7,ink,2);box(-11,-24,4,5,trim)}
 hat(style,cap,band,trim);
}
function star(x,y,r){
 for(const [dx,dy,w,h] of [[-1,-5,2,10],[-5,-1,10,2],[-3,-2,6,4],[-2,-3,4,6]]){
  rect(x+dx*r,y+dy*r,w*r,h*r,'#ffbc28');
 }
 rect(x-1*r,y-2*r,2*r,4*r,'#fff7ac');rect(x-2*r,y-r,4*r,2*r,'#fff');
}
function actor(person,a,t){
 const [,,coat,dark,trim,cap,band]=person;
 const {x,y,scale,dir,walk,phase,job,hit,age}=a;
 const angry=a.angry||false;
 const laugh=age<1.38&&!angry;
 const spring=laugh&&!reduced.matches?Math.abs(Math.sin(age*8.8))*(1-age/1.38):0;
 const step=walk?Math.sin(phase):0;
 const moving=round(Math.abs(step)*1.35);
 const squat=hit?2:job==='bend'?3:0;
 const tilt=job==="skate"&&!laugh?.095*Math.sin(phase):hit?-0.14:laugh&&!reduced.matches?.09*Math.sin(age*37):0;
 if(job!=='fly')shadeFoot(x,y,round(14*scale));
 ctx.save();ctx.translate(round(x),round(y));ctx.scale(dir*scale,scale*scaleY);
 ctx.translate(0,-round(spring*8));ctx.rotate(angry&&!reduced.matches?.065*Math.sin(t*24):tilt);
 if(job==='fly'){
  const flap=round(4*Math.sin(t*14));
  for(const side of [-1,1]){
   for(let j=0;j<3;j++){
    const sx=side*(9+j*3),sy=-14-j*3-flap;
    box(sx-4,sy,9,8,'#7c85e4',2);box(sx-3,sy,7,6,'#edffff',2);
   }
  }
 }
 for(const leg of [-1,1]){
  const skating=job==='skate';
  const bx=round(leg*(skating?5:4)+leg*step*1.4),by=round(walk?Math.min(0,leg*Math.cos(phase)*2):0);
  if(skating){rect(bx-3,by,9,2,'#424475');rect(bx-4,by,10,1,'#effcff')}
  box(bx-3,by-10,6,9,ink);rect(bx-2,by-9,4,6,'#4c4274');
  box(bx-3,by-5,8,5,ink);rect(bx-2,by-4,5,2,'#96454c');rect(bx-2,by-2,6,1,'#ed9760');
 }
 ctx.translate(0,squat-moving);
 // Coat, scarf and mittens
 box(-8,-17,16,12,ink,2);box(-7,-16,14,10,dark);
 box(-6,-16,11,8,coat);rect(-5,-7,11,1,band);
 rect(1,-13,1,6,dark);rect(2,-11,1,1,ivory);rect(2,-8,1,1,ivory);
 const wave=round(Math.sin(t*5));
 rect(-14,-15+wave,9,4,ink);rect(-14,-14+wave,9,2,trim);rect(-15,-15+wave,2,3,trim);
 box(-9,-17,18,5,ink);box(-8,-16,16,3,trim);rect(-6,-16,11,1,ivory);
 rect(-5,-14,3,5,trim);rect(-5,-10,3,1,ivory);
 for(const side of [-1,1]){
  let mx=round(side*9-step*side*2),my=-9-moving;
  if(job==='gift'){mx=side===1?13:4;my=-8}
  else if(angry){mx=side*12;my=-12+side*round(2*Math.sin(t*13))}
  else if(laugh){mx=side*11;my=-18-round(spring*3)}
  else if(job==='wind'&&side===1){mx=-14;my=-23}
  else if((job==='toss'||job==='pat')&&side===1){mx=13;my=-19+wave*2}
  else if(job==='bend'&&side===1){mx=10;my=-5}
  else if(job==='skate'){mx=13*side;my=-12+side*wave*2}
  else if(job==='fly'&&side===1){mx=13;my=-16}
  else if(hit){mx=side*10;my=-16}
  for(let j=1;j<=4;j++){
   const sx=round(side*6+(mx-side*6)*j/4),sy=round(-12+(my+12)*j/4);
   box(sx-2,sy-2,5,5,dark);rect(sx-1,sy-1,3,2,coat);
  }
  if(side===1&&job==='wind'&&!laugh){puff(mx,my-4,4,'#736ec1');puff(mx,my-4,3,'#fff')}
  mitten(mx,my,trim);
 }
 ctx.save();ctx.translate(0,round(Math.sin(t*3)*.6));
 head(person,t,angry?'angry':laugh?'laugh':hit?'hit':'rest');
 ctx.restore();
 if(job==='gift'){
  // Keep the box and both mittens together, even during the greeting.
  ctx.translate(0,round(Math.sin(phase)*.55));
  box(2,-15,13,11,ink);rect(3,-14,11,9,'#df213f');rect(3,-14,11,3,'#ff6c67');
  rect(7,-15,3,10,'#ffd451');rect(4,-17,3,2,'#ffda54');rect(10,-17,3,2,'#ffda54');
  box(1,-10,5,5,ink);box(2,-9,3,3,ivory);
  box(12,-10,5,5,ink);box(13,-9,3,3,ivory);
 }
 if(job==='fly')star(15,-20,1);
 ctx.restore();
}
function smallSnowman(x,y,cheer){
 shadeFoot(x,y,37);
 ctx.save();ctx.translate(x,y);ctx.scale(2,2);
 for(const [cy,r] of [[-11,12],[-27,10]]){
  puff(0,cy,r,ink);puff(0,cy,r-1,shade);puff(-1,cy-1,r-2,'#fffaff');
 }
 rect(-10,-21,19,4,'#cd2046');rect(-6,-19,4,8,'#ed3544');
 box(-10,-40,20,7,ink);rect(-9,-39,18,5,'#f03b49');
 box(-12,-36,24,5,ink);rect(-11,-35,22,3,'#fff3da');puff(0,-41,3,'white');
 for(const i of [-1,1]){
  rect(i*5,-29,2,cheer?1:3,ink);rect(i*5,-25,3,1,'#ff9d97');
  for(let j=0;j<8;j++)rect(i*(10+j),-14-round(j*(cheer?1.4:.7)),2,2,'#5b3249');
 }
 rect(1,-27,7,2,'#f5892c');rect(1,-25,3,1,'#e23b29');
 rect(0,-14,2,2,ink);rect(0,-9,2,2,ink);
 ctx.restore();
}
function heart(x,y,s){
 ctx.save();ctx.translate(round(x),round(y));ctx.scale(s,s);
 box(-5,-4,5,5,ink);box(0,-4,5,5,ink);
 for(let i=0;i<5;i++)rect(-5+i,i,10-i*2,1,ink);
 rect(-4,-3,3,4,'#ff4965');rect(1,-3,3,4,'#ff4965');
 for(let i=0;i<4;i++)rect(-4+i,i-1,8-i*2,1,'#ff4965');
 rect(-3,-2,2,1,'white');ctx.restore();
}
function flurry(x,y,p,count=10){
 if(p<0||p>1)return;
 for(let j=0;j<count;j++){
  const side=j%2?1:-1,dx=side*(15+(j*23)%39)*p;
  const dy=-p*(42+(j*11)%43)+p*p*101;
  puff(round(x+dx),round(y+dy),round(3*(1-p)),j%3?'#fffbee':'#bdeafa');
 }
}
function snowball(from,to,t){
 const u=(t-.6)/.83;
 const endX=to.x-to.dir*3,endY=to.y-23*to.scale*scaleY;
 if(u>=0&&u<=1){
  const dx=from.x+from.dir*12*from.scale,dy=from.y-23*from.scale*scaleY;
  for(let i=4;i>=0;i--){
   const p=Math.max(0,u-i*.043);
   const x=round(dx+(endX-dx)*p),y=round(dy+(endY-dy)*p-4*(edge>352?33:47)*p*(1-p));
   if(!i){puff(x,y,9,'#746cb9');puff(x,y,7,'#b7dcff');puff(x-1,y-2,6,'white')}
   else puff(x,y,5-i,'#fffcebca');
  }
 }
 flurry(endX,endY,(t-1.43)/.46,15);
}
const reactions=['Hihihi!','Ho ho!','Hehe!','Wihii!','Hahaha!','Wusss!','Ting!','Miaw!'];
const chatter=[
 ['Dingin banget!','Merry Christmas!','Eh, ada surat baru?'],
 ['Kadonya buat siapa, ya?','Permisi, paket Natal!','Awas, kadonya jatuh!'],
 ['Hidungnya miring!','Snowman-ku lucu, kan?','Mana wortelnya?'],
 ['Mochi, siap?','Awas bola salju!','Kena deh!'],
 ['Eh, curang!','Sekarang giliranku!','Dingin, woi!'],
 ['Wusss!','Jangan sampai jatuh!','Aku bisa muter!'],
 ['Bintang jatuh!','Make a wish!','Hihi, aku bisa terbang!'],
 ['Miaw~','Purrr…','Mrrp?']
];
const protests=['Eh, woi!','Kadonya nanti jatuh!','Snowman-ku!','Eh, jangan angkut!','Loh, kok di sini?','Sepatuku licin!','Aku bisa terbang sendiri!','MREOW!!'];
const returnLines=['Balik dulu…','Lanjut antar kado.','Snowman, tunggu aku!','Lanjut main salju!','Lumi, aku balik!','Lanjut skating!','Aku balik ya!','Miaw.'];
let nextTalk=3,talkIndex=0;
function speak(a,message,seconds=2.7,announce=false){
 a.b.dataset.giggle=message;
 a.speakUntil=clock()+seconds;
 a.b.classList.add('speaking');
 if(announce)document.getElementById('giggled').textContent=a.b.dataset.name+' '+message;
}
function showName(a,until){
 a.nameUntil=until;
 a.b.classList.add('named');
}
function feedback(id,pattern,angry=false){
 if(!reduced.matches&&navigator.vibrate)try{navigator.vibrate(pattern)}catch{}
 
}
const bound=(n,lo,hi)=>Math.max(lo,Math.min(Math.max(lo,hi),n));
function dragPosition(a,e){
 const r=region.getBoundingClientRect(),v=region.parentElement.parentElement.getBoundingClientRect();
 const x=(e.clientX-r.left)*1671/r.width+a.hold.ox;
 const y=(e.clientY-r.top)*941/r.height+a.hold.oy;
 const margin=Math.max(36,22*1671/r.width);
 const top=a.id===6?300:580;
 return {
  x:round(bound(x,Math.max(margin,(v.left-r.left)*1671/r.width+margin),Math.min(1671-margin,(v.right-r.left)*1671/r.width-margin))),
  y:round(bound(y,Math.max(top,(v.top-r.top)*941/r.height+100),Math.min(918,(v.bottom-r.top)*941/r.height-18)))
 };
}
const people=cast.map((person,i)=>{
 const b=document.createElement('button');
 b.type='button';b.className='villager';
 b.dataset.name=person[0];
 b.setAttribute('aria-label','Sapa '+person[0]+', sedang '+person[1]+'. Tahan untuk nama, geser untuk memindahkan.');
 const name=document.createElement('span');name.className='villagerName';name.textContent=person[0];
 name.setAttribute('aria-hidden','true');b.append(name);
 const a={b,id:i,age:5,elapsed:0,hover:false,hoverUntil:0,nameUntil:0,speakUntil:0,angryUntil:0,line:0};
 b.onpointerenter=e=>{if(e.pointerType==='mouse'){a.hover=true;a.hoverUntil=clock()+.7}};
 b.onpointerleave=()=>a.hover=false;
 b.onpointerdown=e=>{
  if(e.button!==0||a.hold||people.some(p=>p!==a&&p.hold))return;
  e.stopPropagation();
  const r=region.getBoundingClientRect();
  a.hold={id:e.pointerId,sx:e.clientX,sy:e.clientY,at:clock(),ox:a.x-(e.clientX-r.left)*1671/r.width,oy:a.y-(e.clientY-r.top)*941/r.height,drag:false,long:false};
  a.suppressClick=false;
  b.setPointerCapture(e.pointerId);
 };
 b.onpointermove=e=>{
  const h=a.hold;if(!h||h.id!==e.pointerId)return;
  e.stopPropagation();
  if(!h.drag&&Math.hypot(e.clientX-h.sx,e.clientY-h.sy)<7)return;
  if(!h.drag){
   h.drag=true;a.age=5;a.returning=false;a.b.classList.remove('laugh');
   a.displaced={x:a.x,y:a.y,until:Infinity};
   a.angryUntil=Infinity;
   b.classList.add('dragging','angry');
   speak(a,protests[i],3,true);feedback(i,[28,35,32],true);
  }
  Object.assign(a.displaced,dragPosition(a,e));
  showName(a,Infinity);
 };
 function release(e){
  const h=a.hold;if(!h||h.id!==e.pointerId)return;
  e.stopPropagation();a.hold=null;
  if(h.drag){
   Object.assign(a.displaced,VillagePath.safe(a.displaced,a.id===6?300:580));
   a.displaced.until=clock()+10;a.angryUntil=clock()+3;
   b.classList.remove('dragging');
   speak(a,protests[i],2.8,true);
  }
  if(h.drag||h.long||clock()-h.at>=.45){
   showName(a,clock()+2);a.suppressClick=clock()+.65;
  }
 }
 b.onpointerup=b.onpointercancel=b.onlostpointercapture=release;
 b.oncontextmenu=e=>{e.preventDefault();e.stopPropagation()};
 b.onclick=e=>{
  if(a.suppressClick>clock()){a.suppressClick=false;return}
  a.suppressClick=false;
  a.age=0;a.angryUntil=0;
  b.classList.add('laugh');
  speak(a,reactions[i],1.4,true);
  feedback(i,[35,38,26]);
 };
 region.append(b);
 return a;
});
function updateTalk(a,now){
 if(a.hold&&!a.hold.long&&now-a.hold.at>=.45){
  a.hold.long=true;showName(a,Infinity);
 }
 if(now>=a.nameUntil)a.b.classList.remove('named');
 if(now>=a.speakUntil)a.b.classList.remove('speaking');
 a.angry=now<a.angryUntil;
 if(a.angry)a.b.classList.add('angry');else a.b.classList.remove('angry');
}
function displacedPose(a,now,dt,still){
 const p=a.displaced;if(!p)return;
 const homeX=a.x,homeY=a.y;
 if(now>=p.until&&!a.hold){
  if(!a.returning){a.returning=true;a.angryUntil=0;speak(a,returnLines[a.id],2.6)}
  if(still){a.displaced=null;a.returning=false;a.b.classList.remove('away');return}
  if(!p.route||p.homeX!==homeX||p.homeY!==homeY){
   const minY=a.id===6?300:580;
   Object.assign(p,VillagePath.safe(p,minY));
   p.homeX=homeX;p.homeY=homeY;
   p.route=VillagePath.route(p,{x:homeX,y:homeY},minY);
  }
  let budget=170*dt;
  while(p.route.length&&budget>0){
   const goal=p.route[0],dx=goal.x-p.x,dy=goal.y-p.y,d=Math.hypot(dx,dy);
   if(Math.abs(dx)>.01)p.dir=dx>0?1:-1;
   if(d<=budget){p.x=goal.x;p.y=goal.y;p.route.shift();budget-=d}
   else{p.x+=dx/d*budget;p.y+=dy/d*budget;budget=0}
  }
  if(p.dir)a.dir=p.dir;
  if(!p.route.length&&Math.hypot(homeX-p.x,homeY-p.y)<1){
   a.displaced=null;a.returning=false;a.b.classList.remove('away');return;
  }
 }
 a.b.classList.add('away');
 a.x=round(p.x);a.y=round(p.y);a.hit=false;
 a.walk=Boolean(a.returning&&!still);
 a.phase=now*13;
 if(a.id!==1&&a.id!==6&&a.id!==7)a.job=a.walk?'walk':'stand';
}
function spontaneous(t,now){
 if(t<nextTalk)return;
 nextTalk=t+5.3;
 for(let j=0;j<people.length;j++){
  const a=people[talkIndex++%people.length];
  if(a.hold||a.displaced||a.speakUntil>now)continue;
  if(people.some(p=>p.speakUntil>now))return;
  const lines=chatter[a.id];speak(a,lines[a.line++%lines.length],2.8);
  return;
 }
}
let edge=0,scaleY=1;
function resize(){
 edge=Math.max(0,(1-region.parentElement.parentElement.clientWidth/region.clientWidth)*835.5);
 scaleY=Math.min(1,Math.max(.83,(region.clientWidth/1671)/(region.clientHeight/941)));
}
resize();
if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>{resize();needsFrame=true}).observe(region);

function place(a,x,y,dir,scale,job){
 a.x=round(x);a.y=round(y);a.scale=scale;a.dir=dir;
 a.walk=job==='walk'||job==='gift';a.phase=a.elapsed*10;
 a.job=job;a.hit=false;
}
function stroll(a,lo,hi,y,speed,offset,gift){
 const span=Math.max(1,hi-lo);
 const u=(a.elapsed*speed+offset*span)%(span*2);
 const x=lo+Math.min(u,span*2-u);
 place(a,x,y+3*Math.sin(x/28),u<span?1:-1,gift?1.7:1.85,gift?'gift':'walk');
 if(a.age<1.4||a.paused||reduced.matches)a.walk=false;
 if(a.walk)for(let k=1;k<=3;k++){
  const pos=x-k*14*a.dir;
  if(pos>lo&&pos<hi)box(pos,y-1+(k%2)*4,7,3,'#7770c055');
 }
}
// Use a clean tile of the snowy path as the floor beneath the moving cat.
let snowTile;
function snowBank(){
 const village=document.getElementById('scene');
 // Wait until the image can be drawn before caching the snow patch.
 if(!village?.complete || !village.naturalWidth)return;
 if(!snowTile){
  snowTile=document.createElement('canvas');
  snowTile.width=139;snowTile.height=163;
  const tile=snowTile.getContext('2d');
  tile.drawImage(village,1063,705,139,163,0,0,139,163);
  tile.globalCompositeOperation='destination-in';
  for(const [w,h] of [[139,0],[0,163]]){
   const mask=tile.createLinearGradient(0,0,w,h);
   mask.addColorStop(0,'transparent');mask.addColorStop(.09,'black');
   mask.addColorStop(.91,'black');mask.addColorStop(1,'transparent');
   tile.fillStyle=mask;tile.fillRect(0,0,139,163);
  }
  // Leave the red mailbox above the cat untouched.
  tile.clearRect(104,0,35,57);
 }
 ctx.drawImage(snowTile,1272,705);
}
function calico(a,t){
 if(!snowTile)return;
 const excited=a.age<1.38&&!a.angry,still=reduced.matches;
 const hop=excited&&!still?Math.abs(Math.sin(a.age*7.3))*12*(1-a.age/1.38):0;
 const walking=!still&&!excited&&(a.returning||(!a.displaced&&!a.paused&&Math.abs(Math.sin(a.elapsed*.93))>.46));
 const pace=walking?Math.sin(a.returning?t*13:a.elapsed*13):0;
 const fur='#fff4df',orange='#f8892f',patch='#483253',red='#e52543';
 shadeFoot(a.x,a.y,round(a.scale*16));
 ctx.save();ctx.translate(a.x,a.y);ctx.scale(a.dir*a.scale,a.scale*scaleY);
 ctx.translate(0,-round(hop));
 // A jointed tail curves up, sweeps sideways and curls at the tip.
 const tail=[];
 let tx=-9,ty=-9;
 for(let j=0;j<12;j++){
  const theta=-1.33+j*.18+.49*Math.sin(t*3.5-j*.23);
  tx+=Math.sin(theta)*1.78;ty-=Math.cos(theta)*1.78;
  tail.push([round(tx),round(ty)]);
 }
 tail.forEach(([x,y])=>puff(x,y,3,ink));
 tail.forEach(([x,y],j)=>puff(x,y,2,j>9?fur:j>6?orange:patch));
 // Diagonally opposite paws move together.
 for(let j=0;j<4;j++){
  const near=j%2===0;
  const x=round((j<2?-8:6)+(near?2:-2)+pace*(j===0||j===3?2:-2));
  const foot=round(Math.min(0,(j===0||j===3?1:-1)*pace*2));
  box(x-2,foot-9,6,9,ink);box(x-1,foot-8,4,7,near?fur:'#ccbbda');
 }
 ctx.translate(0,round(Math.abs(pace)*-1.5));
 box(-13,-17,25,14,ink,3);box(-12,-16,23,12,fur,3);
 box(-12,-16,10,9,orange,2);box(-7,-16,10,6,patch,2);
 rect(-10,-6,13,2,'#e8cccf');
 rect(-6,-14,12,3,red);rect(-9,-15+round(Math.sin(t*5)),6,3,'#be163b');
 // Turn the face towards a visitor and lift the ears on a tap.
 ctx.translate(excited?4:8,round(Math.sin(t*2)*.65));
 const twitch=(t%3.8>.0&&t%3.8<.17)||excited;
 for(const side of [-1,1]){
  const x=side*8;
  for(let k=0;k<7;k++){
   const y=-34+k+(twitch&&side===1?2:0);
   rect(x-(side===1?k:0),y,k+2,2,ink);
   if(k>1)rect(x-(side===1?k:0)+1,y+1,k,1,'#ff928c');
  }
 }
 box(-11,-29,23,16,ink,3);box(-10,-28,21,14,fur,3);
 box(-9,-28,10,6,patch,2);box(-3,-28,12,6,orange,2);
 rect(1,-28,2,4,'#c34d2a');rect(5,-28,2,3,'#c34d2a');
 for(const side of [-1,1]){
  const x=side*5+(excited?0:1);
  if(a.angry){rect(x-1,-22,4,1,ink);rect(x,-21,3,2,ink)}
  else if(excited){rect(x-1,-21,4,1,ink);rect(x,-22,2,1,ink)}
  else if(t%4.7>4.53)rect(x,-20,3,1,ink);
  else{box(x,-22,3,4,ink);rect(x+1,-22,1,1,'#fff')}
  rect(x,-18,3,1,'#ff9d9f');rect(side<0?-14:10,-18,5,1,patch);
 }
 rect(1,-19,2,1,'#bc425b');
 if(excited){box(0,-18,4,3,ink);rect(1,-16,2,1,'#ff7c86')}
 else if(a.angry){rect(0,-16,5,1,ink);rect(-1,-15,1,1,ink);rect(5,-15,1,1,ink)}
 else{rect(0,-17,2,1,ink);rect(3,-17,2,1,ink)}
 box(-10,-14,19,5,ink);box(-9,-13,17,3,red);rect(1,-11,3,3,'#ffca33');
 ctx.restore();
}

function frame(t,dt){
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,1671,751);ctx.translate(0,-190);
 const still=reduced.matches;
 const now=clock();
 const [pip,noel,mimi,lumi,mochi,nori,kiko,cat]=people;
 const tight=edge>352;
 const useMini=edge>195;
 people.forEach(a=>{
  a.age+=dt;
  a.paused=Boolean(a.hold||a.displaced||(a.hover&&now<a.hoverUntil));
  if(a.age>=1.4&&!a.paused&&!still)a.elapsed+=dt;
  updateTalk(a,now);
  if(a.age>1.4)a.b.classList.remove('laugh');
 });
 const pad=edge+54;
 stroll(pip,Math.max(396,pad),601,tight?661:695,49,.29,false);
 // Noel travels along the clear path between the spruce and the right fence.
 // Slow before a turn and stop briefly to face forward with the present.
 const lo=tight?1038:1052,hi=Math.min(1221,1671-pad);
 const span=hi-lo;
 const trip=Math.max(2.6,span/41),half=trip+.42;
 const progress=(noel.elapsed+trip*.42)%(2*half);
 const u=Math.min(1,(progress%half)/trip);
 const travel=(1-Math.cos(Math.PI*u))*.5;
 const forward=progress<half;
 const pos=lo+span*(forward?travel:1-travel);
 place(noel,pos,tight?620:653,forward?1:-1,tight?1.52:1.76,'gift');
 noel.walk=!still&&!noel.paused&&noel.age>=1.4&&u<1;
 noel.phase=pos*.19;
 // Keep the calico in view even when the edges of the village are cropped.
 const catHome=Math.min(1330,1671-pad-10);
 const catStep=(1-Math.cos(cat.elapsed*.93))*.5;
 const catX=catHome-(tight?29:46)*catStep;
 place(cat,catX,tight?893:853,Math.sin(cat.elapsed*.93)<0?1:-1,tight?1.48:2.16,'cat');
 const skateT=nori.elapsed*.96;
 const left=Math.max(useMini?477:439,pad),rightStop=tight?577:588;
 place(nori,left+(rightStop-left)*(.5+.5*Math.sin(skateT)),(tight?894:useMini?901:822)+Math.sin(skateT*2)*9,
  Math.cos(skateT)>0?1:-1,tight?1.52:1.84,'skate');
 nori.phase=skateT*2;
 const flyT=kiko.elapsed*.73;
 const startX=Math.max(345,pad);
 place(kiko,startX+(666-startX)*(.5+.5*Math.sin(flyT)),353+38*Math.sin(flyT*2)+5*Math.sin(5*flyT),
  Math.cos(flyT)>0?1:-1,1.63,'fly');
 if(!still){
  if(!kiko.displaced)for(let j=1;j<6;j++){
   const p=flyT-j*.072;
   const fx=startX+(666-startX)*(.5+.5*Math.sin(p));
   if(Math.abs(fx-kiko.x)>15)puff(round(fx),round(342+38*Math.sin(p*2)+j*2),j%2+1,j%2?'#ffd45d':'#ffeccc');
  }
  if(!nori.displaced)for(let k=1;k<5;k++)puff(nori.x-k*9*nori.dir,nori.y-(k%2)*3,5-k,'#fcfcff');
 }
 const snowX=useMini?Math.max(365,edge+43):268;
 const handT=mimi.elapsed%4.4;
 const tending=handT>1.36&&handT<2.7;
 place(mimi,Math.min(tight?575:Infinity,snowX+(useMini?68:95)+(tending?0:12)),tight?791:useMini?819:839,-1,tight?1.83:2.2,tending?'pat':handT<.78?'bend':'stand');
 if(useMini)smallSnowman(snowX,tight?791:819,tending||mimi.age<1.38);
 if(tending)mimi.y-=round(18*Math.abs(Math.sin((handT-1.36)*4.7)));
 if(tending&&!mimi.displaced){
  const p=(handT-1.36)/1.34;
  heart(snowX+28,713-p*52,p>.85?1:2);
  flurry(mimi.x-35,mimi.y-48,p);
 }
 const right=Math.min(1225,1671-pad);
 place(lumi,tight?1074:1096,tight?715:764,1,tight?1.68:1.9,'stand');
 place(mochi,right,tight?803:770,-1,tight?1.74:2,'stand');
 const turn=t%4.6,period=turn%2.3;
 snowBank();
 const [source,target]=turn<2.3?[lumi,mochi]:[mochi,lumi];
 const playingSnow=!still&&!source.displaced&&!target.displaced&&!source.hold&&!target.hold;
 if(playingSnow){
  source.job=period<.29?'bend':period<.6?'wind':period<.94?'toss':'stand';
  target.hit=period>1.43&&period<1.77;
 }
 spontaneous(t,now);
 // Lift the held sprite above the crowd, and keep its hit target aligned.
 people.forEach(a=>{
  const home=VillagePath.safe(a,a.id===6?300:580);
  a.x=home.x;a.y=home.y;
  displacedPose(a,now,dt,still);
 });
 const ordered=[...people].sort((a,b)=>Number(Boolean(a.hold?.drag))-Number(Boolean(b.hold?.drag))||a.y-b.y);
 ordered.forEach(a=>{
  const i=a.id;
  if(a.b.hidden)return;
  const h=(a===cat?35:i===6?54:i===5?48:45)*a.scale*scaleY;
  const key=a.x+','+a.y+','+a.scale+','+scaleY;
  if(a.pos!==key){
   a.pos=key;
   a.b.style.cssText='left:'+a.x/1671*100+'%;top:'+a.y/941*100+'%;width:'+34*a.scale/1671*100+'%;height:'+h/941*100+'%';
  }
  if(a.speakUntil>now){
   const r=region.getBoundingClientRect?.(),v=region.parentElement.parentElement.getBoundingClientRect?.();
   if(r&&v&&r.width){
    const x=r.left+r.width*a.x/1671;
    const scale=r.width/region.clientWidth;
    const padding=Math.min(94*scale,(v.width-16)/2);
    const shift=(bound(x,v.left+padding,v.right-padding)-x)/scale;
    a.b.style.setProperty('--speech-shift',round(shift)+'px');
   }
  }
  if(a===cat)calico(a,still?0:t);
  else actor(cast[i],a,still?1:t+i*.73);
  if(!still&&!a.displaced&&a.age>=1.38){
   const wave=(t+i*4)%20;
   if(wave<1.35)heart(a.x,a.y-h-8-wave*13,wave<.95?2:1);
  }
  if(a.age<1.38&&!a.angry){
   for(let j=0;j<3;j++){
    const p=(a.age-j*.16)/1.03;
    if(p>=0&&p<=1)heart(a.x+(j-1)*(21+16*p),a.y-h-4-(still?10:60*p),p>.8?1:2);
   }
   if(!still)flurry(a.x,a.y-5,a.age*1.8);
  }
  if(a.angry&&!still){
   const x=a.x+14*Math.sin(t*9),y=a.y-h-5-7*Math.sin(t*5);
   ctx.save();ctx.translate(round(x),round(y));ctx.scale(2,2);
   for(const sign of [-1,1]){
    rect(sign*3-1,-5,2,4,'#ff545b');rect(sign*5-1,-3,3,2,'#ff545b');
    rect(sign*3-1,2,2,3,'#ff545b');rect(sign*5-1,1,3,2,'#ff545b');
   }
   ctx.restore();
  }
 });
 if(playingSnow)snowball(source,target,period);
}
let previous=0,time=0,needsFrame=true;
function tick(ms){
 if(!square.isConnected)return;
 requestAnimationFrame(tick);
 if(ms-previous<1000/(reduced.matches?20:28))return;
 const dt=Math.min(.08,(ms-previous)/1000);previous=ms;
 if(document.hidden||document.getElementById('opening')||document.getElementById('modal').open)return;
 needsFrame=false;
 time+=dt;
 frame(time,dt);
}
// Have the first scene ready as the opening fades away.
frame(0,0);
requestAnimationFrame(tick);
})();

})();