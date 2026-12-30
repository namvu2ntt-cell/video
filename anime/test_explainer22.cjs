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
 const make=(body,style='explainer')=>{
  const kb=docKB('TÊN: Test\nVAI: Tuấn = Bạn nam; Khánh = Bạn nam\nCẢNH: Phòng trọ | Tuấn, Khánh\n'+body,{style,kieu:'ke'});
  return dungKB(kb,kb.loi.map(()=>3.2));
 };
 const src='KỂ: Khánh vừa bước vào phòng đã lập tức bịt mũi vì mùi đồ ăn tối qua.';
 for(const style of ['auto','explainer','story','comedy','fast']){
  const tl=make(src,style),p=tl.canh[0].P['Khánh'];
  assert.equal(p.di.length,1);assert.equal(tl.am.filter(a=>a.ten==='buoc').length,3);
  assert.equal(tl.shots[0].k,'rong');assert(tl.shots.some(s=>s.k==='can'));
  assert(p.dien15.some(a=>a.k==='nose22'));assert(tl.shots[0].odor22);
  assert.equal(tl.noi.length,1);
 }
 assert.equal(make('KỂ: Khánh vừa bước vào đã hỏi, phòng mày bán mì từ mấy giờ thế? | Khánh').canh[0].P['Khánh'].di.length,1);
 for(const s of ['Khánh chưa bước vào phòng.','Khánh bước vào năm học mới.','Khánh không bước vào.']){
  assert.equal(make('KỂ: '+s).canh[0].P['Khánh'].di.length,0);
 }
 assert.equal(make(src,'classic').info22,undefined);
 assert.equal(make(src+' | VÀO: Khánh').am.filter(a=>a.ten==='buoc').length,3);
 const tl=make('KỂ: Mùi cũ quay lại.\nCẬN: Sáp thơm [sp_8920d1e24fe645199c1e_100]\nKỂ: Sáp thơm Aumira.\nKỂ: Tinh dầu khuếch tán.\nKỂ: Phòng ngủ, bàn làm việc, tủ đồ và nhà tắm.');
 assert(tl.shots.some(s=>s.panel22?.places.length===0));
 assert(tl.shots.some(s=>s.panel22?.places.length===4&&s.panel22.product));
 assert(tl.shots.filter(s=>s.scent22).length>=2);
 assert.equal(tl.noi.length,4);
 console.log('Explainer 2.2 OK');
}
