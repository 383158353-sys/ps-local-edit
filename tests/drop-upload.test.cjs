const test=require('node:test'),assert=require('node:assert/strict');
const {createVoiceServer}=require('../scripts/voice-server.cjs');
async function withServer(run){
  const server=createVoiceServer({dropWindowLauncher:()=>({on(){}})});
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const base='http://127.0.0.1:'+server.address().port;
  const call=(path,body)=>fetch(base+path,{method:'POST',headers:{'X-PS-Local-Voice':'1','Content-Type':'application/json'},body:body==null?undefined:JSON.stringify(body)});
  try{await run(call);}finally{server.closeAllConnections?.();await new Promise(resolve=>server.close(resolve));}
}
const dataUrl=(bytes,mime='image/png')=>'data:'+mime+';base64,'+Buffer.alloc(bytes,7).toString('base64');
test('a dropped image of 60MB (well over the old 10MB cap) is accepted',async()=>{
  await withServer(async call=>{
    const {id}=await (await call('/drop/open')).json();
    const res=await call('/drop/upload?id='+id,{references:[{name:'big.png',data:dataUrl(60*1024*1024)}]});
    assert.equal(res.status,200,JSON.stringify(await res.clone().json()));
  });
});
test('oversized and unsupported images get a specific reason',async()=>{
  await withServer(async call=>{
    const {id}=await (await call('/drop/open')).json();
    let res=await call('/drop/upload?id='+id,{references:[{name:'huge.png',data:dataUrl(101*1024*1024)}]});
    assert.equal(res.status,400);assert.equal((await res.json()).message,'每张图片不超过 100MB。');
    res=await call('/drop/upload?id='+id,{references:[{name:'a.gif',data:dataUrl(10,'image/gif')}]});
    assert.equal(res.status,400);assert.equal((await res.json()).message,'只支持 PNG、JPG、WebP 图片。');
  });
});
test('every drop and pick path uses the same 100MB limit',()=>{
  const fs=require('node:fs');
  for(const file of ['scripts/drop-overlay.ps1','scripts/drop-window.ps1'])assert.match(fs.readFileSync(file,'utf8'),/Length -gt 100MB\)\s*\{\s*throw '每张图片不超过 100MB。'/);
});
