/* ============ Deck boolean rules · scenes (1920x1080) ============ */
const PINKS='#EC5C9A',PINKF='#FFE1EE',BLUF='#D6E4FF',GRN='#2DBE7F',GRNF='#CDEFD8',RED='#E5484D',OKG='#16A34A';
const SC=[];
const mono=(s,x,y,size,fill,o={})=>T(s,x,y,size,fill,Object.assign({w:700,f:'M'},o));
/* world drawing. g={ox,oy,s}. o.vis: reveal stage 0 frame,1 M1,2 M2,3 via. o.v: via rect. o.hl: via highlighted. o.labels */
function world(g,o={}){
  const vis=o.vis===undefined?9:o.vis,v=o.v||V0,S=g.s,X=x=>f1(g.ox+S*x),Y=y=>f1(g.oy+S*y);let s='';
  s+=rect(g.ox,g.oy,WORLD[0]*S,WORLD[1]*S,10,'#F7F5F0',`stroke="#D8D2C4" stroke-width="3"`);
  SH.forEach(sh=>{const m1=sh.L==='M1';if(vis<(m1?1:2))return;const r=sh.r;
    s+=rect(X(r[0]),Y(r[1]),f1(r[2]*S),f1(r[3]*S),6,m1?BLUF:PINKF,`stroke="${m1?BLUE:PINKS}" stroke-width="4" fill-opacity=".85"`);
    if(o.labels!==false)s+=mono(sh.id+'/'+sh.L,+X(r[0])+8,+Y(r[1])+26,Math.max(18,S*2.3),NAVY)});
  if(vis>=3){s+=rect(X(v[0]),Y(v[1]),f1(v[2]*S),f1(v[3]*S),4,GRNF,`stroke="${o.hl?OKG:'#5E9A4E'}" stroke-width="${o.hl?8:4}"`)
    +(o.labels!==false?mono('V/VIA',+X(v[0])+f1(v[2]*S)/2,+Y(v[1])+f1(v[3]*S)/2+7,Math.max(14,S*1.9),NAVY,{a:'middle'}):'')}
  return s}
const G1={ox:125,oy:215,s:11};

/* 0 title */
SC[0]=(t,l)=>{
  let o=FU(l,.2,T('Deck boolean',100,430,92,NAVY,{w:700,f:'P'}))+FU(l,.5,T('rules',100,540,92,BLUE,{w:700,f:'P'}))+FU(l,.7,rect(104,572,430,12,6,YEL))
   +FU(l,1,TW('A via in M1 and not in M2: one and_not hit',104,670,760,40,GREY,{lh:54}));
  o+=FU(l,.5,card(1010,300,780,520,'#fff',26)+world({ox:1040,oy:370,s:7},{vis:l>1.2?9:0,hl:l>3}));
  return o}
/* 1 deck */
SC[1]=(t,l)=>{
  const FAM=[['W','Width',GRN],['S','Space','#7C5CFF'],['E','Enclosure','#F59E0B'],['B','Boolean',RED]];
  let o=card(110,190,1330,660,'#fff',24)+T('RULE DECK',150,250,26,GREY,{w:700,f:'M'});
  let n=0;
  FAM.forEach((f,fi)=>{const rules=DECK.filter(d=>d[0]===f[0]),x=150+fi*310;
    o+=FU(l,1+fi*.8,T(f[1],x,330,40,f[2],{w:700,f:'P'}));
    rules.forEach((r,ri)=>{const hl=r[0]==='B'&&l>10.5;
      o+=FU(l,1.4+n*.55,pill(r[1],x,370+ri*86,280,hl?YEL:'#EEF3FF',NAVY,28)+(hl?rect(x,370+ri*86,280,60,30,'none',`stroke="${NAVY}" stroke-width="5"`):''));n++})});
  o+=FU(l,6.5,card(1480,300,350,200,NAVY,22,'')+mono('8',1520,420,100,YEL)+T('rules in deck',1520,470,30,'#CFE0FF',{w:700,f:'P'}));
  o+=FU(l,11,card(1480,540,350,150,'#FFF6D6',22,`stroke="${YEL}" stroke-width="4"`)+T('1 boolean rule',1510,610,34,NAVY,{w:700,f:'P'})+mono('B.VIA_NOT_M2',1510,656,24,NAVY));
  return o}
/* 2 rule */
SC[2]=(t,l)=>{
  let o=card(110,190,1330,660,'#fff',24)+FU(l,.4,mono('and_not',160,290,64,RED)+T('VIA in M1  must_not overlap  M2',160,360,44,NAVY,{w:700,f:'P'}));
  const step=(i,t0,n,txt,fill,col)=>FU(l,t0,card(160+i*410,440,380,260,fill,22,`stroke="${col}" stroke-width="4"`)+T(n,190+i*410,500,32,col,{w:700,f:'M'})+TW(txt,190+i*410,556,330,36,NAVY,{lh:46}));
  o+=step(0,2.2,'1 · VIA','Start with every via shape.','#fff',BLUE)+step(1,6.4,'2 · AND M1','Keep the part over M1.',BLUF,BLUE)+step(2,8.4,'3 · NOT M2','Remove what M2 covers.',PINKF,PINKS);
  if(l>4)o+=FU(l,6.4,T('▶',560,590,40,YEL,{w:700}))+FU(l,8.4,T('▶',970,590,40,YEL,{w:700}));
  o+=FU(l,4,card(1480,300,350,260,NAVY,22,'')+mono('(V ∩ M1)',1510,370,34,YEL)+mono('\\ M2',1510,420,34,YEL)+T('empty? pass',1510,480,28,'#CFE0FF',{w:700,f:'P'})+T('not empty? hit',1510,520,28,'#CFE0FF',{w:700,f:'P'}));
  return o}
/* 3 layout */
SC[3]=(t,l)=>{
  let o=card(110,190,1330,660,'#fff',24)+world(G1,{vis:l>4?9:l>2.4?2:l>.8?1:0,hl:false});
  o+=FU(l,.8,card(1480,230,350,230,'#fff',20,'')+rect(1510,262,40,26,5,BLUF,`stroke="${BLUE}" stroke-width="4"`)+T('M1  A, B, D',1566,286,28,NAVY,{w:700,f:'P'})
   +rect(1510,312,40,26,5,PINKF,`stroke="${PINKS}" stroke-width="4"`)+T('M2  C',1566,336,28,NAVY,{w:700,f:'P'})
   +rect(1510,362,40,26,5,GRNF,`stroke="#5E9A4E" stroke-width="4"`)+T('VIA  V',1566,386,28,NAVY,{w:700,f:'P'}));
  if(l>7)o+=FU(l,7,card(1480,500,350,120,'#DDF8EA',20,`stroke="${OKG}" stroke-width="3"`)+mono('V ∩ C = false',1500,572,32,OKG));
  return o}
/* 4 hit */
SC[4]=(t,l)=>{
  let o=card(110,190,1330,660,'#fff',24)+world(G1,{hl:l>3.4});
  if(l>2)o+=FU(l,2,pill('V ∩ M1 ≠ ∅',1480,650,260,BLUF,NAVY,26)+pill('V ∩ M2 = ∅',1480,720,260,GRNF,NAVY,26));
  o+=FU(l,3.6,card(1480,260,350,150,NAVY,22,'')+mono('count = 1',1510,350,48,YEL));
  o+=FU(l,6.4,card(1480,440,350,170,NAVY,22,'')+T('hits[0].shapes',1510,500,28,'#CFE0FF',{w:700,f:'P'})+mono("['V']",1510,566,52,YEL));
  return o}
/* 5 overlap vs containment */
SC[5]=(t,l)=>{
  const k=ez((l-2)/3),v=[lerp(13,31,k),lerp(35,40,k),6,6],ins=inside(v),hit=hitA(v)>0;
  let o=card(110,190,1330,660,'#fff',24)+world(G1,{v,hl:hit});
  o+=card(1480,250,350,190,hit?'#DDF8EA':'#FFE3E5',20,`stroke="${hit?OKG:RED}" stroke-width="3"`)+T('and_not (boolean)',1510,306,28,NAVY,{w:700,f:'P'})+mono(hit?'HIT':'no hit',1510,380,52,hit?OKG:RED);
  o+=FU(l,6,card(1480,470,350,190,ins?'#DDF8EA':'#FFE3E5',20,`stroke="${ins?OKG:RED}" stroke-width="3"`)+T('E.VIA_M1 (enclosure)',1510,526,26,NAVY,{w:700,f:'P'})+mono(ins?'pass':'FAIL',1510,600,52,ins?OKG:RED));
  return o}
/* 6 golden */
SC[6]=(t,l)=>{
  let o=card(110,190,1330,660,'#fff',24)+T('GOLDEN',160,262,26,GREY,{w:700,f:'M'});
  o+=FU(l,.8,card(160,300,1230,200,NAVY,24,'')+mono('count == 1',210,410,70,YEL)+mono("hits[0].shapes == ['V']",210,470,40,'#CFE0FF'));
  o+=FU(l,3,pill('✓  count = 1',160,560,300,'#DDF8EA',OKG,32)+pill("✓  shapes = ['V']",490,560,360,'#DDF8EA',OKG,32));
  o+=FU(l,6,T('Whole-deck golden (all 8 rules):',160,690,30,GREY,{w:700,f:'P'})+mono('rules = 8   viol = 3',160,750,52,NAVY));
  return o}
/* 7 implement */
SC[7]=(t,l)=>{
  const L=['res = check_boolean()','assert res.count == 1',"assert res.hits[0].shapes == ['V']"];
  let o=card(110,190,1330,660,'#0A1A3A',24,'')+T('IMPLEMENT TRACK',160,262,26,YEL,{w:700,f:'M'});
  L.forEach((s,i)=>{o+=FU(l,1+i*2.4,mono(s,170,380+i*100,46,i?'#CFE0FF':'#fff'))});
  o+=FU(l,8,pill('pass = no AssertionError',160,720,520,YEL,NAVY,30));
  return o}
/* 8 pitfalls */
SC[8]=(t,l)=>{
  let o=card(110,190,640,660,'#fff',24)+rect(110,190,640,10,5,RED)+FU(l,.6,T('Pitfall 1',150,270,40,RED,{w:700,f:'P'})+TW('Enclosure failures are not boolean hits.',150,330,560,38,NAVY,{lh:48})
   +world({ox:150,oy:520,s:5.2},{v:[31,40,6,6],labels:false,hl:true})+mono('E.VIA_M1 ≠ B.VIA_NOT_M2',150,830,24,GREY));
  o+=card(790,190,650,660,'#fff',24)+rect(790,190,650,10,5,'#F59E0B')+FU(l,4.8,T('Pitfall 2',830,270,40,'#B45309',{w:700,f:'P'})+TW('Overlap does not need full containment.',830,330,570,38,NAVY,{lh:48})
   +pill('half over M1 = still a hit',830,430,420,'#DDF8EA',OKG,26)+pill('require inside = wrong',830,500,420,'#FFE3E5',RED,26));
  return o}
/* 9 your turn */
SC[9]=(t,l)=>{
  let o=FU(l,.3,T('Your turn',100,420,100,NAVY,{w:700,f:'P'}))+FU(l,.6,rect(104,452,430,12,6,YEL))+FU(l,1,TW('Four labs, then the whole deck',104,540,780,42,GREY,{lh:56}));
  const L=['Pick the rule','Find the hit','Drag the via','Spot the hits'];
  o+=card(1010,260,780,560,'#fff',26);
  L.forEach((s,i)=>{o+=FU(l,1.2+i*.8,pill((i+1)+'  '+s,1060,310+i*120,520,i%2?YEL:BLUF,NAVY,34))});
  return o}

/* ---- concept strips + "lab next" cues ---- */
const CONCEPT=[null,
 'A rule deck = width, space, enclosure and boolean checks.',
 'and_not: keep the via over M1, remove what M2 covers.',
 'Layout: M1 shapes A, B, D; M2 shape C; via V.',
 'Hit when (V AND M1) AND-NOT M2 is not empty: count = 1.',
 'Boolean needs overlap with M1, not full containment.',
 "Golden: count == 1 and hits[0].shapes == ['V'].",
 'Call check_boolean(), then assert the golden.',
 'Enclosure is a separate rule: do not mix them up.',null];
const LABAT={2:'Checkpoint 1 · ① click the B rule ② pick AND-NOT',4:'Checkpoint 2 · ① select V ② Run checker ③ Check',5:'Checkpoint 3 · drag V until 3 checks are green',8:'Checkpoint 4 · select every scenario with count = 1'};
SC.forEach((f,i)=>{SC[i]=(t,l)=>{let o=f(t,l);const sl=SL[i],len=sl.e-sl.s;
  if(CONCEPT[i]){const w=Math.min(1450,meas(CONCEPT[i],26,700,'P')+190);
    o+=FU(l,Math.min(1.2,len*.3),card(110,858,w,54,'#fff',16)+rect(110,858,10,54,5,BLUE)+T('CONCEPT',140,892,17,BLUE,{w:700,f:'P'})+T(CONCEPT[i],250,893,26,NAVY,{w:700,f:'P'}))}
  if(LABAT[i]&&l>len-3.2){const w=meas(LABAT[i],24,700,'P')+60;o+=FU(l,len-3.2,rect(1700-w,66,w,48,24,YEL)+T(LABAT[i],1700-w/2,98,24,NAVY,{w:700,a:'middle',f:'P'}))}
  return o}});
