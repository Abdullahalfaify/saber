/* شعار سابر المتحرك: <saber-logo></saber-logo>
   mode="once"  يعرض حركة البداية مرة واحدة ثم يثبت (الشريط العلوي)
   بدونها       يعرض حركة البداية ثم تستمر حركة هادئة (شاشة الدخول)
   يثبت دون حركة لمن فعّل «تقليل الحركة» في جهازه، ويتوقف حين لا يكون ظاهرًا. */
(function(){
"use strict";
if(!window.customElements || customElements.get("saber-logo")) return;
const NS='http://www.w3.org/2000/svg'; let seq=0, T0=null; // T0 مشترك: لا تُعاد البداية عند إعادة رسم الشاشة
function build(S,K){
const lg=(id,x1,y1,x2,y2,...st)=>`<linearGradient id="${K}${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
// ---------- data
const G='#5fd3a0',B='#2f6b8c';
const PX=[[1155,70,83,80,G],[1058,132,62,54,'#2a6283'],[1060,209,75,62,'#27607f'],[1167,193,61,55,G],[1135,288,59,54,'#2c6a8c'],[998,295,58,52,'#5fe0ae'],[937,347,62,53,'#5fe0ae'],
 [55,843,67,59,G],[167,817,64,55,B],[118,912,65,57,B],[38,958,65,57,G],[68,1034,60,54,G]];
const ROWS=[[248,[632,709,785,863],522,570,2,30,22],[307,[594,677,759,841],487,536,0,31,22],[367,[553,638,723,809],446,495,3,32,23.5],[431,[516,603,690,777],403,455,1,34,25]];
const L=['M-9,9 L0,-10 L9,9 M-5.5,3 H5.5','M-7,-10 V9 H2 Q9,9 9,4 Q9,-1 2,-1 H-7 M2,-1 Q8,-1 8,-5.5 Q8,-10 2,-10 H-7','M8,-6 Q4,-10 0,-10 Q-9,-10 -9,-.5 Q-9,9 0,9 Q4,9 8,5','M-8,-10 V9 H-1 Q9,9 9,-.5 Q9,-10 -1,-10 Z'];
const BARS=[[488,49,748],[557,45,713],[625,45,680],[692,46,643]];
const N=[[713,1003],[648,964],[783,964],[575,1003],[858,1003],[645,1038],[780,1038],[537,1069],[861,1067]];
const ED=[[0,1],[0,2],[0,5],[0,6],[1,3],[2,4],[3,5],[4,6],[3,7],[4,8],[5,7],[6,8]];
const seg=(i)=>{const a0=(i*45-90+2.2)*Math.PI/180,a1=(i*45-45-2.2)*Math.PI/180,p=(r,q,a)=>`${877+r*Math.cos(a)},${729+q*Math.sin(a)}`;
 return `M${p(88,77,a0)} A88,77 0 0 1 ${p(88,77,a1)} L${p(51,45,a1)} A51,45 0 0 0 ${p(51,45,a0)} Z`};
const brain=['M706,1078 V945 C700,905 635,905 622,941 C588,934 558,958 563,985 C528,994 516,1022 525,1042 C498,1056 503,1083 540,1083 H612 Q650,1083 650,1112',
 'M721,1078 V945 C727,905 792,905 805,941 C839,934 869,958 864,985 C899,994 911,1022 902,1042 C921,1058 912,1080 878,1080 H790 Q728,1083 728,1112',
 'M645,1038 L676,1056 Q686,1062 686,1078 V1122','M780,1038 L721,1078'];
const W1='M1216,1358 V1520 C1216,1585 1170,1625 1095,1625 C1050,1625 1015,1612 997,1587 C975,1612 950,1625 910,1625 C870,1625 840,1612 822,1587 C800,1612 775,1623 740,1623 H650 C585,1623 543,1580 543,1515 V1306 Q543,1300 550,1298 L656,1275 V1500 Q656,1531 687,1531 H721 Q752,1531 752,1500 V1430 Q752,1424 760,1421 L866,1398 V1505 Q866,1531 892,1531 Q919,1531 919,1505 V1430 Q919,1424 927,1421 L1033,1398 V1500 Q1033,1531 1065,1531 Q1097,1531 1097,1500 V1392 Q1097,1386 1105,1384 L1216,1358Z';
const W2='M518,1375 V1500 C518,1575 475,1617 400,1617 H285 C265,1700 180,1740 65,1740 V1633 H110 C160,1633 185,1605 185,1550 V1415 Q185,1409 193,1406 L298,1382 V1531 H375 Q406,1531 406,1500 V1410 Q406,1404 414,1401 L518,1375Z';
const UND=['M505,1655 H906 L865,1727 H463Z','M940,1655 H1002 L960,1727 H898Z','M1025,1655 H1085 L1045,1727 H982Z','M1110,1655 H1170 L1130,1727 H1068Z'];
const TOP='M490,178 H1015 Q1032,178 1032,195 V210 Q1032,226 1015,232 L1000,265 H1092 V390 C1092,460 1030,495 940,495 H640 C520,560 200,560 90,655 C55,560 80,450 180,390 L430,200 Q460,178 490,178Z';
const MID='M90,655 C180,592 300,580 400,570 C470,586 520,593 570,593 C900,580 1088,680 1088,835 L560,830 C300,825 150,770 90,655Z';
const CRE='M570,595 C720,580 870,588 980,640 C1110,702 1188,790 1188,890 C1188,960 1150,1020 1087,1070 V835 C1085,740 1000,660 870,620 C780,598 680,602 570,595Z';
const LOW='M222,900 C500,890 900,885 1088,835 V1070 C1010,1150 900,1205 800,1230 H190 L155,1215 V998 H222Z';
// ---------- markup
S.innerHTML=`<defs>
${lg('gT',90,560,1092,330,[0,'#63dcc0'],[.13,'#46a8a3'],[.3,'#17466b'],[.5,'#0b2650'],[.75,'#143a70'],[1,'#235a97'])}
${lg('gM',110,700,620,700,[0,'#1f5796'],[.2,'#235c99'],[.55,'#0e2c58'],[1,'#0a1f45'])}
${lg('gC',800,590,1120,1070,[0,'#5fdcc0'],[.55,'#58c4b9'],[1,'#235f8e'])}
${lg('gL',155,1050,1130,1010,[0,'#3a8a9c'],[.2,'#1c5275'],[.42,'#0b2650'],[.72,'#0c2752'],[.93,'#1c4c85'],[1,'#17427a'])}
${lg('gLs',600,1240,600,1000,[0,'#081c40'],[1,'#081c4000'])}
${lg('p1',540,220,900,480,[0,'#fff'],[.6,'#f1f3f9'],[1,'#e4e8f2'])}
${lg('p2',540,1140,1000,880,[0,'#fff'],[.6,'#f1f3f9'],[1,'#d3dbe8'])}
${lg('q1',300,430,384,486,[0,'#fff'],[.14,'#f2fcf9'],[.42,'#8fdccd'],[.8,'#3fa79f'],[1,'#37999a'])}
${lg('q2',182,512,262,565,[0,'#fff'],[.14,'#f2fcf9'],[.42,'#8fdccd'],[.8,'#3fa79f'],[1,'#37999a'])}
${lg('q3',314,1080,398,1136,[0,'#fff'],[.14,'#f2fcf9'],[.42,'#8fdccd'],[.8,'#3fa79f'],[1,'#37999a'])}
${lg('q4',222,1115,302,1168,[0,'#fff'],[.14,'#f2fcf9'],[.42,'#8fdccd'],[.8,'#3fa79f'],[1,'#37999a'])}
${lg('gb',0,643,0,797,[0,'#5fe39b'],[1,'#4fa9a6'])}
${lg('gu',463,0,906,0,[0,'#5fd6b8'],[.6,'#4fae9f'],[1,'#3a8886'])}
${lg('gs',0,0,220,60,[0,'#5fdcb000'],[.5,'#5fdcb0cc'],[1,'#5fdcb000'])}
<radialGradient id="${K}gn"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#d6fff0"/><stop offset=".6" stop-color="#4fe0ac"/><stop offset="1" stop-color="#4fe0ac00"/></radialGradient>
<filter id="${K}ps" x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur stdDeviation="12"/></filter>
<clipPath id="${K}cT"><rect id="${K}rT" y="100" height="620"/></clipPath><clipPath id="${K}cM"><rect id="${K}rM" x="60" y="500" height="400"/></clipPath>
<clipPath id="${K}cC"><rect id="${K}rC" x="540" y="560" width="700"/></clipPath><clipPath id="${K}cL"><rect id="${K}rL" y="800" height="500"/></clipPath>
<clipPath id="${K}cW1"><rect id="${K}rW1" y="1200" height="600"/></clipPath><clipPath id="${K}cW2"><rect id="${K}rW2" y="1200" height="600"/></clipPath>
<clipPath id="${K}cU"><rect id="${K}rU" x="440" y="1640" height="110"/></clipPath>
<clipPath id="${K}cS"><path d="${W1}"/><path d="${W2}"/><ellipse cx="377" cy="1681" rx="63" ry="54"/></clipPath>
<clipPath id="${K}cPT"><path d="${TOP}"/><path d="M0,100H1010V660H0Z"/></clipPath>
</defs>
<g id="${K}all">
<g clip-path="url(#${K}cL)"><path d="${LOW}" fill="url(#${K}gL)"/><path d="${LOW}" fill="url(#${K}gLs)"/></g>
<g clip-path="url(#${K}cM)"><path d="${MID}" fill="url(#${K}gM)"/></g>
<g clip-path="url(#${K}cC)"><path d="${CRE}" fill="url(#${K}gC)"/></g>
<g clip-path="url(#${K}cT)"><path d="${TOP}" fill="url(#${K}gT)"/><path d="M90,655 C130,600 250,585 420,560 C300,570 160,580 104,622Z" fill="#f4fffb"/></g>
<g id="${K}t2"><path d="M130,588 L232,435 Q243,418 262,418 H330 L560,497 H610 Q400,562 130,588Z" fill="url(#${K}q2)"/></g>
<g id="${K}t1"><path d="M230,537 L372,322 Q383,305 402,305 H520 L650,488 Q440,527 230,537Z" fill="url(#${K}q1)"/></g>
<g id="${K}t0"><path d="M540,215 H1000 L840,470 Q822,497 795,497 H332Z" fill="#06183a" opacity=".55" filter="url(#${K}ps)"/><path d="M540,207 H1000 L842,455 Q824,482 795,482 L332,487 L498,232 Q514,207 540,207Z" fill="url(#${K}p1)"/><g id="${K}bub"></g></g>
<g id="${K}stats"></g>
<g id="${K}l2"><path d="M165,1222 Q175,1249 215,1249 Q520,1225 720,1165 L300,1150Z" fill="#4fb3aa"/><path d="M160,1205 L278,1026 Q290,1008 310,1008 H400 L640,1150 L700,1166 Q480,1212 190,1232 Q148,1232 160,1205Z" fill="url(#${K}q4)"/></g>
<g id="${K}l1"><path d="M243,1190 L385,970 Q397,952 416,952 H540 L660,1140 L640,1160 Q440,1185 243,1190Z" fill="url(#${K}q3)"/></g>
<g id="${K}l0"><path d="M540,910 L1042,885 L880,1135 Q862,1168 830,1168 H336Z" fill="#06183a" opacity=".55" filter="url(#${K}ps)"/><path d="M540,902 Q850,900 1042,875 L882,1122 Q862,1153 830,1153 H336 L498,926 Q514,903 540,902Z" fill="url(#${K}p2)"/><g id="${K}br"></g></g>
<g id="${K}px"></g>
<g id="${K}w1" clip-path="url(#${K}cW1)"><path d="${W1}" fill="#fcfcfd"/></g><g id="${K}w2" clip-path="url(#${K}cW2)"><path d="${W2}" fill="#fcfcfd"/></g>
<ellipse id="${K}dot" cx="377" cy="1681" rx="63" ry="54" fill="#fcfcfd"/>
<g clip-path="url(#${K}cS)"><g id="${K}sheen"><rect x="0" y="1200" width="220" height="600" fill="url(#${K}gs)" transform="skewX(-25)"/></g></g>
<g clip-path="url(#${K}cU)"><path d="${UND[0]}" fill="url(#${K}gu)"/></g>
${UND.slice(1).map((d,i)=>`<path id="${K}u${i}" d="${d}" fill="#4fae9f"/>`).join('')}
</g>`;
const $=i=>S.querySelector('#'+K+i);
const add=(p,t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e};
const dash=[],bub=[];
ROWS.forEach(([y,xs,x0,x1,f,rx,ry],r)=>{dash.push(add($('bub'),'path',{d:`M${x0},${y+4} H${x1}`,stroke:'#93a9c4','stroke-width':11,pathLength:1,'stroke-dasharray':'1 1'}));
 xs.forEach((x,c)=>{const g=add($('bub'),'g',{});add(g,'ellipse',{rx,ry,fill:'#fafbfe',stroke:'#1d2b4f','stroke-width':4.5});
 const fl=c===f?add(g,'ellipse',{rx:rx-1,ry:ry-1,fill:'#3fcf92'}):null;
 add(g,'path',{d:L[c],fill:'none',stroke:'#1d2b4f','stroke-width':4,'stroke-linejoin':'round',transform:'scale(1.05,.92) skewX(-8)'});bub.push({g,fl,x,y,r,c})})});
const lines=[[665,208],[700,141],[738,89]].map(([y,w])=>({w,e:add($('stats'),'rect',{x:359,y:y-7,height:14,fill:'#4c97e0'})}));
const bars=BARS.map(([x,w,y])=>({y,e:add($('stats'),'rect',{x,width:w,fill:`url(#${K}gb)`})}));
const don=add($('stats'),'g',{}),segs=[...Array(8)].map((_,i)=>add(don,'path',{d:seg(i),fill:i<4?['#5cc58d','#56bd86','#4fb27e','#4aa877'][i]:['#4fae9f','#55b7ab','#5cc3b8','#66cfc3'][i-4]}));
const strokes=brain.map(d=>add($('br'),'path',{d,fill:'none',stroke:'#1f8a80','stroke-width':8,'stroke-linecap':'round','stroke-linejoin':'round',pathLength:1,'stroke-dasharray':'1 1.1'}));
const edges=ED.map(([a,b])=>add($('br'),'path',{d:`M${N[a]} L${N[b]}`,stroke:'#2aa38f','stroke-width':5.5,pathLength:1,'stroke-dasharray':'1 1.1'}));
const tips=[[650,1122],[686,1132],[728,1122]].map(([x,y])=>({x,y,e:add($('br'),'ellipse',{rx:11,ry:9,fill:'#f4f8fb',stroke:'#1f8a80','stroke-width':7})}));
const sig=ED.map(()=>add($('br'),'circle',{r:8,fill:'#19d99b'}));
const nodes=N.map(([x,y])=>({x,y,e:add($('br'),'circle',{r:23,fill:`url(#${K}gn)`})}));
const px=PX.map(([x,y,w,h,f])=>({x:x+w/2,y:y+h/2,e:add($('px'),'rect',{x:-w/2,y:-h/2,width:w,height:h,rx:7,fill:f})}));
// ---------- timeline
const DUR=8.5,cl=x=>x<0?0:x>1?1:x,P=(t,a,d)=>cl((t-a)/d),out=x=>1-(1-x)**3,io=x=>x<.5?4*x**3:1-(2-2*x)**3/2,
 back=x=>x<=0?0:x>=1?1:1+2.5*(x-1)**3+1.5*(x-1)**2,sin=Math.sin,TAU=Math.PI*2;
const at=(e,o)=>{for(const k in o)e.setAttribute(k,o[k])};
const sc=(e,x,y,s,sy=s,r=0)=>e.setAttribute('transform',`translate(${x} ${y}) rotate(${r}) scale(${Math.max(s,.0001)} ${Math.max(sy,.0001)})`);
const strk=(e,p)=>at(e,{'stroke-dashoffset':1-p,opacity:p<=0?0:1});
function draw(t){
 const idle=io(P(t,4.6,.6))*(1-io(P(t,7.4,.6))),T=t-4.6;
 // ribbon travels along the S: top, middle, crescent, bottom
 let p=io(P(t,.5,.6)),w=1080*p;at($('rT'),{x:1120-w,width:w});
 at($('rM'),{width:1060*io(P(t,.95,.55))});at($('rC'),{height:540*io(P(t,1.25,.5))});
 w=1080*io(P(t,1.55,.55));at($('rL'),{x:1210-w,width:w});
 // sheets
 [['t0',1.0,0],['t1',1.2,1],['t2',1.35,2],['l0',1.9,0],['l1',2.1,1],['l2',2.25,2]].forEach(([id,a,k])=>{const q=out(P(t,a,.55)),b=idle*sin(T*TAU/1.4-k*.6)*(k?7*k:0);
  const dx=(k?170:210)*(1-q)-b*.9,dy=(k?-95*k:-60)*(1-q)+b*.35;at($(id),{transform:`translate(${dx} ${dy})`,opacity:cl(q*2.2)})});
 dash.forEach((e,r)=>strk(e,out(P(t,1.45+r*.1,.25))));
 bub.forEach(({g,fl,x,y,r,c})=>{const pl=fl?idle*.16*Math.max(0,sin(T*TAU/1.4-r*1.1)):0;sc(g,x,y,back(P(t,1.5+r*.1+c*.06,.35))*(1+pl));if(fl)sc(fl,0,0,back(P(t,2.3+r*.14,.35)))});
 lines.forEach(({w,e},i)=>at(e,{width:w*out(P(t,1.6+i*.12,.45))*(1-idle*.22*(.5-.5*Math.cos(T*TAU/1.4-i*.5)))}));
 bars.forEach(({y,e},i)=>{const h=(797-y)*back(P(t,1.75+i*.12,.5))*(1-idle*.3*(.5-.5*Math.cos(T*TAU/1.4-i*.8)));at(e,{y:797-h,height:Math.max(h,0)})});
 segs.forEach((e,i)=>at(e,{opacity:P(t,1.9+i*.07,.15)}));
 const rot=-90*(1-out(P(t,1.9,.9)))+360*io(P(t,4.8,2.6));
 don.setAttribute('transform',`translate(877 729) scale(1 .875) rotate(${rot}) scale(1 1.142857) translate(-877 -729)`);
 strokes.forEach((e,i)=>strk(e,io(P(t,2.45+(i>1?.5:0),i>1?.35:.8))));
 edges.forEach((e,i)=>strk(e,out(P(t,2.85+i*.045,.3))));
 tips.forEach(({x,y,e},i)=>sc(e,x,y,back(P(t,3.2+i*.08,.3))));
 nodes.forEach(({x,y,e},i)=>sc(e,x,y,back(P(t,2.75+i*.06,.35))*(1+idle*.4*Math.max(0,sin(T*TAU/1.4-Math.hypot(x-713,y-1003)/70)))));
 sig.forEach((e,i)=>{const [a,b]=ED[i],f=((T/1.1+i*.17)%1+1)%1;at(e,{cx:N[a][0]+(N[b][0]-N[a][0])*f,cy:N[a][1]+(N[b][1]-N[a][1])*f,opacity:idle*sin(f*Math.PI)})});
 px.forEach(({x,y,e},i)=>{const R=i<7,q=P(t,(R?1.1:2.05)+(R?6-i:(i-7))*.09,.6),k=out(q),ox=R?960:230,oy=R?390:1000;
  const fx=idle*14*sin(T*TAU/1.4+i*1.7)*(R?1:-1),fy=-idle*20*sin(T*TAU/1.4+i*1.1);
  sc(e,ox+(x-ox)*k+fx,oy+(y-oy)*k+fy,back(q),back(q),(1-k)*(R?160:-160))});
 // word, right to left
 p=io(P(t,3.0,.7));w=720*p;at($('rW1'),{x:1240-w,width:w});at($('w1'),{transform:`translate(${50*(1-out(p))} 0)`});
 p=io(P(t,3.45,.55));w=500*p;at($('rW2'),{x:535-w,width:w});at($('w2'),{transform:`translate(${50*(1-out(p))} 0)`});
 const f=P(t,3.85,.6),n=f<.45?-.8*(1-f/.45)**2:f<.8?.05*(1-((f-.625)/.175)**2):0,sq=f>.45&&f<.62?.18*sin((f-.45)/.17*Math.PI):0;
 at($('dot'),{opacity:cl(f*8),transform:`translate(377 ${1735-300*n}) scale(${1+sq} ${1-sq}) translate(-377 -1735)`});
 at($('rU'),{width:480*io(P(t,4.0,.45))});
 [0,1,2].forEach(i=>{const q=P(t,4.3+i*.1,.3);at($('u'+i),{opacity:cl(q*3)*(1-idle*.65*Math.max(0,sin(T*TAU/1.4-i*.9))),transform:`translate(${-60*(1-back(q))} 0)`})});
 p=P(t,5.1,1.3);at($('sheen'),{transform:`translate(${2050-1900*io(p)} 0)`,opacity:p>0&&p<1?1:0});
}
return draw;
}
const INTRO=4.6, END=8.5;
customElements.define("saber-logo", class extends HTMLElement{
  connectedCallback(){
    const once=this.getAttribute("mode")==="once";
    if(!this._draw){
      this.style.cssText="display:block;width:100%;height:100%";
      this.setAttribute("role","img"); this.setAttribute("aria-label","شعار سابر");
      const S=document.createElementNS(NS,"svg");
      S.setAttribute("viewBox", once?"-262 5 1800 1800":"-142 0 1560 1810");
      S.setAttribute("aria-hidden","true"); S.setAttribute("direction","ltr");
      S.style.cssText="width:100%;height:100%;display:block";
      this.appendChild(S); this._draw=build(S,"sbl"+(++seq)+"_");
    }
    const draw=this._draw;
    if(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches){ draw(END); return; }
    let vis=true, last=-1;
    if(window.IntersectionObserver){ this._io=new IntersectionObserver(es=>{ vis=es[es.length-1].isIntersecting; }); this._io.observe(this); }
    const step=now=>{
      if(T0===null) T0=now;
      let t=Math.max(0,(now-T0)/1000);
      if(once && t>=INTRO){ draw(END); return; }
      this._raf=requestAnimationFrame(step);
      if(t>=INTRO){ if(!vis || now-last<32) return; t=INTRO+(t-INTRO)%(END-INTRO); } // 30 لقطة في الثانية بعد البداية
      last=now; draw(t);
    };
    draw(T0===null?0:END); this._raf=requestAnimationFrame(step);
  }
  disconnectedCallback(){ cancelAnimationFrame(this._raf); if(this._io) this._io.disconnect(); }
});
})();
