// node anime/test_motion21.cjs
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
 const scene='VAI: Linh = Bạn nữ; Khánh = Bạn nam\nCẢNH: sân trường | Linh, Khánh\n';
 const script=scene+'Linh: Cho tớ xin số điện thoại được không?\nKhánh: Hả? Số của tớ á?\nLinh: Cậu vừa sút bóng vỡ kính xe bố tớ đấy!\nKhánh: Hả?';
 const run=(s,style='auto')=>dungKB(docKB(s,{style,kieu:'duhoc'}),[3,2,3,1]);
 const tl=run(script),p=tl.canh[0].P.Khánh;
 assert.deepEqual(p.dien15.map(a=>a.k),['shy21','bashful21','recoil21','stun21']);
 assert.deepEqual(tl.shots.filter(s=>s.beat21).map(s=>s.beat21),['shy','shock']);
 assert.equal(tl.inserts21[0].kind,'glass');
 assert.equal(run(script,'classic').inserts21,undefined);
 assert.equal(run(script,'classic').T,tl.T);
 assert.equal(run(scene+'Khánh: Hết pin rồi!').inserts21[0].kind,'battery');
 for(const t of ['Tớ không sút bóng vỡ kính xe.','Tai nghe không hết pin.','Tai nghe chưa hết pin.'])
  assert.equal(run(scene+'Linh: '+t).inserts21,undefined);
 const product=run(scene+'CẬN: Tai nghe [sp_1234567890abcdef1111_100]\nLinh: Tai nghe hết pin rồi!');
 assert.equal(product.shots[0].k,'sanPham');assert.equal(product.inserts21,undefined);
 ENV_=Array(800).fill(.7);
 assert.equal(Director21.mouth(.4,[0,1],0),0);
 assert.equal(Director21.mouth(1,[0,1],1),0);
 for(let i=1;i<tl.shots.length;i++)assert.equal(tl.shots[i].t0,tl.shots[i-1].t1);
 for(let i=0;i<tl.T*24;i++){
  const t=i/24,s=tl.shots.find(a=>a.t1>t),q=dien_(p,t);
  const d=dien(x=>dongTac15(nhipDien(s,[p],p,x,q),p,x,s,[p],q),t);
  assert(d.J.flat().every(Number.isFinite));
 }
 console.log('Motion 2.1 OK');
}
