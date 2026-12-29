// Chibi 3D • Motion 2.0. One absolute clock for preview and parallel workers.
const Motion20=(()=>{
 const rules=[
  ['paper',/xé (?:lấy )?(?:(?:một |1 )?nửa|(?:tờ |khăn )?giấy)/gu],
  ['wash',/(?:nhúng|giặt|vò) (?:chiếc |cái )?áo/gu],
  ['tooth',/(?:đánh|chải) răng/gu],
  ['remote',/(?:bật|chỉnh|mở) (?:máy lạnh|điều h[oò]a)/gu],
  ['spray',/xịt (?:thơm phòng|phòng|khử mùi)/gu],
  ['shoe',/(?:cọ|chà|chải|lau) (?:đôi |chiếc )?giày/gu]
 ];
 function plan(tl,lines,mode){
  for(const l of lines){
   const {x,v,d,ci}=l,c=tl.canh[ci],end=v+d;
   if(c.hai||c.sut15||!x.hien)continue;
   const text=x.hien.toLowerCase(),hits=[];
   if(x.k==='ke')for(const [key,rx] of rules)for(const m of text.matchAll(rx)){
    if(!phuDinh15(text.slice(0,m.index)))hits.push({key,i:m.index,at:mocTu15(text,m.index,l)});
   }
   hits.sort((a,b)=>a.i-b.i);
   const style=mode==='auto'?(/giật mình|hết hồn|sốc|cười|trời ơi|ủa|[!?]/.test(text)?'comedy':
    hits.length||/vội|nhanh|bỗng|lập tức/.test(text)?'fast':'story'):mode;
   const actors=Object.values(c.P).filter(p=>p.cho&&p.hien.some(([a,b])=>a<=v+.001&&b>=end-.01));
   const shots=tl.shots.filter(s=>s.ci===ci&&s.t0<end-.001&&s.t1>v+.001&&
    !s.chu&&['rong','trung','can','nhom'].includes(s.k));
   if(!actors.length||!shots.length||actors.some(p=>p.di.some(a=>a.t<end&&a.t+a.d>v)))continue;
   const main=actors.find(p=>p.ten===x.ai)||actors.find(p=>shots[0].ai?.includes(p.ten))||actors[0];
   for(const [j,h] of hits.entries()){
    let p=main,last=-1;
    for(const a of actors){
     const name=a.ten.toLowerCase(),pre=text.slice(0,h.i),idx=pre.lastIndexOf(name);
     if(idx>last&&coTu(pre,name)){last=idx;p=a}
    }
    if(x.nguoi?.some(a=>a.ten===p.ten&&(a.do||a.cu15))||
       p.vat.filter(a=>a[0]<=v).at(-1)?.[1]||p.ev.some(e=>e.t>=v-.36&&e.t<end&&e.cu.length))continue;
    const start=Math.max(v,h.at-.32,p.props20?.at(-1)?.stop||0);
    const stop=Math.min(end,hits[j+1]?hits[j+1].at-.25:h.at+3.6);
    if(stop-start<.55)continue;
    (p.props20??=[]).push({key:h.key,start,stop,temp:text.match(/(1[6-9]|2\d|30)\s*(?:độ|°)/)?.[1]});
   }
   for(const s of shots){
    s.style20=style;
    const action=actors.find(p=>p.props20?.some(a=>a.start<s.t1&&a.stop>s.t0));
    if(action){
     s.ai=[action.ten];s.k='trung';s.hands20=true;
    }else if(style==='comedy'&&actors.length===1){s.k='can';s.ai=[main.ten]}
    if(style==='story'||s.t1-s.t0<(style==='fast'?1.85:2.35))continue;
    const cut=s.t0+(s.t1-s.t0)*(style==='fast'?.42:.62);
    const next={...s,t0:cut};s.t1=cut;
    if(action){
     // Preserve the contact pose through the cut, move the lens towards the hands.
     next.detail20=true;
    }else{
     const other=actors.find(a=>a!==main);
     next.k=s.k==='can'&&!other?'trung':'can';
     next.ai=[style==='comedy'&&other?other.ten:main.ten];
    }
    tl.shots.splice(tl.shots.indexOf(s)+1,0,next);
   }
  }
 }
 function camera(g,s,t,crowded){
  const u=mem((t-s.t0)/(s.t1-s.t0)),side=s.i%2?1:-1;
  const beat=s.beat21==='shock'?.16*mem((t-s.t0)/.14)-.055*mem((t-s.t0-.14)/.26):s.beat21==='shy'?.08*mem(u):null;
  const zoom=beat!==null?beat:s.detail20?.17+.035*u:s.style20==='comedy'?.14*mem((t-s.t0)/.23):
   s.style20==='fast'?.115*(side>0?u:1-u):.047*u;
  const z=1+zoom*(crowded&&!s.hands20?.33:1),y=s.hands20?H*.60:H*.53;
  g.translate(W/2+side*W*(z-1)*(s.hands20?.04:.17),y);g.scale(z,z);g.translate(-W/2,-y);
 }
 function state(p,t){
  const h=p.props20?.find(a=>t>=a.start&&t<a.stop);
  if(!h)return;
  const u=(t-h.start)/(h.stop-h.start);
  return {...h,u,w:mem(u/.17)*mem((1-u)/.15),cycle:Math.sin(u*6*Math.PI),tear:mem((u-.34)/.24)};
 }
 function pose(d,p,t){
  const h=state(p,t);if(!h)return;
  const {cycle:a,w,tear:r,key}=h;
  let R=[.20,.38,.33],L=null,pitch=.14;
  switch(key){
   case 'tooth':R=[.205+.052*Math.sin(h.u*32),.676,.39];pitch=.025;break;
   case 'remote':R=[.20,.40+.14*Math.sin(h.u*Math.PI),.39];pitch=-.12;break;
   case 'spray':R=[.33+.055*a,.43+.025*a,.34];pitch=.01;break;
   case 'wash':R=[.16,.31+.10*a,.34];L=[-.18,R[1],.34];break;
   case 'paper':R=[.105+.155*r,.37+.08*r,.34];L=[-R[0],.37-.05*r,.34];break;
   case 'shoe':R=[.055+.095*a,.30,.39];L=[-.13,.16,.36];break;
  }
  for(const [side,v,sign] of [['P',R,1],['T',L,-1]])if(v){
   const target=[...v,sign,-.6,-.18];
   d['ik'+side]=target.map((x,i)=>tr(d['ik'+side][i],x,w));
  }
  d.dau[0]=tr(d.dau[0],pitch,w);d.than[0]=tr(d.than[0],pitch*.38,w);
 }
 // Project the animated wrist joints in the same camera pass as the mesh.
 function draw(g,cam,L,t){
  for(const {p,d,do:prop} of L){
   const h=state(p,t);if(!h||prop||!d.J)continue;
   
   const palm=i=>{
    const a=d.J[i],v=a.map((q,j)=>q-d.J[i-1][j]),k=.052/(Math.hypot(...v)||1);
    return pj(cam,raNgoai(d,a.map((q,j)=>q+k*v[j])));
   };
   const [x,y,z]=palm(8),[b,c]=palm(5);
   const [fx,fy]=pj(cam,raNgoai(d,cong(d.J[2],nv(cv(d.HM),[0,-.134,.207]))));
   const scale=z*d.sc/1000,X=(b-x)/scale,Y=(c-y)/scale;
   const {u,w,tear,cycle}=h;
   g.save();g.translate(x,y);g.scale(scale,scale);g.globalAlpha*=mem((w-.3)/.45);
   const ink='#173456',white='#fffdf6',blue='#26accb',gold='#ffc747';
   function box(x,y,a,b,r,col,line=ink){
    g.beginPath();g.roundRect(x,y,a,b,r);g.fillStyle=col;g.fill();
    if(line){g.lineWidth=5;g.strokeStyle=line;g.stroke()}
   }
   const dot=(x,y,r,col)=>box(x-r,y-r,r*2,r*2,r,col,null);
   function shape(points,col){
    g.beginPath();for(const [x,y] of points)g.lineTo(x,y);
    g.closePath();g.lineJoin='round';g.fillStyle=col;g.fill();g.strokeStyle=ink;g.lineWidth=5;g.stroke();
   }
   switch(h.key){
    case 'paper':{
     const width=Math.min(Math.abs(X)/2+1,116);
     for(const side of [0,1]){
      g.save();g.translate(side?X:0,side?Y:0);g.scale((side?-1:1)*Math.sign(X||1),1);
      g.rotate(tear*.12);box(0,-10,width,190,5,white);
      for(let j=0;j<4;j++)box(16,28+j*28,Math.max(1,width-34),6,3,'#b7cee0',null);
      g.restore();
     }break;
    }
    case 'remote':
     g.rotate(-.25);box(-42,-160,84,205,20,white);box(-33,-140,66,58,8,'#203c68');
     g.fillStyle='#afffe2';g.font='bold 32px sans-serif';g.textAlign='center';g.fillText(h.temp?h.temp+'°':'ON',0,-101);
     dot(0,-48,15,u>.23?'#22c383':gold);
     for(let i=1;i<=3;i++)if(u>.28+i*.08){g.beginPath();g.arc(0,-148,i*33,-2.15,-1);g.strokeStyle=blue;g.lineWidth=9;g.stroke()}
     break;
    case 'spray':
     if(x>W/2)g.scale(-1,1);
     box(-51,-60,102,200,27,blue);box(-25,-110,50,54,9,white);box(-69,-123,105,28,9,gold);
     box(-39,-20,78,91,11,white,null);dot(0,24,20,blue);
     for(let i=0;i<26;i++){const a=(u*3+i*.381)%1;dot(-72-a*265,-112+Math.sin(i*12)*a*90,8*(1-a),'#a3faff')}
     break;
    case 'tooth':{
     const mx=(fx-x)/scale+cycle*19,my=(fy-y)/scale;
     g.save();g.rotate(Math.atan2(my,mx));const len=Math.hypot(mx,my);
     box(-72,-14,len+101,28,14,blue);box(len-52,-29,86,45,11,white);g.restore();
     for(let i=0;i<8;i++)dot(mx+Math.sin(5*i)*51,my+Math.cos(i*7)*16,14+7*Math.sin(i+u*8),i%2?white:'#c8faff');
     break;
    }
    case 'wash':{
     const a=X/2;
     g.save();g.translate(a,0);
     const rim=110+cycle*86;
     g.beginPath();g.rect(-255,-50,510,rim+70);g.clip();
     shape([[-58,-8],[-144,0],[-211,62],[-159,114],[-121,80],[-121,260],[121,260],[121,80],[159,114],[211,62],[144,0],[58,-8],[28,25],[-28,25]],gold);
     box(30,68,60,48,8,white);g.restore();
     box(a-240,rim+20,480,120,65,blue);box(a-248,rim,496,48,24,'#a3f6ff');
     for(let i=0;i<8;i++)dot(a+Math.sin(i*9)*200,rim+4-Math.abs(Math.sin(i+u*10))*60,12,white);
     break;
    }
    case 'shoe':
     shape([[X-282,Y+8],[X-272,Y-36],[X-184,Y-55],[X-90,Y-118],[X-50,Y-121],[X-27,Y-79],[X+62,Y-108],[X+88,Y+8]],white);
     box(X-290,Y+5,389,37,18,blue);
     for(let i=0;i<4;i++)box(X-168+i*21,Y-70-i*12,47,9,4,blue,null);
     for(let i=0;i<6;i++)dot(X-190+i*30,Y-33+Math.sin(i)*21,20*(1-u),'#9b7252');
     box(-83,Y-134,166,55,10,blue);box(-92,Y-163,184,39,14,gold);
     for(let i=0;i<8;i++)box(-76+i*20,Y-121,9,41,3,white,null);
     for(let i=0;i<6;i++)dot(i*29-68,Y-92+Math.sin(i+u*24)*14,17,'#c4faff');
     break;
   }
   g.restore();
  }
 }
 return {plan,pose,camera,draw};
})();

// V2.1. Resolve all cues before drawing so parallel chunks and seeks agree.
const Director21=(()=>{
 const bad=/vỡ (?:cửa )?kính|đền tiền|đền xe|hóa đơn|hoá đơn|bị phạt|hết pin|chết rồi|người yêu (?:tớ|mình|em)/u;
 const sweet=/xin (?:số|sđt)|cho (?:tớ|mình|em) (?:nghe chung|số)|thích (?:cậu|tớ|mình)|tỏ tình/u;
 function cue(text,rx){
  const m=rx.exec(text);
  return m&&!phuDinh15(text.slice(0,m.index))?m:null;
 }
 function plan(tl,lines){
  const last=new Map();
  let context='',until=-1,scene=-1,nextInsert=0;
  for(const l of lines){
   const {x,v,d,ci}=l,c=tl.canh[ci],end=v+d,text=bo(x.hien||'');
   for(const p of Object.values(c.P))p.sync21=true;
   if(scene!==ci||v>until)context='';
   scene=ci;
   if(!text||c.hai)continue;
   // Ignore assurances, but keep a real failure in another clause.
   const events=text.replace(/(?:không|chưa|chẳng|khỏi|đừng|chả)(?: (?:cần|còn|phải|bao giờ|bị|lo|sợ|về|chuyện|việc)){0,6}(?: (?:tai nghe|điện thoại|máy tính|máy))?(?: bị)? hết pin/gu,'');
   const shock=cue(events,bad),flirt=cue(text,sweet);
   if(shock||flirt){context=shock?'shock':'shy';until=end+3}
   const shots=tl.shots.filter(s=>s.ci===ci&&s.t1>v+.001&&s.t0<end-.001);
   if(!shots.length||shots.some(s=>s.chu||s.sut15||s.hands20||!['trung','can','nhom','rong'].includes(s.k)))continue;
   const actors=Object.values(c.P).filter(p=>p.cho&&p.hien.some(([a,b])=>a<=v+.001&&b>=end-.01));
   if(!actors.length||actors.some(p=>p.di.some(a=>a.t<end&&a.t+a.d>v)))continue;
   const speaker=actors.find(p=>p.ten===x.ai);
   const other=speaker&&actors.filter(p=>p!==speaker).sort((a,b)=>
    Number(coTu(text,bo(b.ten)))-Number(coTu(text,bo(a.ten)))||
    Math.abs(a.cho.x-speaker.cho.x)-Math.abs(b.cho.x-speaker.cho.x))[0];
   // V1.5 queues inferred gestures separately from explicit stage directions.
   for(const p of actors){
    for(const a of p.dien15||[]){
     if(a.start<v-.09||a.start>=end||a.planned21)continue;
     a.planned21=true;
     if(p===other&&(shock||flirt)&&d>1.15&&['nghe15','gật đầu','ngac15','hoi15'].includes(a.k)){
      a.k=shock?'recoil21':'shy21';
      a.start=Math.min(end-.62,Math.max(v+.45,mocTu15(text,(shock||flirt).index,l)+.16));
      a.stop=Math.min(end,a.start+1.35);
     }
     const prior=last.get(p.ten);
     if(a.k==='ngac15'&&context==='shy')a.k='shy21';
     if(a.k==='ngac15'&&context==='shock')a.k='recoil21';
     if(prior===a.k)a.k=({ngac15:'recoil21',recoil21:'stun21',shy21:'bashful21',hoi15:'nghe15',nghe15:'hoi15','gật đầu':'nghe15','lắc đầu':'stun21'})[a.k]||a.k;
     last.set(p.ten,a.k);
    }
   }
   const pivot=shock||flirt;
   if(other&&pivot&&d>1.15){
    const at=Math.min(end-.62,Math.max(v+.45,mocTu15(text,pivot.index,l)+.16));
    const s=shots.at(-1);
    if(!c.sut15&&s.style20!=='story'&&s.t1<=end+.8){
     if(shots.length===1&&s.t1-at>=.56&&at-s.t0>=.58){
      const tail={...s,t0:at};s.t1=at;
      tl.shots.splice(tl.shots.indexOf(s)+1,0,tail);shots.push(tail);
     }
     if(shots.length>1){
      const tail=shots.at(-1);
      tail.k='can';tail.ai=[other.ten];tail.beat21=context;
      if(shots[0].k==='can')shots[0].ai=[speaker.ten];
     }
    }
   }
   // Insert without extending speech, subtitles or total duration.
   const glass=cue(text,/(?:sút|đá) (?:quả |trái )?bóng[^.!?]{0,30}vỡ (?:cửa )?kính (?:xe|ô tô)/u);
   const battery=cue(events,/(?:tai nghe|điện thoại|máy tính)[^.!?]{0,24}hết pin|^hết pin(?: rồi)?[!?,.]/u);
   if((glass||battery)&&v>=nextInsert&&d>=1.45&&!/không (?:làm )?vỡ|chưa (?:bị )?vỡ/u.test(text)){
    const kind=glass?'glass':'battery',len=Math.min(glass?1.55:1.08,d-.5);
    const hit=mocTu15(text,text.indexOf(glass?'vỡ':'hết pin'),l);
    const start=Math.max(v,Math.min(end-len-.4,hit-len*.47));
    (tl.inserts21??=[]).push({start,stop:start+len,kind});
    nextInsert=end+4;
   }
  }
 }
 function mouth(t,n,amp){
  const u=t-n[0],left=n[1]-t;
  if(u<=0||left<=0)return 0;
  const gate=mem(u/.055)*mem(left/.08);
  // Preview has a one-element envelope. Actual silence must stay silent.
  const energy=ENV_.length===1?.72:Math.max(0,(amp-.028)/.972);
  return gate*Math.sqrt(energy)*(.79-.21*Math.cos(2*Math.PI*4.35*u));
 }
 function insert(g,h,t){
  const u=(t-h.start)/(h.stop-h.start);
  g.save();g.scale(W/1080,H/1920);
  const rect=(x,y,w,h,r,col)=>{g.fillStyle=col;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
  const dot=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()};
  const poly=(color,...xy)=>{g.fillStyle=color;g.beginPath();for(let i=0;i<xy.length;i+=2)g.lineTo(xy[i],xy[i+1]);g.closePath();g.fill()};
  if(h.kind==='battery'){
   rect(0,0,1080,1920,0,'#182243');
   g.translate(535,1150);g.rotate(-.12+.045*Math.sin(u*18)*(1-u));
   rect(-308,-154,616,308,55,'#fafbff');rect(305,-57,42,114,17,'#fafbff');
   rect(-282,-128,564,256,32,'#182243');
   rect(-260,-108,Math.max(1,182*(1-mem(u/.7))),216,10,'#ff5160');
   if(u>.52){rect(-17,-93,34,119,12,'#ff5160');dot(0,68,19,'#ff5160')}
  }else{
   rect(0,0,1080,1920,0,'#86d9f6');dot(910,320,144,'#fff1bf');
   for(let i=0;i<10;i++){rect(125*i-50,650-i%3*88,138,660,8,'#aec9de');dot(i*130,984,158,i%2?'#51a890':'#388a83')}
   rect(0,1290,1080,630,0,'#495673');
   const a=Math.max(0,u-.51),j=Math.sin(a*60)*Math.exp(-a*13)*22;
   g.translate(j,0);
   for(const x of [194,886])rect(x-85,1400,170,304,48,'#172137');
   rect(89,805,902,815,161,'#bd3748');rect(133,855,814,369,101,'#19395a');
   rect(156,878,768,314,86,'#437da2');
   poly('#72acc6',217,910,425,910,258,1156,187,1156);
   rect(81,1214,918,343,97,'#f95c50');rect(335,1380,410,110,43,'#202942');
   for(const x of [137,765])rect(x,1310,178,85,35,'#fff4c9');
   if(a>0){
    g.strokeStyle='#efffff';g.lineWidth=6;
    for(let i=0;i<13;i++){
     const r=(i%3===0?119:166)*mem(a/.13),b=i*2.4;
     g.beginPath();g.moveTo(562,1032);
     for(let k=1;k<=4;k++){const f=b+.08*Math.sin(k*7+i);g.lineTo(562+r*k/4*Math.cos(f),1032+r*.76*k/4*Math.sin(f))}
     g.stroke();
    }
   }
   const q=Math.min(1,u/.51);
   g.translate(562-690*(1-q)+a*525,1032-275*Math.sin(q*Math.PI)+a*(2020*a-530));
   g.rotate(8*u);g.scale(1.55-.69*q+a,1.55-.69*q+a);dot(0,0,87,'#19243b');dot(0,0,81,'white');
   poly('#19243b',0,-38,38,-12,23,31,-23,31,-38,-12);
   for(let i=0;i<5;i++){poly('#19243b',-27,-78,27,-78,16,-62,0,-51,-16,-62);g.rotate(2*Math.PI/5)}
  }
  g.restore();
 }
 function sweat(g,cam,L,s,t){
  const n=L.find(n=>n.p.ten===s.ai[0]),u=(t-s.t0)/(s.t1-s.t0);
  if(!n?.d.J||u>.92)return;
  const [x,y,size]=pj(cam,raNgoai(n.d,n.d.J[2]));
  g.save();g.translate(x+size*.28*n.d.sc,y+size*(u*.13-.18)*n.d.sc);
  const scale=mem(u/.16)*mem((.92-u)/.24);
  g.scale(scale,scale);g.rotate(.22);
  g.beginPath();g.moveTo(0,-53);g.bezierCurveTo(4,-39,59,22,0,32);
  g.bezierCurveTo(-56,24,-12,-33,0,-53);g.fillStyle='#55dcff';g.fill();
  g.lineWidth=6;g.strokeStyle='#efffff';g.stroke();g.restore();
 }
 return {plan,mouth,insert,sweat};
})();
