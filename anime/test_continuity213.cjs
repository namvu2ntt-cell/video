// node anime/test_continuity213.cjs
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
 const close='CẬN: Tai nghe HALFSUN [sp_8920d1e24fe645199c1e_115]';
 const script=`VAI: Tuấn = Bạn nam; Khánh = Bạn nam
CẢNH: Phòng ngủ đêm | Tuấn
KỂ: Tuấn nằm trên giường xem phim.
DIỄN: Tuấn quay đầu thì thấy bố đứng ngay cửa.
CẢNH: Sân trường | Tuấn, Khánh
DIỄN: Tuấn giơ sản phẩm lên.
${close}
Tuấn: Tai nghe có dây HALFSUN.
DIỄN: Tuấn đeo tai nghe.
${close}
Tuấn: Có micro trên dây.
${close}
Tuấn: Tao nghe rõ rồi.
Khánh: Hả?
CẢNH: Lớp học | Tuấn
Tuấn: Vẫn nghe rõ.
DIỄN: Tuấn tháo tai nghe.
Tuấn: Xong rồi.`;
 for(const style of ['auto','comedy','story','fast']){
  const kb=docKB(script,{style,kieu:'duhoc'});
  const tl=dungKB(kb,kb.loi.map(()=>2.5));
  assert.equal(kb.loi.length,7);
  assert.deepEqual(tl.noi.map(n=>n.i),[0,1,2,3,4,5,6]);
  assert(!JSON.stringify([kb.loi,tl.phude]).match(/quay đầu|giơ sản phẩm|đeo tai|tháo tai|sp_/));
  assert(tl.shots.some(s=>s.act212?.door==='bo'));
  assert.deepEqual(tl.shots.filter(s=>s.sp).map(s=>s.view213),['full','mic','full']);
  const shot=tl.shots.find(s=>s.use213);
  assert(shot);
  const {Tuấn:p,Khánh:q}=tl.canh[1].P;
  assert(!Continuity213.on(q,shot.t0));
  assert(Continuity213.on(p,shot.t0));
  assert(Continuity213.on(tl.canh[2].P.Tuấn,tl.noi[5].t));
  assert(!Continuity213.on(p,tl.noi[6].t));
  assert(!Continuity213.on(p,0));
  assert(tl.shots.some(s=>s.punch213));
 }
 console.log('Continuity 2.1.3 OK');
}
