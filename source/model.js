/* Deck boolean model. World 100 x 56. Shapes: [x,y,w,h]. Rule and_not: (VIA AND M1) AND-NOT M2 must be empty -> hit when not empty. */
const WORLD=[100,56];
const SH=[{id:'A',L:'M1',r:[6,30,28,16]},{id:'B',L:'M1',r:[42,34,14,12]},{id:'D',L:'M1',r:[70,20,3,26]},{id:'C',L:'M2',r:[10,6,28,12]}];
const V0=[13,35,6,6];
const isect=(a,b)=>{const x=Math.max(a[0],b[0]),y=Math.max(a[1],b[1]),X=Math.min(a[0]+a[2],b[0]+b[2]),Y=Math.min(a[1]+a[3],b[1]+b[3]);return X>x&&Y>y?[x,y,X-x,Y-y]:null};
const ar=r=>r?r[2]*r[3]:0;
const M1S=SH.filter(s=>s.L==='M1').map(s=>s.r), M2S=SH.filter(s=>s.L==='M2').map(s=>s.r);
function hitA(v,m1=M1S,m2=M2S){let a=0;m1.forEach(m=>{const i=isect(v,m);if(!i)return;let q=ar(i);m2.forEach(c=>{q-=ar(isect(i,c))});a+=q});return a}
const overM1=(v,m1=M1S)=>m1.reduce((s,m)=>s+ar(isect(v,m)),0);
const overM2=(v,m2=M2S)=>m2.reduce((s,m)=>s+ar(isect(v,m)),0);
const inside=(v,m1=M1S)=>m1.some(m=>v[0]>=m[0]&&v[1]>=m[1]&&v[0]+v[2]<=m[0]+m[2]&&v[1]+v[3]<=m[1]+m[3]);
const hitCount=(v,m1,m2)=>hitA(v,m1,m2)>0?1:0;
const DECK=[['W','W.M1'],['W','W.M2'],['W','W.VIA'],['S','S.M1'],['S','S.M2'],['E','E.VIA_M1'],['E','E.VIA_M2'],['B','B.VIA_NOT_M2']];
