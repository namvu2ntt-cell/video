// node anime/test_acting212.cjs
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
 const scene='VAI: Tuấn = Bạn nam; Khánh = Bạn nam\nCẢNH: phòng ngủ đêm | Tuấn\n';
 const product='CẬN: Tai nghe [sp_0123456789abcdef1111_115]\nKỂ: Đây là tai nghe.';
 function plan(s,style='auto'){
  const kb=docKB(s,{style,kieu:'duhoc'});
  return dungKB(kb,kb.loi.map(()=>2.6));
 }
 const cases=[
  ['Tuấn nằm trên giường xem phim.','bed'],['Tuấn nằm xem điện thoại.','bed'],
  ['Tuấn ngồi học bài.','study'],['Tuấn ngủ gật trên bàn.','nap'],
  ['Tuấn giật mình tỉnh dậy.','startle'],['Tuấn quay đầu.','turn'],
  ['Tuấn đeo tai nghe có dây.','buds'],['Tuấn giơ sản phẩm.','show'],['Tuấn chỉ tay vào tai nghe.','point']
 ];
 for(const [msg,key] of cases){
  const script=scene+'KỂ: '+msg+'\n'+product;
  const tl=plan(script),actor=tl.canh[0].P.Tuấn;
  assert.equal(actor.acts212?.[0].key,key,msg);
  assert.equal(tl.shots.at(-1).k,'sanPham');
  assert.equal(tl.shots.at(-1).act212,undefined);
  assert.equal(tl.T,plan(script,'classic').T);
  const tl2=plan(script),p=tl2.canh[0].P.Tuấn;
  const at=t=>{
   const shot=tl2.shots.find(s=>s.t1>t),q=dien_(p,t);
   return dien(u=>dongTac15(nhipDien(shot,[p],p,u,q),p,u,shot,[p],q),t);
  };
  const before=at(1.1);
  for(let i=0;i<61;i++)assert(at(i/24).J.flat().every(Number.isFinite),msg);
  assert.deepEqual(at(1.1).J,before.J);
  assert.notDeepEqual(at(.32).J,at(1.3).J);
 }
 const night=plan(scene+'KỂ: Tuấn nằm xem phim.\nKỂ: Đang xem thì tai nghe Bluetooth hết pin.\nKỂ: Tuấn giật mình.');
 assert.deepEqual(night.canh[0].P.Tuấn.acts212.map(a=>a.key),['bed','bed','bed']);
 assert.equal(night.inserts21.length,1);
 for(const line of ['KỂ: Tuấn không đeo tai nghe.','KỂ: Tuấn không ngủ gật.','Khánh: Đêm qua mày lại thức xem phim à?','KỂ: Tuấn cầm sản phẩm.'])
  assert(!plan(scene+line).shots.some(s=>s.act212),line);
 const cls=scene.replace('phòng ngủ đêm','lớp học');
 assert(!plan(cls+'KỂ: Tuấn xem phim.').shots.some(s=>s.act212));
 assert(!plan(scene+'KỂ: Tuấn ngủ gật.','classic').shots.some(s=>s.act212));
 console.log('Acting 2.1.2 OK');
}
