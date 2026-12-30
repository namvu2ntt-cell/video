// Chibi 3D • Motion 2.0. One absolute clock for preview and parallel workers.
const Motion20=(()=>{
 const rules=[
  ['paper',/xé (?:lấy )?(?:(?:một |1 )?nửa|(?:tờ |khăn )?giấy)/gu],
  ['wash',/(?:nhúng|giặt|vò) (?:chiếc |cái |đống |bộ )?(?:quần áo|áo quần|áo|đồ(?! (?:chơi|điện)))/gu],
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
       p.vat.filter(a=>a[0]<=v).at(-1)?.[1]||p.ev.some(e=>e.t>=v-.36&&e.t<end&&e.cu.some(k=>k!=='ngồi'||h.key!=='wash')))continue;
    const start=Math.max(v,h.key==='wash'?Math.min(h.at-.32,end-1.35):h.at-.32,p.props20?.at(-1)?.stop||0);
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
  const beat=(s.punch213||s.beat21==='shock')?.16*mem((t-s.t0)/.14)-.055*mem((t-s.t0-.14)/.26):s.beat21==='shy'?.08*mem(u):null;
  const zoom=beat!==null?beat:s.detail20?.17+.035*u:s.style20==='comedy'?.14*mem((t-s.t0)/.23):
   s.style20==='fast'?.115*(side>0?u:1-u):.047*u;
  const z=1+zoom*(crowded&&!s.hands20&&s.k!=='can'?.33:1),y=s.hands20?H*.60:H*.53;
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
   case 'dye':R=[.205-.112*mem((h.u-.18)/.64),.651+.018*a,.4];pitch=.012;break;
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
    case 'dye':{
     const progress=mem((u-.18)/.64);
     const dx=(progress-.5)*.144;
     const [tx,ty]=pj(cam,raNgoai(d,cong(d.J[2],nv(cv(d.HM),[dx,-.128+.004*cycle,.211-dx*dx*1.7]))));
     const mx=(tx-x)/scale,my=(ty-y)/scale;
     g.save();g.rotate(Math.atan2(my,mx));const len=Math.hypot(mx,my);
     box(-63,-10,len+45,20,9,'#ba603c');box(len-40,-14,31,28,4,gold);
     shape([[len-10,-13],[len+12,-19],[len+17,14],[len-10,12]],'#312332');
     g.restore();break;
    }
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

// V2.1.2. Plan once per spoken line. All poses depend on absolute time, never playback order.
const Acting212=(()=>{
 const names={bed:'nằm xem điện thoại',study:'ngồi viết bài',nap:'ngủ gật',remove:'tháo tai nghe',buds:'đeo tai nghe',show:'cầm sản phẩm',point:'chỉ sản phẩm',turn:'quay đầu',startle:'giật mình',listen:'nghe và gật đầu'};
 const rules=[
  ['startle',/giật (?:bắn |nảy )?mình|choàng tỉnh|hết hồn/u],
  ['nap',/ngủ gật|gật gù buồn ngủ|gục (?:đầu )?(?:xuống |trên )?bàn/u],
  ['study',/ngồi (?:vào bàn |ở bàn )?(?:học|viết|chép|làm bài)|(?:viết|chép) bài/u],
  ['remove',/(?:tháo|bỏ|gỡ) (?:chiếc |đôi |cặp )?tai nghe/u],
  ['buds',/(?:đeo|nhét|gắn) (?:chiếc |đôi |cặp )?tai nghe/u],
  ['point',/chỉ (?:tay )?(?:vào|về phía) (?:sản phẩm|tai nghe|tuýp|chai|hộp)/u],
  ['show',/(?:cầm|giơ|đưa) (?:trên tay |lên |chiếc |cái )?(?:sản phẩm|tai nghe|tuýp|chai|hộp)/u],
  ['turn',/(?:quay|ngoảnh) (?:đầu|mặt|sang|lại)/u],
  ['bed',/nằm.{0,40}(?:xem|lướt|cày|bấm|nghịch)|(?:xem phim|xem xiếc|lướt tiktok|cày phim|cày đêm|đang xem|xem điện thoại)/u]
 ];
 function plan(tl,lines){
  const products=tl.shots.filter(s=>s.sp);
  const photo=new Set(products.map(s=>s.sp.id)).size===1?products[0].sp:null;
  let prev;
  for(const l of lines){
   const {ci,x,v,d}=l,c=tl.canh[ci],text=bo(x.hien||''),end=v+d;
   const shots=tl.shots.filter(s=>s.ci===ci&&s.t0<end-.001&&s.t1>v+.001);
   if(c.hai||c.sut15||!shots.length||d<.65||shots.some(s=>s.chu||s.sut15||s.hands20||!['trung','rong','nhom','can'].includes(s.k))){prev=null;continue}
   const actors=Object.values(c.P).filter(p=>p.cho&&p.hien.some(([a,b])=>a<=v+.001&&b>=end-.01));
   if(!actors.length||actors.some(p=>p.di.some(a=>a.t<end&&a.t+a.d>v))){prev=null;continue}
   const bedroom=/phong_ngu|phong_tro/.test(c.id);
   const match=rules.map(([key,re])=>[key,re.exec(text)]).find(([key,m])=>m&&
    (key!=='bed'||bedroom||/nằm.*(?:giường|chăn|gối)/.test(text))&&
    !phuDinh15(text.slice(0,m.index))&&!/(?:không|chưa|chẳng|đừng|khỏi) (?:cần |phải |lo |dám )?$/u.test(text.slice(0,m.index)));
   const [kind,m]=match||[];
   const speaker=actors.find(p=>p.ten===x.ai);
   const named=actors.filter(p=>coTu(text.slice(0,m?.index??0),bo(p.ten))).sort((a,b)=>text.lastIndexOf(bo(b.ten))-text.lastIndexOf(bo(a.ten)));
   const p=speaker||named[0]||actors.find(p=>shots[0].ai?.includes(p.ten))||actors[0];
   const locked=a=>x.nguoi?.some(n=>n.ten===a.ten&&(n.do||n.cu15))||a.props20?.some(h=>h.start<end&&h.stop>v)||
     a.ev.some(e=>e.t>=v-.3&&e.t<end&&e.cu.some(k=>!['nói','ngồi','xem điện thoại'].includes(k)&&!(kind==='study'&&k==='suy nghĩ')&&!(kind==='point'&&k==='chỉ tay')));
   const follows=prev?.ci===ci&&prev.who===p.ten&&v-prev.stop<.7;
   let key=kind;
   if(follows&&prev.key==='bed'&&(!key||key==='startle'||key==='turn')&&/hết pin|âm thanh|đang xem|giật mình|choàng tỉnh|quay đầu/.test(text))key='bed';
   if(follows&&prev.key==='nap'&&kind==='startle')key='nap';
   if((key==='show'||key==='point')&&!photo)key=null;
   if(speaker&&/^(?:hôm qua|đêm qua|tối qua|mày|cậu|nó|thằng)|\?$/.test(text))key=null;
   const prop=p.vat.filter(r=>r[0]<=v).at(-1)?.[1];
   if(!key||locked(p)||x.cu?.length||(prop&&!(key==='bed'&&/dien_thoai/.test(prop)))){
    prev=null;
    if(speaker&&d>=1.6){
     const listener=actors.find(a=>a!==speaker&&!locked(a)&&!a.vat.length&&!a.dien15?.some(e=>e.start<end&&e.stop>v&&e.k!=='nghe15'));
     if(listener)(listener.acts212??=[]).push({key:'listen',start:v,stop:end,side:Math.sign(listener.cho.x-speaker.cho.x)||1});
    }
    continue;
   }
   const start=shots[0].t0,stop=shots.at(-1).t1;
   const change=/giật (?:bắn |nảy )?mình|choàng tỉnh|hết hồn|hết pin/u.exec(text);
   const hit=change&&!/(?:chẳng|không|chưa|khỏi)[^.!?,]{0,35}hết pin/.test(text)?mocTu15(text,change.index,l):null;
   const a={key,start,stop,ci,who:p.ten,hit,side:prev?.side===1?-1:1,photo:key==='point'||key==='show'?photo:null};
   if(kind==='turn'){
    a.look=true;
    if(bedroom&&!speaker&&/(?:bố|ba|cha|mẹ|má) (?:đang )?đứng.{0,18}cửa/u.test(text)&&!/(?:không|chưa|chẳng) thấy/.test(text))
     a.door=/(?:mẹ|má) (?:đang )?đứng/.test(text)?'me':'bo';
   }
   if(key==='nap'&&kind==='startle'){a.wake=true;prev.hold213=true;}
   (p.acts212??=[]).push(a);prev=a;
   for(const s of shots){s.act212=a;s.ai=[p.ten];s.k='trung';delete s.beat21}
  }
 }
 const state=(p,t)=>p.acts212?.find(a=>t>=a.start&&t<a.stop);
 function beat(a,t){
  const u=t-a.start,f=u/(a.stop-a.start),z=a.hit==null?-10:t-a.hit;
  const jump=mem(z/.11)*(1-mem((z-.16)/.47));
  const nod=mem((f-.18)/.49)*(a.hold213?1:1-mem((f-.72)/.22));
  const sleep=a.key==='nap'?(a.wake?1-mem(z/.15):nod):0;
  return {u,f,jump,sleep};
 }
 function pose(d,p,t){
  const a=state(p,t);if(!a)return d;
  const {u,f,jump:j,sleep}=beat(a,t),v=Math.sin(6*u),side=a.side;
  const k=a.key,weight=mem(f/.22)*(1-mem((f-.83)/.17));
  if(k==='listen'){
   d.dau[1]+=.14*side*weight;d.dau[0]+=.12*weight*Math.sin(2*Math.PI*f);return d;
  }
  d.gh=0;d.hc=0;d.chi=0;d.chao=0;d.yaw=Math.PI;d.hx=0;
  d.than=[.012*Math.sin(2*u),0,0];d.dau=[.03,0,.028*v];
  const hands=(r,l)=>{d.ikP=[...r,1,-.55,-.1];d.ikT=[...l,-1,-.55,-.1]};
  if(k==='bed'){
   // In bed coordinates +Z faces the overhead lens. Rest elbows on the mattress.
   d.hong=.665;d.y=0;d.than=[.025,0,0];d.dau=[.15-.19*j,.055*Math.sin(u*2),-.06+.04*v];
   d.botT=[-.14,.1,.08,0];d.botP=[.13,.22,.16,0];
   const turn=a.look?mem(f/.35):0;
   d.dau[1]+=.79*turn;d.dau[0]-=.16*turn;
   const h=.38+.015*v-.09*j-.115*turn;
   hands([.125,h,.414],[-.125,h+.018*Math.sin(9*u),.414]);
  }else if(k==='nap'||k==='study'){
   d.hong=.425;d.botT=[-.12,.09,.31,0];d.botP=[.12,.09,.31,0];
   d.than=[.11+.33*sleep-.17*j,0,0];d.dau=[.14+.29*sleep-.24*j,.08*v,.12*sleep];
   hands([.103+.049*Math.sin(5*u),.373+.009*Math.sin(18*u),.327],[-.19,.36,.29]);
  }else if(k==='buds'||k==='remove'){
   const lift=mem(f/.43)*(1-mem((f-.62)/.33));
   d.dau=[.045,0,.045*Math.sin(5*u)];
   hands([.32,.28+.48*lift,.13],[-.32,.28+.48*lift,.13]);
  }else if(k==='show'||k==='point'){
   d.dau=[.07,.18*weight,0];
   hands([.26,.22+.08*weight,.31],k==='point'?[.124,.32+.05*weight,.32]:[-.18,.18,.18]);d.chi=k==='point'?-weight:0;
  }else if(k==='turn'){
   d.than[1]=.21*side*weight;d.dau[1]=.53*side*mem(f/.18)*(1-mem((f-.68)/.3));
  }else if(k==='startle'){
   d.than[0]=-.18*j;d.dau=[-.16*j,.08*j,.09*j];
   hands([.33,.23+.29*j,.27],[-.33,.23+.29*j,.27]);
  }
  return d;
 }
 function face(p,t){
  const a=state(p,t);if(!a)return {};
  const {jump,sleep,u}=beat(a,t);
  if(a.look)return {nx:.72*mem(u/.17),ny:.45-.53*mem(u/.22),shock:u>.25};
  if(jump>.22)return {shock:true,nx:0,ny:-.18,nham:0};
  if(a.key==='nap')return {nham:sleep,ny:.62};
  if(['bed','study'].includes(a.key))return {ny:.59,nx:.18*Math.sin(u*3)};
  return {};
 }
 function render(S,g,t,s,n){
  if(!n)return;
  const {d,p}=n,a=s.act212,k=a.key,{u,f,jump,sleep}=beat(a,t);
  const bed=k==='bed',desk=k==='nap'||k==='study',sc=d.sc;
  const cam={x:d.vt[0],y:d.vt[1]+(d.J[0][1]+.86)*sc,z:d.vt[2]-3.6*sc,
   hor:1030+12*sleep,f:3420+145*mem(f)+145*jump};
  const at=j=>pj(cam,raNgoai(d,j)),joint=i=>at(d.J[i]);
  const A=joint(8),B=joint(5),head=joint(2);
  const box=(x,y,w,h,r,color)=>{g.fillStyle=color;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
  const line=(x,y,X,Y,w,c)=>{g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=w;g.lineCap='round';g.strokeStyle=c;g.stroke()};
  const grad=(y,h,c1,c2)=>{const m=g.createLinearGradient(0,y,0,y+h);m.addColorStop(0,c1);m.addColorStop(1,c2);return m};
  const ink='#202442';
  g.save();
  n.balo=false;n.do=null;
  if(a.door&&f>.42){
   Continuity213.door(g,a.door,u,(f-.42)/.58,box,grad);
  }else if(bed){
   box(0,0,W,H,0,grad(0,H,'#26294f','#6569a9'));
   for(let i=0;i<14;i++)box(20+i*81,0,35,H,0,'#b9deef15');
   box(0,0,W,383,0,grad(0,383,'#342444','#815775'));
   for(let i=0;i<6;i++)box(12+180*i,38,154,320,53,'#ffffff14');
   g.save();g.translate(540,960);g.rotate(-.045);
   g.shadowColor='#14143699';g.shadowBlur=32;g.shadowOffsetY=32;
   box(-510,-326,1020,655,116,grad(-326,655,'#ecedff','#8894d4'));
   g.shadowColor='transparent';box(-478,-298,956,594,96,'#f3f2ff46');g.restore();
   const N=KN.N,b=BUOI[S.b]||BUOI.dem;
   N.anh(N.tS,n.ao||aoCua(n.vai));
   g.drawImage(N.ve(cam,d,n.mat(),{vien:4,khongBaLo:1,vai:VAI[n.vai]||VAI.nam,phong:null,
     L:[-.3,-.52,-.8],MS:b.MS,MB:b.MB,RIM:b.RIM,RD:[.75,.5,.45],non:n.non}),0,0);
   Continuity213.wear(g,cam,[n],t);
   const y=1660+4*Math.sin(2*u);
   box(-40,y,1160,480,60,grad(y,350,'#557bb9','#1e366b'));
   for(let i=0;i<7;i++)line(i*182,y+16,i*182-58,1930,14,'#23397066');
   box(-20,y-8,1120,63,28,'#93bce4');
   // Back of a phone facing the actor, spanning the two animated wrists.
   g.translate((A[0]+B[0])/2,(A[1]+B[1])/2);g.rotate(Math.atan2(B[1]-A[1],B[0]-A[0]));
   const w=Math.hypot(B[0]-A[0],B[1]-A[1]);
   g.shadowColor='#81eeff';g.shadowBlur=35;
   box(-w/2,-96,w,151,26,ink);g.shadowBlur=0;
   box(-w/2+7,-89,w-14,132,21,grad(-89,132,'#69779c','#313754'));
   for(const x of [30,65]){box(x-w/2-14,-78,29,29,14,ink);box(x-w/2-6,-74,9,9,4,'#badbff')}
   for(const side of [-1,1])for(let i=0;i<3;i++)box(side*w/2-22,-26+i*21,44,19,9,'#ffc2a3');
  }else{
   veCanh(S,g,cam,[n],t,{mo:4,vien:4});
   if(k!=='buds'&&k!=='remove')Continuity213.wear(g,cam,[n],t);
   if(desk){
    const y=1595;
    box(0,y,W,450,0,grad(y,350,'#dfad75','#a76443'));
    for(let i=1;i<5;i++)line(0,y+95*i,W,y+95*i,4,'#64383844');
    box(235,y+16,610,265,18,'#506691');box(248,y+16,584,248,14,'#fffaf0');
    line(540,y+20,540,y+258,4,'#cfc9b4');
    for(let i=0;i<7;i++)for(const x of [272,563])line(x,y+53+29*i,x+240,y+53+29*i,2,'#b6cad8');
    if(k==='nap'){
     // Put the pencil on the notebook instead of following the sleeping wrist.
     line(625,y+197,770,y+65,21,'#204679');
     line(608,y+212,625,y+197,12,'#dbab74');
     line(607,y+214,611,y+210,7,ink);
     line(767,y+68,780,y+56,20,'#ea8682');
    }else{
     const elbow=d.J[7],wrist=d.J[8],grip=at(wrist.map((q,i)=>q+.24*(q-elbow[i])));
     const tip=grip[0]+28;
     line(290,y+66,tip,y+66,4,'#364d8a');
     line(tip,y+66,grip[0]-10,grip[1]-36,17,'#1d4271');
     line(tip,y+66,tip-7,y+51,8,ink);
     line(grip[0]-13,grip[1]+4,grip[0]+9,grip[1]-4,16,'#f7b691');
    }
   }else if(k==='buds'||k==='remove'){
    const lift=k==="remove"?1-mem((f-.62)/.33):mem(f/.43),ear=side=>at(cong(d.J[2],nv(cv(d.HM),[side*.253,-.05,.075])));
    for(const [side,hand] of [[1,A],[-1,B]]){
     const e=ear(side),x=tr(hand[0],e[0],lift),y=tr(hand[1],e[1],lift);
     g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x,y+320,head[0],1580);g.lineWidth=7;g.strokeStyle=ink;g.stroke();
     box(x-27,y-25,54,58,25,ink);box(x-20,y-18,40,39,19,'#2bc4d3');box(x-12,y-12,15,9,4,'#edffff');
    }
    line(head[0],1580,head[0]+21,1850,7,ink);
   }else if(a.photo){
    const im=anhSanPham.get(a.photo.id);
    if(im){
     const size=Math.min(356/im.width,307/im.height),w=im.width*size,h=im.height*size;
     g.shadowBlur=10;g.shadowColor='#17223988';
     g.drawImage(im,A[0]-w*.38,A[1]-h+44,w,h);
     g.shadowBlur=0;box(A[0]-30,A[1]-23,67,26,13,'#ffbf96');
    }
   }
  }
  g.restore();
 }
 return {plan,pose,face,render,names};
})();

// Absolute-time events keep preview, seeks and parallel render chunks identical.
const Continuity213=(()=>{
 function plan(tl,lines){
  const events=new Map(),counts=new Map();
  for(const c of tl.canh)for(const p of Object.values(c.P)){
   if(!events.has(p.ten))events.set(p.ten,[]);
   p.buds213=events.get(p.ten);
   for(const a of p.acts212||[])if(['buds','remove'].includes(a.key))
    p.buds213.push({at:a.start+(a.stop-a.start)*(a.key==='buds'?.43:.62),on:a.key==='buds'});
  }
  for(const l of lines){
   const {v,d,x,ci}=l,c=tl.canh[ci],p=c.P[x.ai];
   const shots=tl.shots.filter(s=>s.ci===ci&&s.t1>v+.001&&s.t0<v+d-.001);
   const s=shots[0];if(!s)continue;
   if(s.sp){
    const id=s.sp.id,num=(counts.get(id)||0)+1;counts.set(id,num);
    const headset=/tai nghe/i.test(s.sp.label||'');
    const detail=headset&&/halfsun/i.test(s.sp.label)&&/micro|nút điều khiển|mic\b/i.test(x.hien);
    for(const q of shots)q.view213=detail?'mic':'full';
    // Keep the actual photo for every CẬN, then cut back to the wearer.
    if(headset&&num>=3&&shots.length===1&&d>=1.65&&!c.hai){
     const at=v+.39*d;
     const wearer=Object.values(c.P).find(a=>on(a,at)&&a.cho&&a.hien.some(([b,e])=>b<=at&&e>=v+d-.01));
     if(wearer){
      const tail={ci,t0:at,t1:s.t1,k:'trung',ai:[wearer.ten],style20:'story',use213:true};
      s.t1=at;tl.shots.splice(tl.shots.indexOf(s)+1,0,tail);
      if(p===wearer)p.noi.push([at,v+d]);
     }
    }
   }else if(p&&!c.hai&&!c.sut15&&!s.act212&&!s.hands20&&!s.chu&&['trung','rong','can','nhom'].includes(s.k)&&
     (x.e==='ngac'||/^(?:hả|ủa|gì cơ|đờ mờ)[!?., ]/i.test(x.hien))){
    s.k='can';s.ai=[p.ten];s.punch213=true;s.style20||='auto';
   }
  }
  for(const c of tl.canh)for(const p of Object.values(c.P))p.noi.sort((a,b)=>a[0]-b[0]);
 }
 function on(p,t){return p.buds213?.findLast(e=>e.at<=t)?.on}
 function wear(g,cam,L,t){
  for(const {d,p} of L){
   if(!on(p,t))continue;
   const project=j=>pj(cam,raNgoai(d,j)),head=project(d.J[2]);
   const chest=project(cong(d.J[1],nv(cv(d.TM),[0,-.09,.18])));
   const r=Math.abs(head[1]-chest[1])*.044;
   if(!(r>1&&r<110))continue;
   g.save();g.strokeStyle='#202442';g.lineWidth=r*.26;g.lineCap='round';
   for(const side of [-1,1]){
    const [x,y]=project(cong(d.J[2],nv(cv(d.HM),[side*.253,-.05,.075])));
    if(Math.abs(x-head[0])<r*5)continue;
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x,y+r*12,chest[0],chest[1]);g.stroke();
    g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.fillStyle='#2bc4d3';g.fill();g.stroke();
    g.beginPath();g.arc(x-r*.22,y-r*.29,r*.29,0,2*Math.PI);g.fillStyle='#edffff';g.fill();
   }
   g.beginPath();g.moveTo(...chest.slice(0,2));g.lineTo(chest[0]+r,chest[1]+r*9);g.stroke();g.restore();
  }
 }
 function door(g,role,u,f,box,grad){
  const z=mem(f),b=BUOI.dem,N=KN.N;
  box(0,0,W,H,0,grad(0,H,'#252441','#514e74'));
  box(109,369,862,1580,12,'#30263c');box(144,404,792,1540,0,grad(404,1500,'#ffe6b2','#ffbe74'));
  box(144,1650,792,290,0,'#9b6556');
  const d=dien(t=>({...dung(t),yaw:Math.PI,x:0,y:0,z:3,dau:[.08+.13*z,.12-.19*z,.08],ikT:[-.36,.32,.04,-1,-.5,0]}),u);
  const cam={x:0,y:1.05,z:0,f:1930+240*z,hor:1230};
  N.anh(N.tS,aoCua(role));
  g.drawImage(N.ve(cam,d,matVai(role,'lanh',{ny:.34,nham:Math.max(0,1-Math.abs(f-.68)*14)}),
    {vien:5,khongBaLo:1,vai:VAI[role],phong:null,L:[-.25,-.3,-.9],MS:b.MS,MB:b.MB,RIM:[1,.83,.55],RD:[.75,.5,.45]}),0,0);
  const x=330+436*mem(f/.67);
  box(x,404,936-x,1540,0,grad(400,1500,'#885343','#472d35'));
  box(x,404,14,1540,0,'#ffc681');box(x+30,1240,52,52,26,'#ffc97b');
 }
 return {plan,wear,door,on};
})();
