import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {test} from "node:test";
import {runInNewContext} from "node:vm";

test("The offline lab serves the correct shell and the tmQM licence in a Pages subdirectory",async()=>{
  const scope="https://example.org/orbital-lab-organometallic/";
  const listeners={};
  const cache=new Map();
  const fakeCache={
    addAll:async requests=>{
      for (const req of requests) cache.set(req.url,req.url);
    },
    match:async target=>cache.get(typeof target==="string"?target:target.url),
  };
  const script=readFileSync(new URL("../public/sw.js",import.meta.url),"utf8");
  runInNewContext(script,{
    self:{registration:{scope},addEventListener:(name,handler)=>{listeners[name]=handler;},skipWaiting:async()=>{}},
    caches:{open:async()=>fakeCache},URL,Request,
    fetch:async()=>{throw Error("offline");},
  });
  let ready;
  listeners.install({waitUntil:promise=>{ready=promise;}});
  await ready;
  function navigate(url){
    let response;
    listeners.fetch({request:{url,mode:"navigate",method:"GET"},respondWith:r=>{response=r;}});
    return response;
  }
  assert.equal(await navigate(scope+"index.html#ai-lab/bond"),scope);
  assert.equal(await navigate(scope+"?source=workbook"),scope);
  const licence=scope+"tmQM-LICENSE.txt";
  assert.equal(await navigate(licence),licence);
  assert.equal(await navigate(scope+"missing.txt"),undefined);
  assert.equal(await navigate("https://example.org/another-app/"),undefined);
});
