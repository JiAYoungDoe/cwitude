// 직접 그린 일러스트와 밈 카드 (phrases.js 다음에 불러옴). 모두 새로 그린 SVG이며 색은 CSS 변수(라이트·다크 모드)를 따른다.
(function(){
// ---- 기본 도형 ----
const C=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
const E=(x,y,rx,ry,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" class="${c}"/>`;
const Rc=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${c}"/>`;
const Pa=(d,c)=>`<path d="${d}" class="${c}"/>`;
const L=(d,w=4,c='k')=>`<path d="${d}" class="ln ${c}" stroke-width="${w}"/>`;
const T=(x,y,s,txt,c='tx',a='middle')=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="${a}" class="${c}">${txt}</text>`;
const G=(x,y,s,inner,flip)=>`<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})">${inner}</g>`;
const svg=(inner,bg='bg')=>`<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" focusable="false">${Rc(0,0,400,240,bg)}${inner}</svg>`;

// ---- 부품 (원점 = 바닥 가운데) ----
const eyes=(y,gap=8,shut)=>shut?L(`M${-gap-4} ${y} Q${-gap} ${y+4} ${-gap+4} ${y}M${gap-4} ${y} Q${gap} ${y+4} ${gap+4} ${y}`,2.5,'ke'):C(-gap,y,3,'ey')+C(gap,y,3,'ey');
const cat=(c='or',o={})=>Pa('M26 -6 Q64 -8 56 -48 Q53 -55 47 -50 Q52 -18 22 -17Z',c)+Pa('M-30 0 Q-38 -46 -10 -55 L10 -55 Q38 -46 30 0Z',c)
  +Pa('M-20 -80 L-17 -103 L-3 -91Z',c)+Pa('M20 -80 L17 -103 L3 -91Z',c)+C(0,-70,24,c)+Pa('M-15 -96 L-13 -88 L-7 -92Z','pk')+Pa('M15 -96 L13 -88 L7 -92Z','pk')
  +eyes(-72,8,o.sleep)+Pa('M-3 -64 L3 -64 L0 -61Z','pk')+L('M-22 -64 L-10 -62M-22 -58 L-10 -60M22 -64 L10 -62M22 -58 L10 -60',1.5,'ke')
  +(o.zz?T(34,-96,16,'z z z','tx2','start'):'');
const catLoaf=(c='gy')=>E(0,-22,42,24,c)+C(-26,-40,20,c)+Pa('M-42 -50 L-40 -70 L-28 -58Z',c)+Pa('M-12 -54 L-14 -72 L-24 -60Z',c)+eyes(-42,7,true)+Pa('M-29 -35 L-23 -35 L-26 -32Z','pk');
const dog=(c='br')=>Pa('M-36 0 L-36 -40 Q-36 -52 -20 -52 L24 -52 Q36 -52 36 -40 L36 0 L26 0 L26 -24 L-26 -24 L-26 0Z',c)+Pa('M34 -44 Q52 -56 48 -70',`ln k`)+C(-30,-66,22,c)+E(-48,-60,8,16,'hr')+E(-12,-60,8,16,'hr')+eyes(-70,7)+E(-30,-56,6,4,'ey');
const person=(shirt='bl',o={})=>{const m=o.mood||'smile';
  const mouth=m==='smile'?L('M-6 -80 Q0 -74 6 -80',2.5,'ke'):m==='sad'?L('M-6 -76 Q0 -82 6 -76',2.5,'ke'):m==='wow'?E(0,-78,4,5,'ey'):L('M-5 -78 L5 -78',2.5,'ke');
  const arms=o.arms==='up'?L('M-14 -62 L-30 -96M14 -62 L30 -96',6,'k'):o.arms==='desk'?L('M-14 -58 L-22 -36M14 -58 L22 -36',6,'k'):L('M-14 -62 L-24 -32M14 -62 L24 -32',6,'k');
  return arms+Rc(-17,-70,34,42,shirt,12)+Rc(-13,-30,11,30,'k2',4)+Rc(2,-30,11,30,'k2',4)+C(0,-88,17,'sk')+Pa('M-17 -88 Q-17 -108 0 -107 Q17 -108 17 -88 Q10 -98 0 -97 Q-10 -98 -17 -88Z','hr')+eyes(-89,6,o.shut)+mouth+(o.sweat?Pa('M20 -100 Q25 -92 20 -88 Q15 -92 20 -100Z','bl'):'')+(o.zz?T(26,-104,14,'z z','tx2','start'):'');};
const sun=(r=26)=>C(0,0,r,'ye')+[0,45,90,135,180,225,270,315].map(a=>{const s=Math.sin(a*Math.PI/180),c=Math.cos(a*Math.PI/180);return L(`M${(r+6)*c} ${(r+6)*s} L${(r+16)*c} ${(r+16)*s}`,4,'ye2')}).join('');
const cloud=(c='wh')=>C(-22,0,18,c)+C(0,-10,24,c)+C(24,0,18,c)+Rc(-40,-2,80,20,c,10);
const tree=(c='gn')=>Rc(-6,-40,12,40,'br')+C(0,-58,26,c)+C(-18,-44,18,c)+C(18,-44,18,c);
const pine=(c='gn2')=>Rc(-5,-18,10,18,'br')+Pa('M0 -90 L-26 -40 L-12 -40 L-30 -14 L30 -14 L12 -40 L26 -40Z',c);
const book=(c='rd')=>Rc(-30,-12,60,12,c,2)+Rc(-27,-10,54,8,'wh',1);
const books=()=>book('rd')+G(4,-12,1,book('bl'))+G(-3,-24,1,book('gn'));
const mug=(c='wh')=>Rc(-14,-30,28,30,c,5)+L('M14 -22 Q26 -20 14 -8',4,'gy2')+L('M-6 -38 Q-2 -46 -6 -54M4 -38 Q8 -46 4 -54',2.5,'gy2');
const laptop=()=>Rc(-40,-56,80,50,'k2',5)+Rc(-35,-51,70,40,'te')+Pa('M-50 -6 L50 -6 L44 0 L-44 0Z','gy');
const desk=(w=200)=>Rc(-w/2,-8,w,8,'br',3)+Rc(-w/2+10,0,8,40,'br')+Rc(w/2-18,0,8,40,'br');
const clock=(h=3)=>C(0,0,22,'wh')+`<circle cx="0" cy="0" r="22" class="ln k" stroke-width="3"/>`+L(`M0 0 L0 -14M0 0 L${h===3?12:h===9?-12:0} ${h===6?12:0}`,3,'k');
const phone=()=>Rc(-14,-28,28,56,'k2',6)+Rc(-11,-23,22,44,'te',2);
const mountain=(c='gy')=>Pa('M-90 0 L-20 -110 L50 0Z',c)+Pa('M-20 -110 L-38 -80 L-26 -84 L-18 -74 L-8 -86 L-2 -80Z','wh')+Pa('M10 0 L60 -70 L110 0Z','gy3');
const volcano=()=>Pa('M-100 0 L-30 -110 L30 -110 L100 0Z','br2')+Pa('M-30 -110 L-24 -96 L-12 -104 L0 -92 L12 -104 L24 -96 L30 -110Z','or')+Pa('M-12 -112 Q-30 -150 -4 -170 Q-8 -140 10 -150 Q4 -130 14 -112Z','rd')+C(-26,-178,12,'gy')+C(-6,-196,16,'gy')+C(20,-212,20,'gy');
const wave=(y,c='bl')=>Pa(`M0 ${y} Q25 ${y-12} 50 ${y} T100 ${y} T150 ${y} T200 ${y} T250 ${y} T300 ${y} T350 ${y} T400 ${y} L400 240 L0 240Z`,c);
const fish=(c='or')=>E(0,0,20,11,c)+Pa('M18 0 L32 -10 L32 10Z',c)+C(-9,-2,2.5,'ey');
const star=(r=6,c='ye')=>Pa(`M0 ${-r} L${r*.3} ${-r*.3} L${r} 0 L${r*.3} ${r*.3} L0 ${r} L${-r*.3} ${r*.3} L${-r} 0 L${-r*.3} ${-r*.3}Z`,c);
const flower=(c='pk')=>L('M0 0 L0 -40',4,'gn3')+C(0,-48,8,'ye')+[0,72,144,216,288].map(a=>C(12*Math.cos(a*Math.PI/180),-48+12*Math.sin(a*Math.PI/180),8,c)).join('');
const bee=()=>E(0,0,14,10,'ye')+Rc(-4,-10,5,20,'k2')+Rc(5,-9,4,18,'k2')+E(-4,-13,8,6,'wh2')+E(6,-13,8,6,'wh2')+C(-12,-2,2,'ey');
const bfly=(c='pu')=>E(-12,-6,12,14,c)+E(12,-6,12,14,c)+E(-9,10,8,9,'pk')+E(9,10,8,9,'pk')+Rc(-2,-14,4,30,'k2',2)+L('M-1 -14 L-8 -26M1 -14 L8 -26',2,'k');
const caterpillar=()=>[0,1,2,3,4].map(i=>C(i*18-36,0,11,'gn')).join('')+C(42,-4,13,'gn2')+C(46,-7,2.5,'ey');
const pyramid=()=>Pa('M-80 0 L0 -100 L80 0Z','ye3')+Pa('M0 -100 L80 0 L30 0Z','ye4');
const column=()=>Rc(-12,-90,24,90,'wh2')+Rc(-18,-98,36,10,'wh2',2)+Rc(-18,-6,36,8,'wh2',2)+L('M-5 -86 L-5 -8M5 -86 L5 -8',1.5,'gy2');
const castle=()=>Rc(-60,-70,120,70,'gy')+[-60,-36,-12,12,36].map(x=>Rc(x,-82,14,14,'gy')).join('')+Rc(-80,-100,30,100,'gy3')+Rc(50,-100,30,100,'gy3')+Pa('M-84 -100 L-65 -128 L-46 -100Z','rd')+Pa('M46 -100 L65 -128 L84 -100Z','rd')+Pa('M-14 0 L-14 -26 Q0 -40 14 -26 L14 0Z','k2');
const scroll=()=>Rc(-50,-34,100,60,'ye3',4)+C(-50,-4,10,'ye4')+C(50,-4,10,'ye4')+L('M-34 -18 L30 -18M-34 -6 L26 -6M-34 6 L18 6',2.5,'br');
const ship=()=>Pa('M-60 0 L60 0 L46 22 L-46 22Z','br')+Rc(-3,-80,6,80,'br2')+Pa('M3 -76 L50 -20 L3 -20Z','wh')+Pa('M-3 -70 L-40 -24 L-3 -24Z','wh2');
const chart=(up=true)=>Rc(-60,-80,120,80,'wh',6)+L(up?'M-48 -14 L-20 -30 L0 -24 L24 -52 L48 -68':'M-48 -66 L-22 -48 L0 -56 L24 -28 L48 -14',5,up?'gnl':'rdl')+(up?Pa('M48 -68 L36 -66 L44 -56Z','gn2'):Pa('M48 -14 L36 -14 L44 -24Z','rd'));
const printer=()=>Rc(-44,-50,88,40,'gy',8)+Rc(-30,-70,60,22,'wh')+Rc(-30,-14,60,24,'wh')+C(30,-30,4,'rd')+L('M-20 -2 L20 -2M-20 6 L10 6',2,'gy2');
const microscope=()=>Rc(-40,-8,80,10,'k2',3)+Pa('M10 -8 Q30 -40 4 -70',`ln k2l`)+Rc(-14,-92,20,44,'gy',4)+Rc(-18,-100,28,10,'k2',3)+Rc(-30,-42,40,6,'k2',2);
const telescope=()=>`<g transform="rotate(-30)">${Rc(-60,-12,110,24,'bl',8)+Rc(46,-16,18,32,'k2',4)+Rc(-70,-8,14,16,'k2',3)}</g>`+L('M-6 6 L-30 60M-6 6 L18 60M-6 6 L-6 60',4,'k');
const owl=()=>E(0,-36,30,38,'br')+C(-12,-50,11,'wh')+C(12,-50,11,'wh')+C(-12,-50,5,'ey')+C(12,-50,5,'ey')+Pa('M-4 -40 L4 -40 L0 -32Z','or')+Pa('M-26 -66 L-20 -82 L-12 -70Z','br')+Pa('M26 -66 L20 -82 L12 -70Z','br')+E(0,-18,18,14,'br2');
const bear=(shut)=>E(0,-34,50,34,'br')+C(-40,-54,26,'br')+C(-58,-74,9,'br')+C(-24,-76,9,'br')+(shut?L('M-50 -58 Q-46 -54 -42 -58M-34 -58 Q-30 -54 -26 -58',2.5,'ke'):C(-46,-58,3,'ey')+C(-30,-58,3,'ey'))+E(-46,-46,8,6,'br2')+C(-50,-48,3,'ey');
const octo=(c='or')=>E(0,-50,30,32,c)+[-24,-12,0,12,24].map(x=>L(`M${x} -24 Q${x-8} -4 ${x+6} 4`,7,c+'l')).join('')+eyes(-52,10);
const rocket=()=>Pa('M0 -110 Q24 -80 20 -30 L-20 -30 Q-24 -80 0 -110Z','wh')+C(0,-74,10,'te')+Pa('M-20 -50 L-36 -20 L-20 -30Z','rd')+Pa('M20 -50 L36 -20 L20 -30Z','rd')+Pa('M-12 -30 Q0 6 12 -30Z','or');
const planet=(c='or')=>C(0,0,30,c)+E(0,0,52,12,'ringl')+Pa('M-30 -2 A30 30 0 0 1 30 -2Z',c);
const moon=()=>C(0,0,26,'wh2')+C(-8,-6,5,'gy')+C(10,8,4,'gy')+C(6,-12,3,'gy');
const glacier=()=>Pa('M-110 0 L-70 -60 L-30 -40 L10 -90 L60 -50 L110 0Z','ic')+Pa('M-70 -60 L-60 -30 L-30 -40Z','ic2')+Pa('M10 -90 L18 -50 L60 -50Z','ic2');
const cactus=()=>Rc(-12,-90,24,90,'gn2',12)+Rc(-40,-60,14,34,'gn2',7)+Rc(-40,-36,30,12,'gn2',6)+Rc(26,-74,14,30,'gn2',7)+Rc(10,-50,30,12,'gn2',6)+C(0,-94,6,'pk');
const lighthouse=()=>Pa('M-20 0 L-12 -100 L12 -100 L20 0Z','wh')+Rc(-17,-70,34,14,'rd')+Rc(-19,-34,38,14,'rd')+Rc(-16,-122,32,22,'ye')+Pa('M-20 -122 L0 -138 L20 -122Z','rd');
const bus=()=>Rc(-70,-60,140,50,'ye',10)+[-54,-24,6,36].map(x=>Rc(x,-50,24,18,'te',3)).join('')+C(-40,-8,12,'k2')+C(40,-8,12,'k2');
const calendar=(n='31')=>Rc(-32,-60,64,60,'wh',6)+Rc(-32,-60,64,18,'rd',6)+Rc(-32,-48,64,6,'rd')+T(0,-14,26,n,'tk');
const brief=()=>Rc(-34,-46,68,46,'br',6)+Rc(-12,-56,24,12,'ln k2l',4)+Rc(-34,-30,68,4,'br2');
const dna=()=>[0,1,2,3,4,5,6,7].map(i=>{const y=-i*14;const x=18*Math.sin(i*0.8);return L(`M${-x} ${y} L${x} ${y}`,3,'gy2')+C(-x,y,6,'bl')+C(x,y,6,'pk')}).join('');
const atom=()=>C(0,0,10,'rd')+`<ellipse cx="0" cy="0" rx="46" ry="16" class="ln bll" stroke-width="3"/><ellipse cx="0" cy="0" rx="46" ry="16" transform="rotate(60)" class="ln bll" stroke-width="3"/><ellipse cx="0" cy="0" rx="46" ry="16" transform="rotate(-60)" class="ln bll" stroke-width="3"/>`+C(46,0,5,'te')+C(-23,40,5,'te');
const bubble=(w,h,txt,s=15)=>Rc(-w/2,-h,w,h,'wh',12)+Pa(`M-10 0 L0 12 L8 0Z`,'wh')+T(0,-h/2+s/3,s,txt,'tx');
const trophy=()=>Pa('M-26 -80 L26 -80 Q26 -40 0 -36 Q-26 -40 -26 -80Z','ye')+Rc(-4,-36,8,18,'ye2')+Rc(-18,-18,36,10,'br',3)+L('M-26 -72 Q-42 -70 -30 -54M26 -72 Q42 -70 30 -54',4,'ye2');
const coins=()=>[0,1,2].map(i=>E(0,-i*8,22,7,'ye')).join('')+T(0,-14,10,'$','tk');

// ---- 밈 카드 틀 ----
const two=(lt,rt,left,right,lb='p1',rb='p2')=>svg(Rc(0,0,200,240,lb)+Rc(200,0,200,240,rb)+Rc(198,0,4,240,'div')+Rc(8,8,184,30,'lab',8)+Rc(208,8,184,30,'lab',8)+T(100,29,16,lt,'tl')+T(300,29,16,rt,'tl')+left+right);
const stack=(tt,bt,top,bot)=>svg(Rc(0,0,400,120,'p1')+Rc(0,120,400,120,'p2')+Rc(0,118,400,4,'div')+T(12,26,15,tt,'tl','start')+T(12,146,15,bt,'tl','start')+top+bot);

window.ART={
  catNap: svg(Rc(0,170,400,70,'fl')+Rc(240,40,110,90,'win',6)+L('M295 40 L295 130M240 85 L350 85',3,'gy2')+G(300,70,.7,sun(18))+G(140,190,1.1,catLoaf('gy'))+T(196,120,16,'z z z','tx2','start')),
  catKeyboard: svg(Rc(0,170,400,70,'fl')+G(200,178,1,desk(300))+G(200,170,1,laptop())+G(210,168,.9,catLoaf('or'))+G(90,170,1,mug())+T(260,62,13,'asdfghjkl;;;','tx2','start')),
  catBox: svg(Rc(0,170,400,70,'fl')+Pa('M130 200 L130 130 L270 130 L270 200Z','br')+Pa('M130 130 L100 100 L170 100 L190 130Z','br2')+Pa('M270 130 L300 100 L230 100 L210 130Z','br2')+G(200,150,.8,cat('or'))+Rc(110,196,180,8,'br2',2)),
  catTreat: svg(Rc(0,170,400,70,'fl')+G(140,196,1.1,cat('wh2'))+G(280,190,1,Rc(-26,-60,52,60,'rd',8)+T(0,-24,13,'TREATS','tw'))+T(210,70,26,'!!','tx')),
  dogWalk: svg(Rc(0,0,400,170,'sky')+Rc(0,170,400,70,'gr')+G(330,60,1,sun(22))+G(90,190,.9,tree())+G(170,212,.9,person('gn'))+G(270,212,.9,dog())+L('M190 140 Q230 170 250 152',2,'k')),
  rainyWindow: svg(Rc(0,0,400,240,'dk')+Rc(60,30,280,170,'win2',8)+L('M200 30 L200 200M60 115 L340 115',4,'gy2')+[90,130,170,230,270,310].map((x,i)=>Pa(`M${x} ${50+i*10} q4 10 0 14 q-4 -4 0 -14Z`,'bl')).join('')+G(200,236,1,desk(320))+G(110,228,1,mug())+G(290,228,1,books())),
  sunnyPark: svg(Rc(0,0,400,170,'sky')+Rc(0,170,400,70,'gr')+G(70,60,1,sun())+G(250,60,.8,cloud())+G(320,190,1,tree())+G(120,200,.9,flower('pk'))+G(150,205,.8,flower('pu'))+G(220,212,.9,person('or',{arms:'up'}))),
  snowDay: svg(Rc(0,0,400,240,'sky2')+Rc(0,180,400,60,'snow')+[30,80,140,190,250,300,350,60,220,330].map((x,i)=>C(x,20+(i*37)%150,4,'wh')).join('')+G(120,200,1,pine('gn2'))+G(300,224,.9,person('rd'))+C(200,168,18,'wh')+C(200,136,13,'wh')+C(194,134,2.5,'ey')+C(206,134,2.5,'ey')+Pa('M198 140 L210 142 L198 144Z','or')),
  thunder: svg(Rc(0,0,400,240,'dk')+G(150,70,1.3,cloud('gy'))+G(270,60,1.1,cloud('gy3'))+Pa('M200 90 L170 150 L196 150 L176 210 L236 128 L206 128 L226 90Z','ye')+[80,120,300,340].map(x=>L(`M${x} 110 L${x-8} 130`,3,'bll')).join('')),
  volcanoErupt: svg(Rc(0,0,400,240,'sky3')+Rc(0,220,400,20,'br2')+G(200,226,1,volcano())),
  glacierScene: svg(Rc(0,0,400,240,'sky')+wave(190,'bl')+G(200,196,1.2,glacier())+G(330,60,.8,sun(18))),
  desert: svg(Rc(0,0,400,240,'sky3')+Pa('M0 190 Q100 160 200 190 T400 180 L400 240 L0 240Z','ye3')+G(110,200,1,cactus())+G(320,60,1,sun(28))+G(270,196,.6,cactus())),
  ocean: svg(Rc(0,0,400,240,'sky')+wave(120,'bl2')+G(120,170,1.2,fish('or'))+G(260,200,1,fish('ye'))+G(300,150,.8,fish('pk'))+C(100,140,5,'wh2')+C(110,124,3,'wh2')+G(330,90,.7,ship())),
  lighthouseNight: svg(Rc(0,0,400,240,'dk')+wave(200,'bl2')+Pa('M220 112 L400 70 L400 150Z','beam')+G(220,206,1,lighthouse())+[40,90,150,320,360].map((x,i)=>G(x,30+i*12,.6,star())).join('')+G(80,60,.7,moon())),
  bees: svg(Rc(0,0,400,170,'sky')+Rc(0,170,400,70,'gr')+[80,150,230,300].map((x,i)=>G(x,206,1,flower(['pk','pu','or','pk'][i]))).join('')+G(130,110,1.2,bee())+G(260,90,1,bee())+L('M150 120 q20 -20 40 0 t40 -10',2,'gy2')),
  butterfly: svg(Rc(0,0,400,240,'sky')+G(110,170,1.4,caterpillar())+Pa('M190 120 L230 120 L222 112M230 120 L222 128',`ln k`)+G(300,110,2,bfly())+Rc(0,200,400,40,'gr')),
  owlNight: svg(Rc(0,0,400,240,'dk')+G(310,60,1,moon())+Pa('M0 170 Q120 150 240 168 L240 180 L0 180Z','br2')+G(140,168,1.3,owl())+[40,80,240,360].map((x,i)=>G(x,30+i*15,.6,star())).join('')),
  bearSleep: svg(Rc(0,0,400,240,'cave')+Pa('M0 240 L0 60 Q200 -20 400 60 L400 240Z','cave2')+G(210,200,1.3,bear(true))+T(270,90,18,'z z z','tx2','start')),
  octopus: svg(Rc(0,0,400,240,'bl2')+Pa('M0 200 Q100 186 200 200 T400 196 L400 240 L0 240Z','ye3')+G(130,206,1.1,octo('or'))+G(280,206,1.1,octo('ye3'))+T(280,110,13,'where is it? 👀','tw')),
  eclipse: svg(Rc(0,0,400,240,'dk')+G(200,110,1,C(0,0,62,'ye')+C(0,0,54,'dk2'))+[40,90,320,360,60,340].map((x,i)=>G(x,30+(i*41)%170,.6,star())).join('')),
  galaxySky: svg(Rc(0,0,400,240,'dk')+`<ellipse cx="200" cy="110" rx="150" ry="40" transform="rotate(-18 200 110)" class="glx"/>`+C(200,110,12,'wh2')+[30,70,120,260,300,350,180,330].map((x,i)=>G(x,20+(i*53)%200,.5+((i%3)*.2),star())).join('')+G(90,190,.7,planet('pu'))),
  rocketLaunch: svg(Rc(0,0,400,240,'dk')+G(200,180,1.1,rocket())+C(180,206,18,'gy')+C(220,210,20,'gy')+C(200,222,22,'gy3')+[50,110,300,350].map((x,i)=>G(x,40+i*20,.6,star())).join('')+G(330,180,.6,planet('or'))),
  telescopeNight: svg(Rc(0,0,400,240,'dk')+Rc(0,200,400,40,'gr2')+G(150,150,1,telescope())+G(290,80,.9,moon())+[60,220,340,370].map((x,i)=>G(x,30+i*12,.6,star())).join('')+G(250,212,.8,person('pu'))),
  microscopeLab: svg(Rc(0,0,400,240,'lab2')+G(200,208,1,desk(320))+G(150,200,1,microscope())+G(270,200,.8,dna())+Rc(300,96,60,50,'wh',4)+T(330,126,12,'H₂O','tk')),
  atomCard: svg(Rc(0,0,400,240,'lab2')+G(200,120,1.6,atom())),
  pyramids: svg(Rc(0,0,400,240,'sky3')+Rc(0,190,400,50,'ye3')+G(150,196,1.3,pyramid())+G(290,196,.9,pyramid())+G(340,50,.8,sun(20))+G(60,196,.5,cactus())),
  temple: svg(Rc(0,0,400,240,'sky')+Rc(0,206,400,34,'gy3')+Rc(70,196,260,12,'wh2',2)+[100,160,220,280].map(x=>G(x,196,.9,column())).join('')+Pa('M60 104 L200 60 L340 104Z','wh2')),
  castleHill: svg(Rc(0,0,400,240,'sky')+Pa('M0 200 Q200 140 400 200 L400 240 L0 240Z','gr')+G(200,180,1,castle())+G(330,50,.6,cloud())),
  oldScroll: svg(Rc(0,0,400,240,'p1')+G(200,130,2,scroll())+T(200,210,13,'anno 1443','tx2')),
  sailing: svg(Rc(0,0,400,240,'sky')+wave(170,'bl')+G(200,170,1.2,ship())+G(70,60,.8,cloud())+G(320,50,1,sun(20))),
  officeDesk: svg(Rc(0,0,400,240,'wall')+G(200,190,1,desk(320))+G(160,182,1,laptop())+G(260,182,1,mug())+G(310,182,.8,books())+G(70,100,1,calendar('15'))+G(200,220,1,person('bl',{arms:'desk'}))),
  printerJam: svg(Rc(0,0,400,240,'wall')+G(200,208,1,desk(300))+G(170,200,1.2,printer())+T(170,66,22,'ERROR','err')+G(300,220,.9,person('gn',{mood:'sad',sweat:true}))),
  chartUp: svg(Rc(0,0,400,240,'wall')+G(160,180,1.4,chart(true))+G(320,220,.9,person('or',{arms:'up'}))),
  chartDown: svg(Rc(0,0,400,240,'wall')+G(160,180,1.4,chart(false))+G(320,220,.9,person('bl',{mood:'sad'}))),
  commuteBus: svg(Rc(0,0,400,170,'sky')+Rc(0,170,400,70,'road')+Rc(0,198,400,4,'ye')+G(200,196,1.1,bus())+G(330,60,.8,sun(18))+G(70,60,.7,cloud())),
  coffeeMorning: svg(Rc(0,0,400,240,'p1')+G(200,196,1,desk(320))+G(140,188,1.6,mug())+G(250,170,1.2,clock(3))+G(320,188,.9,phone())),
  studyNight: svg(Rc(0,0,400,240,'dk')+Rc(260,30,100,80,'win2',6)+G(310,70,.5,moon())+G(200,208,1,desk(320))+G(120,200,1,books())+G(250,200,.9,mug())+G(190,226,1,person('pu',{arms:'desk',shut:true,zz:true}))),
  trophyWin: svg(Rc(0,0,400,240,'p2')+G(200,170,1.4,trophy())+[60,110,290,340].map((x,i)=>G(x,40+i*30,.9,star(8,['ye','pk','te','or'][i]))).join('')+G(320,226,.8,person('rd',{arms:'up'}))),
  moneySave: svg(Rc(0,0,400,240,'p1')+G(140,190,1.6,coins())+Pa('M240 180 Q240 120 290 120 Q340 120 340 180Z','pk')+C(326,140,3,'ey')+Rc(278,116,24,6,'k2',3)+Rc(250,178,14,14,'pk')+Rc(316,178,14,14,'pk')),
  calendarDeadline: svg(Rc(0,0,400,240,'wall')+G(140,170,1.6,calendar('31'))+L('M100 92 L180 152M180 92 L100 152',6,'rdl')+G(300,226,.9,person('gn',{mood:'wow',sweat:true}))),

  // ---- 밈 카드 ----
  memeExpect: two('EXPECTATION','REALITY',G(100,226,1,desk(170))+G(55,218,.9,books())+G(120,234,.9,person('bl',{arms:'up'}))+T(100,70,14,'8 hours ✨','tx'),G(300,226,1,desk(170))+G(352,218,.7,phone())+G(285,234,.9,person('bl',{mood:'flat',shut:true,zz:true}))+T(300,70,14,'scrolling...','tx')),
  memePlan: two('THE PLAN','WHAT HAPPENED',T(100,80,15,'☐ 50 words','tx')+T(100,108,15,'☐ 2 passages','tx')+T(100,136,15,'☐ 1 mock test','tx')+G(100,226,.7,person('gn',{arms:'up'})),T(300,90,15,'☑ 1 nap','tx')+T(300,118,15,'☑ 3 snacks','tx')+G(300,226,.7,person('gn',{shut:true}))),
  memeMorning: two('ME AT 9 AM','ME AT 9 PM',G(100,222,1,person('or',{arms:'up'}))+G(100,80,.8,sun(20)),G(300,222,1,person('or',{mood:'flat',shut:true,zz:true}))+G(300,80,.8,moon())),
  memeStarted: stack('how it started:','how it\'s going:',G(200,110,.9,person('te',{arms:'up'}))+T(300,70,15,'"just one episode"','tx'),G(150,232,.9,person('te',{mood:'wow',sweat:true}))+T(290,190,15,'episode 9 · 3:12 AM','tx')),
  memeBrain: stack('my brain at 2 AM:','me:',G(300,90,1.5,cloud('wh'))+T(300,90,12,'remember that','tk')+T(300,104,12,'thing in 2015?','tk')+G(120,104,.8,catLoaf('gy')),G(200,232,.9,person('pu',{mood:'wow'}))+T(300,190,14,'...why','tx')),
  memeNobody: stack('nobody:','me in the exam room:',T(200,76,14,'(complete silence)','tx2'),G(330,234,.9,person('bl',{mood:'wow',sweat:true}))+T(170,196,14,'*stomach growls*','tx')),
  memeCat: two('MY STUDY PLAN','MY CAT',G(100,226,1,desk(170))+G(100,218,.9,books())+G(100,188,.7,laptop()),G(300,226,1,desk(170))+G(300,218,.9,catLoaf('or'))+T(300,90,14,'"no."','tx')),
  memeWeekend: two('MONDAY','FRIDAY',G(100,222,1,person('gy3',{mood:'sad'}))+G(100,74,.8,cloud('gy')),G(300,222,1,person('ye',{arms:'up'}))+G(300,74,.8,sun(20))),
  memeVocab: stack('words I studied:','words on the test:',T(200,74,18,'cat · dog · happy','tx'),T(200,190,18,'obstreperous · pusillanimous','tx')),
  memeEmail: two('WHAT I WRITE','WHAT I MEAN',T(100,96,13,'"per my last','tx')+T(100,116,13,'email..."','tx')+G(100,226,.8,person('bl')),T(100+200,96,13,'"did you even','tx')+T(300,116,13,'read it??"','tx')+G(300,226,.8,person('rd',{mood:'flat'}))),
  memeCoffee: two('BEFORE COFFEE','AFTER COFFEE',G(100,222,1,person('gy',{mood:'flat',shut:true}))+G(100,96,1,mug()),G(300,222,1,person('or',{arms:'up',mood:'wow'}))+G(300,96,1,mug())+T(340,70,18,'⚡','tx')),
  memeScore: stack('me checking my score:','also me:',G(200,112,.9,phone())+T(300,70,14,'*one eye open*','tx'),G(150,232,.9,person('gn',{arms:'up'}))+T(290,190,15,'+60 points!! 🎉','tx'))
};

// 캡션에 새로 쓰인 단어
Object.assign(window.DICT,{"route":["명","노선, 경로, 항로"],"productive":["형","생산적인"],"veto":["동","거부하다 / 명 거부권"],"per my last email":["구","지난번 메일에서 말씀드렸듯이 (돌려서 짜증을 표현할 때도 씀)"],"deadline":["명","마감 기한"]});
Object.assign(window.PY_DICT,{"teeming":["형","~으로 가득한, 북적이는 (teeming with)"],"ambitious":["형","야심 찬, 의욕적인"]});
Object.assign(window.GRE_DICT,{"conjure":["동","(마음속에) 떠올리게 하다; 마술로 불러내다"]});
// [종류, 계정, 그림, "영문 캡션", "한국어", "그림 설명(대체 텍스트)"]
window.ART_POSTS=[
  ["c",24,"catNap","she found the one patch of sunlight and refuses to move ☀️🐈","햇볕 한 조각을 찾아내곤 꿈쩍도 안 한다 ☀️🐈","창가 햇살 아래 웅크려 자는 회색 고양이"],
  ["c",24,"catKeyboard","{brb|brb}, my cat is 'helping' me write my essay 🐈⌨️","잠깐만, 고양이가 에세이 쓰는 걸 '돕는' 중 🐈⌨️","노트북 키보드 위에 엎드린 주황색 고양이"],
  ["c",57,"catBox","bought her a $40 bed. she chose the cardboard box 📦","40달러짜리 침대를 사 줬다. 고양이는 상자를 골랐다 📦","골판지 상자 안에 들어가 앉은 고양이"],
  ["c",24,"catTreat","the word 'treat' {summons|summon} her from three rooms away 🐟","'간식'이라는 말이 방 세 개 너머의 고양이를 불러낸다 🐟","간식 봉지를 바라보며 깜짝 놀란 흰 고양이"],
  ["c",30,"dogWalk","morning walk 🐕 Biscuit is {eager|eager}, I am not ☕","아침 산책 🐕 비스킷은 신났고, 나는 아니다 ☕","공원에서 갈색 강아지를 산책시키는 사람"],
  ["c",27,"rainyWindow","rain, tea, and a {tranquil|tranquil} evening with a good book 🌧️📚","비, 차, 그리고 좋은 책과 함께하는 고요한 저녁 🌧️📚","빗방울 맺힌 창문 앞 책상 위의 머그컵과 책"],
  ["c",26,"sunnyPark","finally a sunny day. the park is {teeming|teeming} with people 🌼","드디어 맑은 날. 공원이 사람들로 북적인다 🌼","맑은 날 꽃과 나무가 있는 공원에서 두 팔을 든 사람"],
  ["c",26,"snowDay","first snow of the year ❄️ everything looks {serene|serene}","올해 첫눈 ❄️ 모든 게 고요해 보인다","눈 내리는 날 소나무와 눈사람, 목도리를 한 사람"],
  ["f",65,"thunder","Lightning heats the air so fast that it expands with a boom: that's thunder ⚡","번개는 공기를 순식간에 데워 팽창시키고, 그 굉음이 천둥이다 ⚡","먹구름 사이로 번개가 내리치는 밤하늘"],
  ["f",65,"volcanoErupt","When magma rises and pressure builds, a volcano can {erupt|erupt} 🌋","마그마가 올라오고 압력이 쌓이면 화산이 분출할 수 있다 🌋","연기와 용암을 뿜어내는 화산"],
  ["f",65,"glacierScene","A {glacier|glacier} carves valleys as it slowly moves downhill 🧊","빙하는 천천히 내려오며 계곡을 깎는다 🧊","바다 위에 떠 있는 하늘색 빙하"],
  ["f",66,"desert","Cacti survive {arid|arid} deserts by storing water in their stems 🌵","선인장은 줄기에 물을 저장해 건조한 사막에서 살아남는다 🌵","모래 언덕 위에 선 선인장과 뜨거운 해"],
  ["f",66,"ocean","{Marine|marine} life: most of Earth's living space is in the ocean 🐠","해양 생물: 지구 생물이 살 수 있는 공간 대부분은 바다에 있다 🐠","바닷속을 헤엄치는 물고기들과 수면 위의 배"],
  ["t",6,"lighthouseNight","Ferry service is suspended {until further notice|until further notice} due to high winds 🌊","강풍으로 여객선 운항이 추후 공지가 있을 때까지 중단됩니다 🌊","밤바다를 비추는 빨간 줄무늬 등대"],
  ["f",66,"bees","Bees {pollinate|pollinate} about a third of the food crops we eat 🐝🌸","벌은 우리가 먹는 식량 작물의 약 3분의 1을 수분시킨다 🐝🌸","꽃밭 위를 날아다니는 벌 두 마리"],
  ["f",66,"butterfly","{Metamorphosis|metamorphosis}: caterpillar ➡️ chrysalis ➡️ butterfly 🦋","변태: 애벌레 ➡️ 번데기 ➡️ 나비 🦋","초록 애벌레가 화살표를 따라 보라색 나비로 변하는 그림"],
  ["f",66,"owlNight","Owls are {nocturnal|nocturnal}: they hunt at night with super-sharp hearing 🦉","올빼미는 야행성이라 아주 예민한 청각으로 밤에 사냥한다 🦉","달밤에 나뭇가지에 앉은 갈색 올빼미"],
  ["f",66,"bearSleep","Bears {hibernate|hibernate}, living off stored fat all winter 🐻💤","곰은 겨울잠을 자며 겨우내 저장한 지방으로 버틴다 🐻💤","동굴 안에서 눈을 감고 자는 곰"],
  ["f",66,"octopus","{Camouflage|camouflage} master: an octopus can match the color of sand in a second 🐙","위장의 달인: 문어는 1초 만에 모래 색과 똑같아질 수 있다 🐙","모래 바닥에서 하나는 주황색, 하나는 모래색으로 위장한 문어 두 마리"],
  ["f",65,"eclipse","During a total solar {eclipse|eclipse}, the Moon covers the Sun completely 🌑☀️","개기 일식 때는 달이 태양을 완전히 가린다 🌑☀️","검은 달이 태양을 가려 테두리만 빛나는 일식"],
  ["f",65,"galaxySky","Our {galaxy|galaxy} is about 100,000 light-years across 🌌","우리 은하의 지름은 약 10만 광년이다 🌌","별들이 흩어진 밤하늘을 가로지르는 은하와 고리 있는 행성"],
  ["c",21,"rocketLaunch","my motivation after one cup of coffee 🚀 (lasts 20 minutes)","커피 한 잔 마신 뒤의 내 의욕 🚀 (20분 지속)","별이 빛나는 밤하늘로 연기를 뿜으며 발사되는 로켓"],
  ["f",65,"telescopeNight","Galileo pointed a {telescope|telescope} at the sky and found four moons of Jupiter 🔭","갈릴레오는 망원경으로 하늘을 보다가 목성의 위성 네 개를 발견했다 🔭","달밤에 망원경 옆에 서 있는 사람"],
  ["f",66,"microscopeLab","Under a {microscope|microscope}, a drop of pond water is full of tiny life 🔬","현미경으로 보면 연못물 한 방울도 작은 생물로 가득하다 🔬","실험실 책상 위의 현미경과 DNA 모형, 물병"],
  ["f",65,"atomCard","An atom is mostly empty space; the {nucleus|nucleus} is tiny but holds almost all the mass ⚛️","원자는 대부분 빈 공간이다. 핵은 아주 작지만 질량 거의 전부를 가진다 ⚛️","가운데 핵과 세 개의 궤도를 도는 전자로 그린 원자 모형"],
  ["g",80,"pyramids","Egyptian workers built the Great Pyramid for a {pharaoh|pharaoh} about 4,500 years ago 🏜️","이집트 노동자들은 약 4,500년 전 파라오를 위해 대피라미드를 지었다 🏜️","사막 위에 선 크고 작은 피라미드 두 개"],
  ["g",80,"temple","Greek temples used rows of columns, a style copied for {antiquity|antiquity} and beyond 🏛️","그리스 신전은 기둥을 줄지어 세웠고, 이 양식은 고대 이후에도 계속 모방되었다 🏛️","네 개의 흰 기둥과 삼각 지붕이 있는 그리스 신전"],
  ["g",80,"castleHill","{Medieval|medieval} castles were built on hills to see enemies coming 🏰","중세 성은 적이 오는 것을 보려고 언덕 위에 지었다 🏰","초록 언덕 위에 선 빨간 지붕 탑이 있는 성"],
  ["p",80,"oldScroll","Old documents help historians {decipher|decipher} how people lived 📜","옛 문서는 역사가들이 사람들의 삶을 해독하는 데 도움이 된다 📜","글씨가 적힌 오래된 두루마리"],
  ["f",67,"sailing","Trade winds helped sailing ships cross the ocean on a regular {route|route} ⛵","무역풍 덕분에 범선들이 정해진 항로로 바다를 건널 수 있었다 ⛵","파도 위를 항해하는 돛단배"],
  ["t",10,"officeDesk","new desk setup 💻 ready to be {productive|productive} (for at least an hour)","새 책상 세팅 💻 생산적일 준비 완료 (적어도 한 시간은)","노트북, 머그컵, 책, 달력이 놓인 사무실 책상과 일하는 사람"],
  ["t",22,"printerJam","the printer {broke down|break down} 5 minutes before the client meeting 🖨️💀","고객 회의 5분 전에 프린터가 고장 났다 🖨️💀","ERROR가 뜬 프린터 앞에서 땀 흘리는 사람"],
  ["t",9,"chartUp","Online sales {skyrocketed|skyrocket} 40% this quarter 📈","이번 분기 온라인 매출이 40% 급등했다 📈","오르는 그래프와 두 팔을 든 사람"],
  ["t",9,"chartDown","Profits fell as costs {fluctuated|fluctuate} 📉","비용이 오르내리며 이익이 줄었다 📉","내려가는 그래프 옆에서 시무룩한 사람"],
  ["t",10,"commuteBus","my daily {commute|commute}: 50 minutes, one bus, zero seats 🚌","내 매일 출퇴근: 50분, 버스 한 대, 자리 0개 🚌","도로 위를 달리는 노란 버스"],
  ["c",22,"coffeeMorning","9:00 AM. coffee is not optional, it's {indispensable|indispensable} ☕","오전 9시. 커피는 선택이 아니라 필수다 ☕","책상 위의 큰 머그컵, 시계, 휴대폰"],
  ["c",36,"studyNight","{diligent|diligent} until 1 AM. then this happened 😴📚","새벽 1시까지 성실했다. 그러다 이렇게 됐다 😴📚","밤에 책상에 앉아 책 앞에서 졸고 있는 사람"],
  ["c",41,"trophyWin","passed the mock test!! all that {perseverance|persevere}... I mean, all that work paid off 🏆","모의고사 통과!! 그 모든 인내가... 아니 노력이 보상받았다 🏆","별이 빛나는 가운데 금색 트로피와 두 팔을 든 사람"],
  ["t",1,"moneySave","Tip: {set aside|set aside} a small amount every payday 🐷💰","팁: 월급날마다 소액을 따로 떼어 두자 🐷💰","쌓인 동전과 분홍 돼지 저금통"],
  ["t",8,"calendarDeadline","Reminder: the report is due on the 31st. Please {meet the deadline|meet the deadline} 📅","알림: 보고서는 31일 마감입니다. 기한을 지켜 주세요 📅","31일에 엑스 표시가 된 달력과 놀란 사람"],
  // 밈 카드
  ["h",56,"memeExpect","weekend study plan: {ambitious|ambitious}. weekend study reality: 📱","주말 공부 계획: 야심 참. 주말 공부 현실: 📱","밈: 왼쪽 '기대'는 책 앞에서 신난 사람, 오른쪽 '현실'은 휴대폰 앞에서 조는 사람"],
  ["h",56,"memePlan","I had a plan. the plan had other ideas 😅","계획이 있었다. 계획은 생각이 달랐다 😅","밈: 왼쪽은 단어 50개·지문 2개·모의고사 1회 할 일 목록, 오른쪽은 낮잠 1번·간식 3개 완료"],
  ["h",21,"memeMorning","{ebullient|ebullient} at 9 AM, {lethargic|lethargic} at 9 PM. every single day","아침 9시엔 넘치는 열정, 밤 9시엔 무기력. 매일 똑같다","밈: 왼쪽은 아침 해 아래 신난 사람, 오른쪽은 밤에 조는 같은 사람"],
  ["h",21,"memeStarted","'just one episode' is the most {fallacious|fallacious} sentence in English 📺","'딱 한 화만'은 영어에서 가장 그릇된 문장이다 📺","밈: 위는 '딱 한 화만'이라며 웃는 사람, 아래는 새벽 3시 12분 9화째 놀란 사람"],
  ["h",56,"memeBrain","my brain {conjures|conjure} every embarrassing moment right before sleep 🧠💭","내 뇌는 잠들기 직전에 모든 창피한 순간을 불러낸다 🧠💭","밈: 위는 새벽 2시 '2015년의 그 일 기억나?'라고 말하는 뇌, 아래는 당황한 사람"],
  ["h",56,"memeNobody","the exam room is silent. my stomach: {rumble|rumble} 😳","시험장은 조용하다. 내 배: 꾸르륵 😳","밈: 위는 '아무도 없음, 완전한 정적', 아래는 시험장에서 배가 울려 당황한 사람"],
  ["h",57,"memeCat","study cat report: my plans have been {vetoed|veto} 🐈","공부 고양이 보고: 내 계획이 거부당했다 🐈","밈: 왼쪽은 책과 노트북이 놓인 책상, 오른쪽은 책상 위를 차지한 고양이"],
  ["h",22,"memeWeekend","Monday me vs Friday me: a study in {metamorphosis|metamorphosis} 🦋","월요일의 나 vs 금요일의 나: 변태 연구 🦋","밈: 왼쪽은 먹구름 아래 시무룩한 월요일, 오른쪽은 해 아래 신난 금요일"],
  ["h",40,"memeVocab","I memorized 'cat'. the test asked for '{obstreperous|obstreperous}' 😩","나는 'cat'을 외웠다. 시험은 'obstreperous'를 물었다 😩","밈: 위는 공부한 단어 cat·dog·happy, 아래는 시험에 나온 단어 obstreperous·pusillanimous"],
  ["h",22,"memeEmail","office English decoded 📧 '{per my last email|per my last email}' = please read your inbox","직장 영어 해독 📧 'per my last email' = 메일함 좀 읽으세요","밈: 왼쪽 '내가 쓰는 말'은 per my last email, 오른쪽 '진짜 뜻'은 읽긴 했어요?"],
  ["h",22,"memeCoffee","coffee: the most effective {catalyst|catalyst} known to humankind ☕⚡","커피: 인류에게 알려진 가장 효과적인 촉매 ☕⚡","밈: 왼쪽은 커피 전 무표정한 사람, 오른쪽은 커피 후 번개처럼 신난 사람"],
  ["h",38,"memeScore","checked my TOEIC score with one eye closed. {phew|phew} 😮‍💨🎉","토익 점수를 한쪽 눈 감고 확인했다. 휴 😮‍💨🎉","밈: 위는 휴대폰을 한쪽 눈으로 보는 모습, 아래는 60점 올라 기뻐하는 사람"]
];

// 그림 퀴즈: [그림, 정답 단어]
window.PIC_QUIZ=[
  ["volcanoErupt","erupt"],["glacierScene","glacier"],["bees","pollinate"],["butterfly","metamorphosis"],["owlNight","nocturnal"],
  ["bearSleep","hibernate"],["octopus","camouflage"],["eclipse","eclipse"],["telescopeNight","telescope"],["microscopeLab","microscope"],
  ["desert","arid"],["pyramids","pharaoh"],["castleHill","medieval"],["chartUp","skyrocket"],["chartDown","plummet"],
  ["printerJam","malfunction"],["calendarDeadline","deadline"],["moneySave","frugal"],["studyNight","diligent"],["trophyWin","triumph"],
  ["commuteBus","commute"],["catNap","doze"],["rainyWindow","precipitation"],["galaxySky","galaxy"],["ocean","marine"]
];
})();
