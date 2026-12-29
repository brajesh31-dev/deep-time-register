const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),
http=require("node:http"),{
  chromium
}
=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/deep-time-register/",
known=new Set(fs.readdirSync(root,{
  recursive:true
}).filter(f=>fs.statSync(path.join(root,f)).isFile())),mime={
  ".html":"text/html",".mjs":"text/javascript",".css":"text/css",".svg":"image/svg+xml",
  ".xml":"application/xml",".txt":"text/plain"
};
const server=http.createServer((req,res)=>{
  let u=new URL(req.url,"http://localhost"),file=u.pathname===prefix?"index.html":
    u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):"";
  let ok=known.has(file);
  if(!ok)file="404.html";
  res.writeHead(ok?200:404,{
    "Content-Type":mime[path.extname(file)]||"text/plain"
  });
  res.end(fs.readFileSync(path.join(root,file)));
});
async function run(browser,url,width,motion){
  const c=await browser.newContext({
    viewport:{
      width,height:900
    },hasTouch:width<=390,reducedMotion:motion
  }),p=await c.newPage(),errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  assert.equal((await p.goto(url)).status(),200);
  const read=id=>p.locator("#"+id).textContent(),attr=async(id,k)=>Number(await p.locator("#"+id).getAttribute(k)),
  near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7),seg=()=>p.locator("#focusSegments rect[data-period]");
  await p.waitForFunction(()=>document.getElementById("rows").children.length===12);
  assert.equal(await seg().count(),12);
  assert.equal(await read("name"),"Cambrian");
  assert.equal(await read("start"),"538.8 ± 0.6 Ma");
  assert.equal(await read("duration"),"51.950 Myr");
  assert.equal(await read("share"),"9.642%");
  near(await attr("window","width"),600);
  assert.equal(await read("age"),"538.800 Ma");
  await p.locator("#probe").focus();
  await p.keyboard.press("End");
  assert.equal(await read("age"),"0.000 Ma");
  assert.equal(await read("probePeriod"),"Quaternary");
  near(await attr("marker","x1"),610);
  await p.locator("#scope").selectOption({
    value:"mesozoic"
  });
  assert.equal(await seg().count(),3);
  assert.equal(await read("older"),"251.902 Ma");
  assert.equal(await read("younger"),"66.000 Ma");
  assert.equal(await read("probePeriod"),"Paleogene");
  const geometry=await seg().evaluateAll(es=>es.map(e=>[Number(e.dataset.period),
  Number(e.getAttribute("x")),Number(e.getAttribute("width"))]));
  assert.deepEqual(geometry.map(x=>x[0]),[6,7,8]);
  near(geometry[0][1],10);
  near(geometry[0][2],162.99555679874342);
  near(geometry[1][2],188.16365611989113);
  near(geometry[2][2],248.84078708136545);
  near(await attr("window","width"),600*185902/538800);
  await p.locator("#probe").fill("500");
  assert.equal(await read("age"),"158.951 Ma");
  assert.equal(await read("probePeriod"),"Jurassic");
  near(await attr("marker","x1"),310);
  const target=p.locator('#rows button[data-period="8"]');
  if(width<=390)await target.tap();
  else await target.click();
  assert.equal(await read("name"),"Cretaceous");
  assert.equal(await read("duration"),"77.100 Myr");
  assert.equal(await read("start"),"143.1 ± 0.6 Ma");
  assert.equal(await read("end"),"66.00 Ma");
  assert.equal(await read("share"),"14.310%");
  assert.equal(await seg().count(),3);
  await p.locator("#scope").selectOption({
    value:"selected"
  });
  assert.equal(await seg().count(),1);
  near(Number(await seg().first().getAttribute("width")),600);
  assert.equal(await read("age"),"104.550 Ma");
  assert.equal(await read("probePeriod"),"Cretaceous");
  await p.locator("#period").selectOption({
    value:"10"
  });
  assert.equal(await read("start"),"23.04 Ma");
  assert.equal(await read("duration"),"20.460 Myr");
  assert.equal(await read("age"),"12.810 Ma");
  await p.locator("#reset").click();
  assert.equal(await seg().count(),12);
  assert.equal(await p.locator("#period").inputValue(),"0");
  assert.equal(await p.locator("#scope").inputValue(),"whole");
  assert.equal(await p.locator("#probe").inputValue(),"0");
  assert.equal(await read("age"),"538.800 Ma");
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.equal((await p.goto(url+"absent")).status(),404);
  assert.deepEqual(errors,[]);
  await c.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH);
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  let browser=await chromium.launch({
    executablePath:process.env.CHROMIUM_PATH,headless:true,args:["--no-sandbox"]
  });
  try{
    for(let width of [1280,768,390,320])for(let motion of ["reduce","no-preference"])await run(browser,
    "http://127.0.0.1:"+server.address().port+prefix,width,motion);
  }
  finally{
    await browser.close();
    server.close();
  }
})().catch(e=>{
  console.error(e);
  server.close();
  process.exitCode=1;
});
