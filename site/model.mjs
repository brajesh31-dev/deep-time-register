export const BOUNDS=Object.freeze([538800,486850,443100,419620,358860,
298900,251902,201400,143100,66000,23040,2580,0]);
const names=["Cambrian","Ordovician","Silurian","Devonian","Carboniferous",
"Permian","Triassic","Jurassic","Cretaceous","Paleogene","Neogene",
"Quaternary"];
const labels=["538.8","486.85","443.1","419.62","358.86","298.9","251.902",
"201.4","143.1","66.00","23.04","2.58","0"];
const errors=["0.6","1.5","0.9","1.36","0.19","0.15","0.024","0.2",
"0.6",null,null,null,null];
export const PERIODS=Object.freeze(names.map((name,i)=>Object.freeze({
  id:i,name,era:i<6?"Paleozoic":i<9?"Mesozoic":"Cenozoic",older:BOUNDS[i],
  younger:BOUNDS[i+1],olderLabel:labels[i],youngerLabel:labels[i+1],
  olderError:errors[i],youngerError:errors[i+1]
})));
export const WIDTH=600;
export function span(mode,selected){
  if(!Number.isInteger(selected)||!PERIODS[selected])throw new RangeError("Unknown period");
  if(mode==="whole")return [BOUNDS[0],0];
  if(mode==="selected")return [BOUNDS[selected],BOUNDS[selected+1]];
  const groups={
    paleozoic:[0,6],mesozoic:[6,9],cenozoic:[9,12]
  };
  if(!Object.hasOwn(groups,mode))throw new RangeError("Unknown scope");
  const [start,end]=groups[mode];
  return [BOUNDS[start],BOUNDS[end]];
}
export function layout(older,younger){
  if(!Number.isInteger(older)||!Number.isInteger(younger)||older<=younger||
    older>BOUNDS[0]||younger<0)throw new RangeError("Invalid age range");
  return PERIODS.flatMap(p=>{
    const hi=Math.min(older,p.older),lo=Math.max(younger,p.younger);
    if(hi<=lo)return [];
    return [{
      ...p,x:WIDTH*(older-hi)/(older-younger),width:WIDTH*(hi-lo)/(older-younger)
    }];
  });
}
export function probe(older,younger,step){
  if(!Number.isInteger(step)||step<0||step>1000)throw new RangeError("Invalid probe");
  const age=older-(older-younger)*step/1000;
  const period=PERIODS.find(p=>age<=p.older&&age>p.younger)??PERIODS[11];
  return {
    age,period
  };
}
export function receipt(id){
  const p=PERIODS[id];
  if(!Number.isInteger(id)||!p)throw new RangeError("Unknown period");
  const duration=p.older-p.younger;
  return {
    ...p,duration,share:duration/BOUNDS[0]*100
  };
}
