/* Labs for deck boolean rules (v2: step panels, live checklists, run-checker flow). Canvas 1000x560. */
const WS=8,WX=20,WY=70;
function btn(kit,x,y,w,label,fill,onclick){const g=kit.h('g');g.style.cursor='pointer';kit.h('rect',{x,y,width:w,height:40,rx:20,fill,stroke:'#0A2A66','stroke-width':2},g);const t=kit.h('text',{x:x+w/2,y:y+26,'text-anchor':'middle','font-size':17,'font-weight':700,fill:'#0A2A66'},g);t.textContent=label;g.addEventListener('click',onclick);return g}
/* header strip: lab goal + step dots. returns {set(n)} marks steps 1..n done */
function header(kit,goal,steps){kit.h('rect',{x:20,y:8,width:960,height:48,rx:14,fill:'#FFF6D6',stroke:'#FFC400','stroke-width':2});
 kit.text(36,28,'GOAL',{size:13,w:700,fill:'#B45309'});kit.text(36,47,goal,{size:17,w:700,fill:'#0A2A66'});
 const dots=steps.map((s,i)=>{kit.text(700+i*0,0,'',{size:1});return null});
 const els=steps.map((s,i)=>{const x=980-14-(steps.length-i)*118;const c=kit.h('circle',{cx:x+10,cy:24,r:9,fill:'#fff',stroke:'#0A2A66','stroke-width':2});const t=kit.text(x+24,29,s,{size:14,w:700,fill:'#0A2A66'});return c});
 return{set(n){els.forEach((c,i)=>c.setAttribute('fill',i<n?'#16A34A':'#fff'))}}}
/* right-hand live checklist panel for world labs */
function panel(kit,title,items){kit.h('rect',{x:818,y:70,width:166,height:448,rx:14,fill:'#fff',stroke:'#CFE0FF','stroke-width':3});
 kit.text(832,96,title,{size:14,w:700,fill:'#5B6F9C'});
 const rows=items.map((s,i)=>kit.text(832,128+i*34,'○ '+s,{size:14,w:700,fill:'#0A2A66'}));
 return{set(i,ok){rows[i].textContent=(ok?'✓ ':'○ ')+items[i];rows[i].setAttribute('fill',ok?'#16A34A':'#0A2A66')},line(i,s){return kit.text(832,300+i*24,s,{size:13,w:700,fill:'#0A2A66'})}}}
function drawWorld(kit,o={}){kit.h('rect',{x:WX,y:WY,width:WORLD[0]*WS,height:WORLD[1]*WS,rx:8,fill:'#F7F5F0',stroke:'#D8D2C4','stroke-width':3});const els={};
 SH.forEach(s=>{const m=s.L==='M1',g=kit.h('g');const r=kit.h('rect',{x:WX+s.r[0]*WS,y:WY+s.r[1]*WS,width:s.r[2]*WS,height:s.r[3]*WS,rx:4,fill:m?'#D6E4FF':'#FFE1EE',stroke:m?'#1F5FE0':'#EC5C9A','stroke-width':3,'fill-opacity':.85},g);
  const t=kit.h('text',{x:WX+s.r[0]*WS+6,y:WY+s.r[1]*WS+20,'font-size':14,'font-weight':700,'font-family':'monospace',fill:'#0A2A66'},g);t.textContent=s.id+'/'+s.L;els[s.id]={g,r};if(o.click)g.style.cursor='pointer'});return els}
const viaRect=(kit,parent)=>kit.h('rect',{x:0,y:0,width:6*WS,height:6*WS,rx:3,fill:'#CDEFD8',stroke:'#5E9A4E','stroke-width':3},parent);

/* ---- Lab 1: pick the boolean rule, then its operator ---- */
const OPDESC={'AND':'overlap only','OR':'merge both','AND-NOT':'A minus B','XOR':'in exactly one'};
const LAB1={at:29.4,title:'Pick the rule',intro:'Step 1: click the boolean rule in the deck (prefix B). Step 2: pick the operator for "VIA in M1 must_not overlap M2".',
 hint:'Boolean rules start with B. The operator removes M2 from the via-over-M1 area: AND-NOT.',
 build(kit){const FAMW={W:'a width rule',S:'a spacing rule',E:'an enclosure rule'};let stage=1;
  const hd=header(kit,'Find the boolean rule, then its operator',['1 rule','2 operator']);
  kit.text(40,100,'Rule families:  W width · S space · E enclosure · B boolean',{size:16,fill:'#5B6F9C',w:700});
  DECK.forEach((d,i)=>{const x=40+230*(i%4),y=120+(i<4?0:90),g=kit.h('g');g.style.cursor='pointer';kit.h('rect',{x,y,width:210,height:64,rx:32,fill:'#EEF3FF',stroke:'#1F5FE0','stroke-width':3},g);
   const t=kit.h('text',{x:x+105,y:y+40,'text-anchor':'middle','font-size':19,'font-weight':700,'font-family':'monospace',fill:'#0A2A66'},g);t.textContent=d[1];
   g.addEventListener('click',()=>{if(d[0]!=='B'){kit.say(d[1]+' is '+FAMW[d[0]]+', not a boolean rule. Look for the B prefix.','bad');return}
    if(stage>1)return;stage=2;hd.set(1);g.firstChild.setAttribute('fill','#FFF6D6');g.firstChild.setAttribute('stroke','#FFC400');kit.say('B.VIA_NOT_M2 is the boolean rule. Now pick its operator.','ok');showOps()})});
  function showOps(){kit.text(40,350,'Which operator gives (VIA over M1) minus M2?',{size:20,w:700});
   [['AND','AND keeps overlap only. It never removes M2.'],['OR','OR merges both layers. It does not subtract.'],['AND-NOT','ok'],['XOR','XOR keeps areas in exactly one layer, not the rule.']].forEach((o,i)=>{
    btn(kit,40+230*i,372,200,o[0],'#DDF8EA',()=>{if(o[1]==='ok'){hd.set(2);kit.say('AND-NOT: keep the via over M1, remove what M2 covers. That is and_not.','ok');kit.done()}else kit.say(o[1],'bad')});
    kit.text(140+230*i,432,OPDESC[o[0]],{size:15,a:'middle',fill:'#5B6F9C',w:700})})}}};

/* ---- Lab 2: select shapes, run the checker, check (same flow as the Challenges lab) ---- */
const LAB2={at:52.4,title:'Find the hit',intro:'Step 1: click the shape(s) you think are the hit. Step 2: press Run checker to see the numbers. Step 3: press Check.',
 hint:'The hit is the via: over M1 and clear of M2. A, B, D are M1 and C is M2.',
 build(kit){const hd=header(kit,'Select the violating shape, run the checker, then Check',['1 select','2 run','3 check']);
  const els=drawWorld(kit,{click:1}),sel=new Set();let ran=0;
  const v=kit.h('g',{transform:`translate(${WX+V0[0]*WS} ${WY+V0[1]*WS})`}),vr=viaRect(kit,v);const vt=kit.h('text',{x:24,y:30,'text-anchor':'middle','font-size':12,'font-weight':700,'font-family':'monospace',fill:'#0A2A66'},v);vt.textContent='V/VIA';v.style.cursor='pointer';els.V={g:v,r:vr};
  const P=panel(kit,'CHECKER',['selected: none','V∩M1 > 0','V∩M2 = 0','count = 1']);
  const L1=P.line(0,''),L2=P.line(1,''),L3=P.line(2,'');
  const refresh=()=>{P.set(0,sel.size>0);hd.set(sel.size?1:0);ran=0;[1,2,3].forEach(i=>P.set(i,false));L1.textContent=L2.textContent=L3.textContent=''};
  Object.keys(els).forEach(id=>els[id].g.addEventListener('click',()=>{if(sel.has(id)){sel.delete(id);els[id].r.setAttribute('stroke-width',3)}else{sel.add(id);els[id].r.setAttribute('stroke-width',7)}
    refresh()}));
  btn(kit,830,360,140,'Run checker','#FFF6D6',()=>{ran=1;hd.set(2);const a=overM1(V0),b=overM2(V0),h=hitA(V0)>0?1:0;P.set(1,a>0);P.set(2,b===0);P.set(3,h===1);
    L1.textContent='V∩M1 = '+a;L2.textContent='V∩M2 = '+b;L3.textContent='hit area = '+hitA(V0);els.V.r.setAttribute('stroke','#16A34A');els.V.r.setAttribute('stroke-width',8);kit.say('Checker ran on shape V: count = 1. Now select the hit shape and press Check.','ok')});
  btn(kit,830,414,140,'Check','#DDF8EA',()=>{const bad=[...sel].find(i=>i!=='V');
   if(bad){kit.say(bad==='C'?'C is M2: the via must not overlap it. It is not the hit.':bad+' is an M1 shape: context for the rule, not the violating via.','bad');return}
   if(!sel.has('V')){kit.say('Not yet: select the hit shape first (the small green via).','bad');return}
   if(!ran){kit.say('Run the checker first, then press Check.','bad');return}
   hd.set(3);kit.say("Correct: count = 1 and hits[0].shapes = ['V']. V is over M1 and clear of M2.",'ok');kit.done()})}};

/* ---- Lab 3: drag the via with a live checklist ---- */
const LAB3={at:65.4,title:'Drag the via',intro:'Drag V off M2 shape C until all three checks turn green: clear of M2, over M1 (count = 1), and fully inside M1.',
 hint:'Drop V inside A or B, away from C. Half over the edge still counts as a hit but enclosure fails.',
 build(kit){const hd=header(kit,'Make all three checks green by moving V',['1 clear M2','2 hit','3 inside M1']);
  drawWorld(kit);const P=panel(kit,'LIVE CHECKS',['clear of M2','over M1: count = 1','fully inside M1']);const nL=P.line(0,'');const v=kit.h('g'),vr=viaRect(kit,v);let fin=0;
  const W=(x,y)=>[(x-WX)/WS,(y-WY)/WS,6,6];
  const rd=(x,y)=>{const w=W(x,y),c=overM2(w)===0,h=hitA(w)>0,i=inside(w);P.set(0,c);P.set(1,h);P.set(2,i);hd.set(c?(h?(i?3:2):1):0);nL.textContent='count = '+(h?1:0);vr.setAttribute('stroke',c&&h&&i?'#16A34A':h?'#F59E0B':'#E5484D');vr.setAttribute('stroke-width',5)};
  const sx=WX+20*WS,sy=WY+9*WS;
  kit.drag(v,{x:sx,y:sy,onMove:rd,onDrop(x,y){const w=W(x,y);rd(x,y);
   if(w[0]<0||w[1]<0||w[0]+6>WORLD[0]||w[1]+6>WORLD[1]){kit.say('Keep the via inside the die frame.','bad');return false}
   if(hitA(w)<=0){kit.say(overM2(w)>0?'V overlaps M2 shape C: AND-NOT removes that area, so count = 0.':'V is not over any M1: nothing to keep, so count = 0.','bad');return true}
   if(!inside(w)){kit.say('count = 1: overlap is enough for a boolean hit. But V sticks out of M1, so E.VIA_M1 (enclosure) fails. Move it fully inside.','bad');return true}
   kit.say('count = 1 and enclosure passes: V is fully inside M1 and clear of M2.','ok');if(!fin){fin=1;kit.done()}return true}});rd(sx,sy)}};

/* ---- Lab 4: which scenarios are hits? Numbers shown after Check ---- */
const S4=[{m1:[[2,2,20,16]],m2:[[26,2,8,16]],v:[8,6,6,6]},
 {m1:[[2,2,20,16]],m2:[[26,2,8,16]],v:[19,6,6,6]},
 {m1:[[2,2,20,16]],m2:[[14,2,10,16]],v:[16,6,6,6],why:'M2 covers the whole via, so (V AND M1) AND-NOT M2 is empty: no hit.'},
 {m1:[[2,2,10,16]],m2:[[26,2,8,16]],v:[16,6,6,6],why:'V is not over any M1, so there is nothing to keep: no hit.'}];
const LAB4={at:96.4,title:'Spot the hits',intro:'Select every scenario where and_not reports a hit (count = 1), then press Check. Check also shows the numbers for each scenario.',
 hint:'A hit needs overlap with M1 and leftover area not covered by M2. Sticking out of M1 does not cancel it.',
 build(kit){const sel=new Set(),K=6,nums=[];const hd=header(kit,'Select all scenarios that give count = 1',['1 select','2 check']);
  S4.forEach((s,i)=>{s.hit=hitCount(s.v,s.m1,s.m2);const x=30+240*i,y=80,g=kit.h('g');g.style.cursor='pointer';const frame=kit.h('rect',{x,y,width:220,height:300,rx:16,fill:'#fff',stroke:'#CFE0FF','stroke-width':4},g);
   const bx=x+2,by=y+60;kit.h('rect',{x:bx,y:by,width:36*K,height:20*K,fill:'#F7F5F0'},g);
   s.m1.forEach(r=>kit.h('rect',{x:bx+r[0]*K,y:by+r[1]*K,width:r[2]*K,height:r[3]*K,fill:'#D6E4FF',stroke:'#1F5FE0','stroke-width':2},g));
   s.m2.forEach(r=>kit.h('rect',{x:bx+r[0]*K,y:by+r[1]*K,width:r[2]*K,height:r[3]*K,fill:'#FFE1EE',stroke:'#EC5C9A','stroke-width':2,'fill-opacity':.75},g));
   kit.h('rect',{x:bx+s.v[0]*K,y:by+s.v[1]*K,width:6*K,height:6*K,fill:'#CDEFD8',stroke:'#5E9A4E','stroke-width':3},g);
   const tt=kit.h('text',{x:x+110,y:y+34,'text-anchor':'middle','font-size':18,'font-weight':700,fill:'#0A2A66'},g);tt.textContent='Scenario '+(i+1);
   nums[i]=kit.text(x+110,y+268,'',{size:14,w:700,a:'middle',fill:'#0A2A66'});
   g.addEventListener('click',()=>{if(sel.has(i)){sel.delete(i);frame.setAttribute('stroke','#CFE0FF')}else{sel.add(i);frame.setAttribute('stroke','#FFC400')}hd.set(sel.size?1:0)})});
  kit.text(30,420,'blue = M1 · pink = M2 · green = via',{size:15,w:700,fill:'#5B6F9C'});
  btn(kit,30,440,140,'Check','#DDF8EA',()=>{S4.forEach((s,i)=>{nums[i].textContent='V∩M1='+overM1(s.v,s.m1)+' V∩M2='+overM2(s.v,s.m2)+' → '+(s.hit?'HIT':'no hit')});
   const wrong=[...sel].find(i=>!S4[i].hit),miss=S4.findIndex((s,i)=>s.hit&&!sel.has(i));
   if(wrong!==undefined){kit.say('Scenario '+(wrong+1)+': '+S4[wrong].why,'bad');return}
   if(miss>=0){kit.say('Not complete: Scenario '+(miss+1)+' is also a hit. Overlap with M1 is enough, full containment is not required.','bad');return}
   hd.set(2);kit.say('Scenarios 1 and 2 are hits. Overlap counts; sticking out of M1 is an enclosure matter, not a boolean one.','ok');kit.done()})}};
const LABS=[LAB1,LAB2,LAB3,LAB4];
