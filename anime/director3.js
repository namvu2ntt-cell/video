// V3. A plan uses spoken-line indices, never text injected into the narration.
const Director3=(()=>{
 const labels={white:'Khoe răng trắng',yellow:'Răng ố vàng',black:'Khoe răng đen',dye:'Quét thuốc nhuộm răng',sting:'Cay xè, rơi nước mắt',
  wash:'Giặt áo',paper:'Xé giấy',tooth:'Chải răng',shoe:'Chà giày',remote:'Bật điều hòa',spray:'Xịt phòng',
  smile:'Cười',sad:'Buồn',shock:'Ngạc nhiên',cry:'Khóc',close:'Cận mặt',wide:'Toàn cảnh',review:'Cần minh họa',auto:'Tự chọn'};
 const moods={smile:'cuoi',sad:'buon',shock:'ngac',cry:'khoc',sting:'khoc'};
 const colors={white:'#fffdf5',yellow:'#e7ba59',black:'#222132',dye:'#222132'};
 const props=['wash','paper','tooth','shoe','remote','spray'];
 function detect(text,prior){
  const dye=/nhuộm (?:cho |lại |hàm )?(?:răng|đen(?: thui)?(?: hàm răng)?)|(?:quét|phết|bôi) (?:lớp )?thuốc (?:nhuộm |lên )?(?:hàm )?răng/u.exec(text);
  if(dye&&!phuDinh15(text.slice(0,dye.index))&&!/nhuộm (?:cho )?đen (?:tóc|áo|vải)/.test(text)&&(/răng/.test(text)||prior))return 'dye';
  if(prior&&/cay xè|rát lưỡi|sưng vù/.test(text))return 'sting';
  const m=/răng (?:thì |bị |đã |hơi |trắng thành )?(trắng|đen|ố vàng|vàng)/u.exec(text);
  if(m&&!phuDinh15(text.slice(0,m.index))&&!/kem đánh $/.test(text.slice(0,m.index)))return m[1]==='trắng'?'white':m[1]==='đen'?'black':'yellow';
  if(/cưỡi |lái máy bay|nhuộm |tô son|lặn biển|nhảy dù|nhảy dây|bơi lội|đan áo|đánh đàn|leo núi|bắn cung|làm bánh|gọt |vá xe/.test(text))return 'review';
  return 'auto';
 }
 function plan(tl,lines,hints){
  const memory=new Map();
  tl.v3=lines.map((l,i)=>{
   const {x,v,d,ci}=l,end=v+d,c=tl.canh[ci],text=x.hien.toLowerCase(),hint=hints?.[i];
   const actors=Object.values(c.P).filter(p=>p.cho&&p.hien.some(([a,b])=>a<end&&b>v));
   const shots=tl.shots.filter(s=>s.ci===ci&&s.t0<end-.001&&s.t1>v+.001);
   const normal=shots.filter(s=>!s.chu&&!s.panel22&&['rong','can','trung','nhom'].includes(s.k));
   const names=actors.map(p=>p.ten);
   const row={i,ci,text:x.hien,names,action:'auto',camera:'Tự chọn',who:'',note:''};
   if(shots.some(s=>s.k==='sanPham'))return {...row,camera:'Cận sản phẩm'};
   const hinted=Array.isArray(hint)&&Object.hasOwn(labels,hint[0])&&Number.isInteger(hint[1])&&actors[hint[1]];
   const p=(hinted&&hint[0]!=='auto'?hinted:null)||actors.find(a=>a.ten===x.ai)||actors.find(a=>a.ten===x.nguoi?.[0]?.ten)||
     actors.find(a=>coTu(text,a.ten.toLowerCase()))||actors.find(a=>normal[0]?.ai?.includes(a.ten))||actors[0];
   const prior=memory.get(p?.ten);
   let key=hinted&&hint[0]!=='auto'?hint[0]:detect(text,prior);
   const review=note=>({...row,action:'review',note});
   if(!p||!normal.length||c.hai||c.sut15)return {...row,camera:shots.some(s=>s.panel22)?'Minh họa':'Góc có sẵn',note:key==='auto'?'':'Kiểm tra nhân vật và góc máy'};
   row.who=p.ten;
   if(key==='dye'&&/(?:không|chưa|chẳng|đừng|khỏi) (?:cần |muốn |phải )?nhuộm/.test(text))return review('Câu phủ định, bỏ động tác nhuộm');
   if(key==='review')return review('Chưa có động tác tương ứng');
   const active=actors.flatMap(a=>(a.props20||[]).filter(e=>e.start<end&&e.stop>v).map(e=>[a,e]))[0];
   if(active)return {...row,who:active[0].ten,action:active[1].key,camera:'Cận động tác'};
   const dental=Object.hasOwn(colors,key)||key==='sting';
   if(dental||props.includes(key)){
    if(x.k!=='ke'||p.di.some(a=>a.t<end&&a.t+a.d>v)||p.vat.filter(a=>a[0]<=v).at(-1)?.[1]||normal.some(s=>s.act212))return review('Đang nói, di chuyển hoặc cầm vật khác');
    if(key==='dye'||props.includes(key)){
     if(d<.55)return review('Câu quá ngắn cho động tác');
     const at=text.search(/nhuộm|quét|phết|bôi/);
     const start=key==='dye'&&at>=0?Math.max(v,Math.min(end-1.25,mocTu15(text,at,l)-.35)):v;
     (p.props20??=[]).push({key,start,stop:end});
    }
    const color=colors[key]||prior;
    if(color){
     const event={start:v,stop:end,key,from:prior||colors.white,color};
     if(key==='dye')event.paint=p.props20.at(-1).start;
     (p.teeth3??=[]).push(event);
     memory.set(p.ten,color);
    }
   }
   if(Object.hasOwn(moods,key))(p.mood22??=[]).push({start:v,stop:end,e:moods[key]});
   if(key==='auto'){
    const a=normal.find(s=>s.act212)?.act212;
    if(!a&&!shots.some(s=>s.odor22||s.panel22)&&!x.nguoi?.some(n=>n.cu15)&&!actors.some(a=>a.di.some(b=>b.t<end&&b.t+b.d>v)))
     row.note='Chỉ diễn cơ bản, kiểm tra minh họa';
   }else{
    for(const s of normal){
     s.k=key==='wide'?'rong':props.includes(key)?'trung':'can';
     s.ai=[p.ten];s.style20='story';
     if(dental)s.focus3=p.ten;
    }
    // After the close-up, reveal the reaction in the same spoken line.
    const reaction=text.search(/(?:bị )?(?:cả làng|mọi người|cả lớp) (?:chê|cười)/);
    if(reaction>0&&actors.length>1&&dental&&key!=='dye'&&d>1.45){
     const cut=Math.max(v+.72,Math.min(end-.65,mocTu15(text,reaction,l)));
     for(const s of normal){
      if(s.t1<=cut)continue;
      const group={...s,t0:Math.max(cut,s.t0),k:'nhom',ai:names,focus3:undefined};
      if(s.t0<cut){s.t1=cut;tl.shots.splice(tl.shots.indexOf(s)+1,0,group)}
      else Object.assign(s,group);
     }
     for(const a of actors)if(a!==p)(a.mood22??=[]).push({start:cut,stop:end,e:'cuoi'});
     row.reaction=true;
    }
   }
   row.action=key;
   row.camera=row.reaction?'Cận → nhóm':dental?'Cận mặt':({can:'Cận',rong:'Toàn',trung:'Trung',nhom:'Nhóm'})[normal[0].k];
   return row;
  });
  // Record carry-over per actor, even if the next scene has a different cast.
  const history=new Map();
  for(const c of tl.canh)for(const p of Object.values(c.P)){
   p.prior3=history.get(p.ten);
   if(p.teeth3)history.set(p.ten,p.teeth3.at(-1).color);
  }
 }
 function face(p,t){
  const e=p.teeth3?.filter(a=>a.start<=t).at(-1);
  if(!e||t>=e.stop)return {tint3:e?.color||p.prior3};
  const u=(t-e.paint)/(e.stop-e.paint);
  return {teeth3:{...e,fill:e.key==='dye'?mem((u-.18)/.64):1},...(e.key==='sting'?{le:mem((t-e.start)*2)}:{})};
 }
 function mouth(g,h){
  g.save();g.translate(512,730);
  const rect=(x,y,w,height,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,height,r);g.fill()};
  rect(-151,-53,302,121,55,'#622039');g.clip();
  rect(-90,32,180,56,28,'#ee7186');
  for(let j=-4;j<4;j++){
   const x=j*35+1,y=-43-Math.abs(j+.5)**2*.72;
   rect(x,y,33,58,8,h.from);
   g.save();g.beginPath();g.rect(-150,-80,300*h.fill,150);g.clip();
   rect(x,y,33,58,8,h.color);rect(x+5,y+12,21,6,3,'#ffffff55');g.restore();
  }
  g.restore();
 }
 return {plan,face,mouth,labels};
})();
