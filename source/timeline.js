const DUR=105;
const SL=[
 {s:0,e:7,title:'Deck boolean rules'},
 {s:7,e:19,title:'The rule deck'},
 {s:19,e:30,title:'The and_not rule'},
 {s:30,e:42,title:'The layout'},
 {s:42,e:53,title:'Run the checker'},
 {s:53,e:66,title:'Overlap, not containment'},
 {s:66,e:77,title:'The golden'},
 {s:77,e:87,title:'Implement track'},
 {s:87,e:97,title:'Pitfalls'},
 {s:97,e:DUR,title:'Your turn'}];
const CAP=[
[0.8,6.4,"Deck boolean rules. A rule deck can say: this via must be in M1 and not in M2."],
[7.6,13.6,"A rule deck is a list of checks: width, space, enclosure and boolean."],
[14,18.4,"This deck has eight rules, and only one is the boolean rule."],
[19.6,25.4,"The rule is and not: a via in M1 must not overlap M2."],
[25.6,29.2,"Keep the via over M1, then remove M2."],
[30.6,36.4,"Here is the layout. M1 shapes A, B and D, one M2 shape C, and via V."],
[36.8,41.2,"V sits inside A. It does not overlap C."],
[42.6,48,"Run the checker. V overlaps M1 and misses M2, so it is one hit."],
[48.4,52,"Count equals one, and the hit shape is V."],
[53.6,59.4,"The first step is overlap, not containment. A via half over M1 still counts."],
[59.8,65,"Sticking out is a different rule: enclosure, not boolean."],
[66.6,72,"The golden says count equals one, and the hit shapes are exactly V."],
[72.4,76.4,"Anything else means the deck is wrong."],
[77.6,85.6,"In code: call check boolean, assert count equals one, and the first hit is shape V."],
[87.6,92.4,"Pitfall one: counting enclosure failures as boolean hits."],
[92.6,96,"Pitfall two: requiring full containment."],
[97.6,104.2,"Four labs done. Next, run all eight rules and match the golden of three violations."]];
const BUB=[[1,"Hi! I'm Pip!",'h'],[7.8,'4 rule types','h'],[19.8,'and_not','h'],[30.8,'Find the via','h'],[42.8,'count = 1','s'],[53.8,'Overlap!','w'],[66.8,'Golden','h'],[77.8,'3 lines','h'],[87.8,'Careful!','w'],[97.8,'Next: full deck','h']];
