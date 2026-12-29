import {
  BOUNDS,PERIODS,WIDTH,span,layout,probe,receipt
}
from "./model.mjs";
const $=id=>document.getElementById(id),ns="http://www.w3.org/2000/svg",
colors=["#b8985d","#8a7954","#55776e","#a17752","#6d8191","#aa6751",
"#8d7169","#526c89","#798f91","#cab78a","#b18d63","#dfc7a1"];
const boundary=(label,error)=>label==="0"?"Present (0 Ma)":label+(error?" ± "+error:"")+" Ma",
format=v=>(v/1000).toFixed(3);
for(const p of PERIODS){
  const opt=document.createElement("option");
  opt.value=String(p.id);
  opt.textContent=p.name;
  $("period").append(opt);
}
function segments(group,older,younger,y,height,selected){
  group.replaceChildren();
  for(const item of layout(older,younger)){
    const r=document.createElementNS(ns,"rect");
    r.dataset.period=String(item.id);
    r.setAttribute("x",String(10+item.x));
    r.setAttribute("width",String(item.width));
    r.setAttribute("y",String(y));
    r.setAttribute("height",String(height));
    r.setAttribute("fill",colors[item.id]);
    group.append(r);
    if(item.id===selected){
      const inset=document.createElementNS(ns,"rect");
      inset.setAttribute("x",String(10+item.x));
      inset.setAttribute("width",String(item.width));
      inset.setAttribute("y",String(y+height-4));
      inset.setAttribute("height","4");
      inset.setAttribute("fill","#fff4b4");
      inset.setAttribute("aria-hidden","true");
      group.append(inset);
    }
  }
}
let range=[BOUNDS[0],0];
function probeNow(){
  const step=Number($("probe").value),p=probe(...range,step);
  $("position").textContent=step+" / 1000";
  $("age").textContent=format(p.age)+" Ma";
  $("probePeriod").textContent=p.period.name;
  const x=10+WIDTH*step/1000;
  $("marker").setAttribute("x1",String(x));
  $("marker").setAttribute("x2",String(x));
}
function render(msg){
  const id=Number($("period").value),p=receipt(id);
  range=span($("scope").value,id);
  segments($("contextSegments"),BOUNDS[0],0,10,38,id);
  segments($("focusSegments"),...range,10,56,id);
  $("window").setAttribute("x",String(10+WIDTH*(BOUNDS[0]-range[0])/BOUNDS[0]));
  $("window").setAttribute("width",String(WIDTH*(range[0]-range[1])/BOUNDS[0]));
  $("older").textContent=format(range[0])+" Ma";
  $("younger").textContent=range[1]===0?"Present":format(range[1])+" Ma";
  $("name").textContent=p.name;
  $("era").textContent=p.era;
  $("start").textContent=boundary(p.olderLabel,p.olderError);
  $("end").textContent=boundary(p.youngerLabel,p.youngerError);
  $("duration").textContent=format(p.duration)+" Myr";
  $("share").textContent=p.share.toFixed(3)+"%";
  $("status").textContent=msg;
  for(const b of $("rows").querySelectorAll("button"))b.setAttribute("aria-pressed",
  String(Number(b.dataset.period)===id));
  probeNow();
}
for(const p of PERIODS){
  const tr=document.createElement("tr"),th=document.createElement("th"),
  b=document.createElement("button");
  th.scope="row";
  b.type="button";
  b.dataset.period=String(p.id);
  b.textContent=p.name;
  b.addEventListener("click",()=>{
    $("period").value=p.id;
    render("Period selected from index.");
  });
  th.append(b);
  tr.append(th);
  for(const v of [p.era,boundary(p.olderLabel,p.olderError),boundary(p.youngerLabel,
  p.youngerError),format(p.older-p.younger)]){
    const td=document.createElement("td");
    td.textContent=v;
    tr.append(td);
  }
  $("rows").append(tr);
}
$("period").addEventListener("change",()=>render("Period selection changed."));
$("scope").addEventListener("change",()=>render("Focus range changed."));
$("probe").addEventListener("input",probeNow);
$("reset").addEventListener("click",open);
function open(){
  $("period").value=0;
  $("scope").value="whole";
  $("probe").value=0;
  render("Opening register.");
}
open();
