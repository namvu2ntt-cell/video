const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/../web/src/worker.js','utf8');
const html=fs.readFileSync(__dirname+'/../web/src/anime.html','utf8');
for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
const part=src.slice(src.indexOf("if (p === '/api/am/director3'"),src.indexOf("if (p === '/api/am/ve'"));
const route=vm.runInNewContext(src.slice(src.indexOf('async function goiAI'),src.indexOf('async function rawFile'))+
 "(async(req,env,json,err)=>{const p='/api/am/director3';"+part+"})");
const run=(response,rows=[{names:['Mai'],text:'Mai ngạc nhiên'}])=>route({method:'POST',json:async()=>({rows})},{AI:{run:async()=>({response})}},d=>JSON.stringify(d),(msg,status)=>status||400);
(async()=>{
 assert.equal(await run('[["shock",0]]'),'{"plan":[["shock",0]]}');
 for(const bad of ['[["shock",9]]','[["shock",-1]]','[["evil",0]]','[]','invalid'])assert.equal(await run(bad),503);
 assert.equal(await run('',[]),400);
 assert.equal(await run('',[null]),400);
 console.log('V3 AI validation OK');
})();
