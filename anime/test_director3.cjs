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
ctx.sample=read("mau3.txt");
vm.runInContext('('+test.toString()+')()',ctx);
function test(){
 const build=(src,style='v3')=>{
  const k=docKB(src,{style,kieu:'ke'});
  return dungKB(k,k.loi.map(()=>3));
 };
 const tl=build(sample);
 assert.deepEqual(tl.v3.map(r=>r.action),['white','dye','sting','auto']);
 assert(tl.shots.some(s=>s.k==='nhom'));
 const p=tl.canh[0].P['Bà Cố'],e=p.teeth3[1];
 assert.equal(tl.canh[1].P['Bà Cố'].prior3,e.color);
 assert(!tl.canh[2].P['Tuấn'].prior3);
 assert.equal(Director3.face(p,e.paint).teeth3.fill,0);
 assert.equal(Director3.face(p,e.stop-.01).teeth3.fill,1);
 const wrist=[];
 for(let i=0;i<30;i++){
  const t=e.paint+(e.stop-e.paint)*i/30,s=tl.shots.find(s=>s.t1>t);
  const q=dien_(p,t),a=dien(x=>dongTac15(nhipDien(s,[p],p,x,q),p,x,s,[p],q),t);
  assert(a.J.flat().every(Number.isFinite));wrist.push(a.J[8][0]);
 }
 assert(Math.max(...wrist)-Math.min(...wrist)>.04);
 const one=t=>'TÊN: Test\nVAI: Lan = Bạn nữ\nCẢNH: Phòng trọ | Lan\nKỂ: '+t+' | Lan';
 for(const t of ['Lan không nhuộm răng','Lan đang nhuộm tóc','Lan chưa nhuộm răng','Lan nhuộm đen áo','Lan cưỡi ngựa','Lan tô son','Lan đánh đàn','Lan leo núi','Lan đan áo','Lan gọt táo']){
  const x=build(one(t));assert.notEqual(x.v3[0].action,'dye');assert(x.v3[0].note,t)
 }
 const a=one('Lan làm điều bất ngờ.');
 for(const key of ['spray','wash','remote','shoe','paper','tooth','shock','wide','sad','close','smile','cry','yellow']){
  const body=a+'\n#V3 '+JSON.stringify([[key,0]]);
  assert.equal(build(body).v3[0].action,key);
  assert.equal(build(body).noi.length,1);
 }
 assert.equal(build(a+'\n#V3 [["bad",0]]').v3[0].action,'auto');
 assert.equal(build(sample,'explainer').v3,undefined);
 assert.equal(build(sample,'classic').v3,undefined);
 assert.equal(build(one('Lan khoe răng trắng')).canh[0].P.Lan.prior3,undefined);
 console.log('Director V3 OK');
}
