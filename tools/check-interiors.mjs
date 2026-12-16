// In addition to the whole-pack byte audit, verify the complete room roster,
// the WebP frame headers and bounded, non-executable aperture metadata.
import assert from "node:assert/strict";
import fs from "node:fs";
import {createHash} from "node:crypto";
const pack=JSON.parse(fs.readFileSync("pack.json"));
const rows=pack.assets.filter(r=>r.id.startsWith("worlds/interior-"));
assert.equal(rows.length,43);
assert.equal(createHash("sha256").update(JSON.stringify(rows)).digest("hex"),
  "a4443968e49944927f3f76c8644a83735c4ecfdd03bcd0a140ed670ef0c4b6f4","Hub pin mismatch");
const read=(v,ext)=>{
  const path="a/"+v.sha256+"."+ext;
  assert.equal(v.url,pack.base+path);
  const b=fs.readFileSync(path);
  assert.equal(b.length,v.bytes);
  assert.equal(createHash("sha256").update(b).digest("hex"),v.sha256);
  return b;
};
const cues=rows.find(r=>r.id==="worlds/interior-cues@1");
assert.equal(cues.mime,"application/json");
assert.equal(cues.variants.length,1);
assert(cues.variants[0].bytes<=32768);
const {schema,logicalSize,rooms}=JSON.parse(read(cues.variants[0],"json"));
assert.equal(schema,"prometheus.interior-cues/1");
assert.deepEqual(logicalSize,[1774,887]);
assert.equal(Object.keys(rooms).length,42);
let count=0,total=0;
for(const [k,mask] of Object.entries(rooms)){
  assert.match(k,/^[a-z][a-z0-9-]*$/);
  const row=rows.find(r=>r.id==="worlds/interior-"+k+"@1");
  assert.equal(row.mime,"image/webp");
  assert.deepEqual(row.variants.map(v=>v.quality),["low","standard","high"]);
  for(const [i,v] of row.variants.entries()){
    const b=read(v,"webp");
    assert.equal(b.toString("ascii",0,4),"RIFF");
    assert.equal(b.toString("ascii",8,16),"WEBPVP8 ");
    const width=b.readUInt16LE(26)&16383,height=b.readUInt16LE(28)&16383;
    assert.equal(width,[896,1280,1774][i]);
    assert.equal(width,2*height);
    assert.equal(width,v.width);
    assert.equal(height,v.height);
    assert(b.length<[180000,420000,780000][i]);
    count++;total+=b.length;
  }
  for(const path of [mask.openings,...mask.pools])assert.match(path,/^[MmZzLlHhVvCcSsQqTtAa0-9,. +\-]*$/);
  for(const [x,y] of [...mask.lamps,...mask.glints,...mask.flows,...mask.foliage,...(mask.audio?[mask.audio]:[])])
    assert(x>=0&&x<=1774&&y>=0&&y<=887,k);
}
console.log("INTERIORS_OK",count,"WebPs,",total,"bytes, 42 cue records");
