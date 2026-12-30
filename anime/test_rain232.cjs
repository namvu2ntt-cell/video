// node anime/test_rain232.cjs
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
 for (const [where,words,expected] of [
  ['Phòng trọ sáng','Tuấn ăn mì.','phong'],
  ['Phòng trọ đêm','Tuấn bật máy lạnh.','phong'],
  ['Phòng trọ đêm mưa','Tuấn ngủ rồi.','mua'],
  ['Phòng trọ','Ngoài trời đang mưa.','mua'],
  ['Phòng trọ','Trời không mưa.','phong'],
  ['Phòng trọ','Tuấn mua áo mưa.','phong']]){
   const kb=docKB('TÊN: Test\nCẢNH: '+where+' | Tuấn\nKỂ: '+words+' | Tuấn',{style:'auto',kieu:'ke'});
   const c=dungKB(kb,[3]).canh[0];
   assert.equal(c.amb,expected,where+' '+words);
 }
 console.log('Rain cues OK');
}
