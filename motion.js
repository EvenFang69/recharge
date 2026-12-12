(()=>{
 const canvas=document.getElementById('starfield');
 if(!canvas)return;
 const ctx=canvas.getContext('2d'),glow=document.querySelector('.pointer-glow'),orbit=document.querySelector('.orbit-system');
 if(!ctx)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(pointer: fine)');
 let width=0,height=0,stars=[],frame=0,currentX=0,currentY=0,targetX=0,targetY=0,visible=false;
 function size(){width=innerWidth;height=innerHeight;const scale=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);ctx.setTransform(scale,0,0,scale,0,0);stars=Array.from({length:Math.min(64,Math.floor(width*height/17000))},(_,i)=>({x:((i*0.61803398875)%1)*width,y:((i*0.41421356237+.13)%1)*height,r:i%5===0?1.5:.7,depth:.3+(i%4)*.2}));draw();}
 function draw(){ctx.clearRect(0,0,width,height);for(const star of stars){const x=star.x+currentX*star.depth*20,y=star.y+currentY*star.depth*20;ctx.fillStyle=star.r>1?'rgba(101,226,244,.6)':'rgba(160,184,218,.32)';ctx.beginPath();ctx.arc(x,y,star.r,0,Math.PI*2);ctx.fill();}if(visible){const mx=(targetX+1)*width/2,my=(targetY+1)*height/2;ctx.strokeStyle='rgba(76,215,235,.15)';for(const star of stars){const x=star.x+currentX*star.depth*20,y=star.y+currentY*star.depth*20;if(Math.hypot(x-mx,y-my)<170){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(mx,my);ctx.stroke();}}}}
 function tick(){currentX+=(targetX-currentX)*.09;currentY+=(targetY-currentY)*.09;draw();if(orbit)orbit.style.transform=`translate3d(${currentX*15}px,${currentY*12}px,0) rotateX(${-currentY*5}deg) rotateY(${currentX*7}deg)`;if(glow){glow.style.transform=`translate3d(${(currentX+1)*width/2-260}px,${(currentY+1)*height/2-260}px,0)`;glow.style.opacity=visible?'.7':'0';}if(Math.abs(targetX-currentX)+Math.abs(targetY-currentY)>.001)frame=requestAnimationFrame(tick);else frame=0;}
 function start(){if(!frame&&!document.hidden)frame=requestAnimationFrame(tick);}
 function move(e){if(reduced.matches||!fine.matches||e.pointerType==='touch')return;visible=true;targetX=e.clientX/width*2-1;targetY=e.clientY/height*2-1;start();}
 function reset(){visible=false;targetX=0;targetY=0;if(reduced.matches){cancelAnimationFrame(frame);frame=0;currentX=currentY=0;if(orbit)orbit.style.transform='none';if(glow)glow.style.opacity='0';draw();}else start();}
 addEventListener('pointermove',move,{passive:true});document.documentElement.addEventListener('pointerleave',reset);addEventListener('blur',reset);addEventListener('resize',size,{passive:true});reduced.addEventListener('change',reset);fine.addEventListener('change',reset);document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else reset();});
 document.querySelectorAll('.exchange-links a').forEach(card=>{card.addEventListener('pointermove',e=>{if(reduced.matches||!fine.matches)return;const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(600px) rotateX(${-y*5}deg) rotateY(${x*5}deg) translateY(-2px)`;card.style.setProperty('--card-x',`${(x+.5)*100}%`);card.style.setProperty('--card-y',`${(y+.5)*100}%`);},{passive:true});card.addEventListener('pointerleave',()=>{card.style.transform='';});});
 size();
})();
