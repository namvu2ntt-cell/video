// Chạy bằng node anime/test_motion15.cjs. Không cần GPU, mạng hoặc giọng đọc.
// Chỉ kiểm tra kịch bản, timeline và khớp; kiểm tra hình cuối trong Chromium.
const fs = require('node:fs'), vm = require('node:vm'), path = require('node:path');
const read = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const canvas = new Proxy(()=>canvas,{get:(_,key)=>key===Symbol.toPrimitive?()=>0:key==='width'?20:canvas});
const ctx = vm.createContext({
  assert: require('node:assert/strict'), console,
  document:{createElement:()=>({getContext:()=>canvas})}
});
ctx.window = ctx;
for (const [,f] of read('phim.html').matchAll(/src="([\w-]+\.js)"/g))
  vm.runInContext(read(f),ctx,{filename:f});
vm.runInContext('('+test.toString()+')()',ctx);
function test(){
 const run=(t,style='auto')=>{
  const k=docKB('VAI: Tuấn = bạn nam\nCẢNH: Phòng khách | Tuấn\nKỂ: Tuấn '+t+'.',{style});
  const tl=dungKB(k,[4]);ENV_=[.5];
  return [tl,tl.canh[0].P.Tuấn];
 };
 const cases={paper:'nhìn tờ giấy, rồi anh xé lấy một nửa',wash:'nhúng áo vào thau nước xanh lè',tooth:'đánh răng sáng tối',remote:'bật máy lạnh 18 độ ngủ cho mát',spray:'xịt thơm phòng',shoe:'cọ giày bằng bàn chải'};
 for(const [key,t] of Object.entries(cases)){
  const [tl,p]=run(t);
  assert.equal(p.props20?.[0]?.key,key,t);
  for(let i=0;i<96;i++){
   const t=i/24,s=tl.shots.find(a=>a.t1>t),q=dien_(p,t);
   const d=dien(x=>dongTac15(nhipDien(s,[p],p,x,q),p,x,s,[p],q),t);
   assert(d.J.flat().every(Number.isFinite));
   Motion20.draw(document.createElement('canvas').getContext('2d'),mayQuay(s,tl.canh[0],KHO.phong_khach,[p],t),[{p,d}],t);
  }
 }
 assert(!run('không đánh răng')[1].props20);
 assert(!run('đánh răng','classic')[1].props20);
 assert.equal(run('đánh răng rồi xịt thơm phòng')[1].props20.length,2);
 assert.equal(run('giật mình!')[0].shots[0].style20,'comedy');
 for(const mode of ['story','fast','comedy','auto']){
  const [tl]=run('nhìn lên trời',mode);
  assert.equal(tl.T,run('nhìn lên trời','classic')[0].T);
  assert(tl.shots.every((s,i)=>s.t1>s.t0&&(!i||s.t0===tl.shots[i-1].t1)));
 }
 const cast='VAI: Tuấn = bạn nam; Lan = nữ\nCẢNH: Phòng khách | Tuấn, Lan\nKỂ: Lan đánh răng trước khi đi học.';
 const group=dungKB(docKB(cast,{style:'auto',kieu:'ke'}),[3]).canh[0].P;
 assert.equal(group.Lan.props20[0].key,'tooth');
 assert(!group.Tuấn?.props20);
 const manual=dungKB(docKB(cast+' | Lan (chống nạnh); Tuấn',{style:'auto',kieu:'ke'}),[3]);
 assert(!manual.canh[0].P.Lan.props20);
 console.log('Motion 2.0 OK');
}
