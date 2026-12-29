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
 const roles='VAI: An = bạn nam; Bình = nam; Lan = nữ\n';
 const san=roles+'CẢNH: Sân bóng đá | An, Bình\n';
 const line='KỂ: Hôm nay An lấy đà sút bóng lên trời rồi vuốt tóc đầy tự tin.';
 const script=san+line+'\nAn (chống nạnh): Chào cậu!\nCẢNH: Sân trường | Lan, An, Bình\n[Lan: đi]\nLan (vẫy tay): An ơi, cho tớ xin số điện thoại được không?\nLan (chỉ tay): Cậu vừa sút bóng vỡ kính đấy!\nAn (ôm đầu): Hả?';
 const run=(s,t)=>{const k=docKB(s);assert.equal(k.loi.length,t.length);return dungKB(k,t)};
 const times=[5,1.5,2.3,2.2,.8],tl=run(script,times);
 assert.equal(tl.canh[0].sut15.p,'An');
 assert.equal(tl.canh[1].sut15,undefined);
 assert(tl.canh[0].P.Bình.dien15.some(h=>h.k==='ngẩng đầu'));
 assert(tl.canh[0].P.An.dien15.some(h=>h.k==='vuốt tóc'));
 assert.equal(docNgoac('cầm cốc nước').do,'coc');
 assert.equal(docNgoac('chống nạnh').do,undefined);
 const linh=tl.canh[1].P.Lan;
 assert(linh.di[0].t+linh.di[0].d<=linh.noi[0][0]);
 assert.equal(doanC('Số điện thoại của tớ á?'),undefined);
 assert.equal(doanC('Mở máy xem điện thoại'),'xem điện thoại');
 let wave=false,point=false;
 ENV_=Array(1200).fill(.5);
 function sample(t){
  const s=tl.shots.find(s=>s.t1>t),c=tl.canh[s.ci],P=Object.values(c.P);
  const cam=mayQuay(s,c,KHO[c.id],P,t);
  return P.map(p=>{
   const q=dien_(p,t),d=dien(x=>dongTac15(nhipDien(s,P,p,x,q),p,x,s,P,q),t);
   assert(d.J.flat().every(Number.isFinite));
   assert(!q.vat?.(t));
   if(p===linh){wave||=!!d.chao;point||=!!d.chi;}
   if(['can','trung'].includes(s.k)&&s.ai.includes(p.ten))assert(Math.abs(pj(cam,d.vt)[0]-540)<1);
   return d.J;
  });
 }
 const pose=sample(2);
 for(let i=0;i<Math.floor(tl.T*24);i++)sample(i/24);
 assert(wave&&point);assert.deepEqual(sample(2),pose);
 const narrate=s=>run(san+'KỂ: '+s+' | An, Bình',[5]).canh[0];
 const pair=narrate('An vẫy tay, Bình lắc đầu.');
 assert.equal(pair.P.An.dien15[0].k,'vẫy tay');
 assert.equal(pair.P.Bình.dien15[0].k,'lắc đầu');
 assert.equal(narrate('An không sút bóng.').sut15,undefined);
 const neg=narrate('An không vẫy tay.');
 assert(!neg.P.An.dien15&&!neg.P.An.ev.some(e=>e.cu.includes('vẫy tay')));
 assert(!run(roles+'CẢNH: Lớp học | An, Bình\n'+line,[5]).canh[0].sut15);
 assert(!run(san+'An: Bình vừa sút bóng lên trời!',[3]).canh[0].sut15);
 console.log('Motion 1.5 OK');
}
