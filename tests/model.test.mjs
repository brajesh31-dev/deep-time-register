import test from "node:test";
import assert from "node:assert/strict";
import {
  BOUNDS,PERIODS,span,layout,probe,receipt
}
from "../site/model.mjs";
const source=[538800,486850,443100,419620,358860,298900,251902,201400,
143100,66000,23040,2580,0];
test("exact fixed source and all 78 contiguous ranges",()=>{
  assert.deepEqual(BOUNDS,source);
  let checks=0,probes=0;
  for(let i=0;
  i<source.length;
  i++)for(let j=i+1;
  j<source.length;
  j++){
    const hi=source[i],lo=source[j],r=layout(hi,lo);
    assert.equal(r.length,j-i);
    let prev=0;
    for(const [k,s] of r.entries()){
      const expected=(source[i+k]-source[i+k+1])*600/(hi-lo);
      assert.equal(s.id,i+k);
      assert.ok(Math.abs(s.x-prev)<1e-9);
      assert.ok(Math.abs(s.width-expected)<1e-9);
      prev+=s.width;
      checks++;
    }
    assert.ok(Math.abs(prev-600)<1e-9);
    for(let step=0;
    step<=1000;
    step++){
      let p=probe(hi,lo,step),age=(hi*(1000-step)+lo*step)/1000;
      let oracle=source.findIndex((a,k)=>k<12&&age<=a&&age>source[k+1]);
      if(oracle===-1)oracle=11;
      assert.ok(Math.abs(p.age-age)<1e-8);
      assert.equal(p.period.id,oracle);
      probes++;
    }
  }
  assert.equal(checks,364);
  assert.equal(probes,78078);
});
test("scope combinations and source labels",()=>{
  let n=0;
  for(let s=0;
  s<12;
  s++)for(const mode of ["whole","selected","paleozoic","mesozoic","cenozoic"]){
    const expected=mode==="whole"?[source[0],0]:mode==="selected"?[source[s],
    source[s+1]]:mode==="paleozoic"?[source[0],source[6]]:mode==="mesozoic"?[source[6],
    source[9]]:[source[9],0];
    assert.deepEqual(span(mode,s),expected);
    n++;
  }
  assert.equal(n,60);
  assert.equal(receipt(0).duration,51950);
  assert.equal(receipt(8).duration,77100);
  assert.equal(receipt(10).olderLabel,"23.04");
  assert.equal(receipt(9).olderLabel,"66.00");
  assert.equal(receipt(9).olderError,null);
  assert.equal(PERIODS.length,12);
  assert.throws(()=>span("unknown",0));
  assert.throws(()=>layout(100,110));
  assert.throws(()=>probe(100,0,-1));
});
