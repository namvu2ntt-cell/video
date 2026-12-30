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
const page=read('../web/src/anime.html');
for(const [,s] of page.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(s);
const js=page.slice(page.indexOf(' function split(text){'),page.indexOf(' const vary='))+page.slice(page.indexOf(' function audit23('),page.indexOf(' function display23('));
vm.runInContext('const vary={checked:true},start23=18,tuy=()=>({style:"auto",kieu:"ke"});'+js+';('+test.toString()+')()',ctx);
function test(){
 const opts=tuy(),src='TÊN: Mẫu\nVAI: Tuấn = Bạn nam; Linh = Bạn nữ\nCẢNH: Lớp học | Tuấn, Linh\nKỂ: Tuấn đi học. | Tuấn\nCẢNH: Phòng trọ | Tuấn\nKỂ: Tuấn học bài. | Tuấn\nCẬN: Sáp thơm [sp_8920d1e24fe645199c1e_115]\nKỂ: Sáp thơm phòng. | Tuấn';
 const rows=split(Array.from({length:6},(_,i)=>src.replace('Mẫu','Phim '+i)).join('\n'));
 audit23(rows);
 assert.equal(rows.length,6);
 assert.equal(new Set(rows.flatMap(r=>r.cast.map(x=>x.signature))).size,12);
 assert(rows[1].notes.some(n=>n.includes('Lời trùng')));
 for(const r of rows){
  const kb=docKB(r.script,opts);
  assert.deepEqual(kb.cast23,r.cast);
  assert(!JSON.stringify(kb.loi).match(/CAST23|sp_/));
  assert.equal(kb.canh.flatMap(c=>c.muc).find(m=>m.sp).sp.size,115);
  const tl=dungKB(kb,kb.loi.map(()=>3));
  assert.equal(tl.canh[0].P['Tuấn'].vai,tl.canh[1].P['Tuấn'].vai);
  assert.equal(vaiGoc(kb.vai.Linh),'ban_nu');
 }
 const raw='Ngày xưa bà tôi thường ngồi ngoài sân giặt quần áo.';
 for(const text of [raw,'KỂ: '+raw,'TÊN: Sân nhà\n#CAST23 888\n'+raw]){
  const k=docKB(text,opts),t=dungKB(k,[3.5]);
  assert.equal(k.canh[0].id,'san_nha_que');
  const p=Object.values(t.canh[0].P)[0];assert.equal(vaiGoc(p.vai),'ba');assert.equal(p.props20[0].key,'wash');
 }
 const custom=src.replace('Bạn nam','bạn nam, áo đỏ, tóc đen');
 const k=docKB(custom,opts),color=VAI[k.vai['Tuấn']].ao;
 const v=docKB('#CAST23 40\n'+custom,opts);
 assert.deepEqual(VAI[v.vai['Tuấn']].ao,color);
 const novel=src.replace('Bạn nam','chuyên gia pha trà');
 const missing=docKB(novel,opts).thieu[0];
 assert.equal(missing.loai,'nguoi');
 assert.equal(docKB(novel+'\n'+veMau(missing),opts).thieu.length,0);
 vary.checked=false;audit23(rows);assert(rows.every(r=>!r.script.includes('CAST23')));
 console.log('Batch V2.3 OK');
}
