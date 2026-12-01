const http=require("http"),fs=require("fs"),path=require("path");
const root=__dirname, data=path.join(root,"data/requests.json"), pub=path.join(root,"public"), port=3000;
function all(){try{return JSON.parse(fs.readFileSync(data,"utf8"))}catch{return []}}
function save(x){fs.writeFileSync(data,JSON.stringify(x,null,2))}
function out(res,n,x,type="application/json"){res.writeHead(n,{"Content-Type":type});res.end(type==="application/json"?JSON.stringify(x):x)}
function read(req){return new Promise((ok,no)=>{let s="";req.on("data",c=>s+=c);req.on("end",()=>{try{ok(JSON.parse(s||"{}"))}catch{no(Error("Invalid JSON"))}})})}
http.createServer(async(req,res)=>{
 const u=new URL(req.url,"http://localhost");
 if(u.pathname==="/api/requests"&&req.method==="GET")return out(res,200,all().sort((a,b)=>b.createdAt.localeCompare(a.createdAt)));
 if(u.pathname==="/api/requests"&&req.method==="POST"){try{let b=await read(req);for(let k of ["name","email","device","issue"])if(!String(b[k]||"").trim())return out(res,400,{error:"Please complete all required fields."});if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(b.email))return out(res,400,{error:"Enter a valid email."});let a=all(),x={id:"RH-"+Date.now().toString().slice(-8),name:b.name.trim(),email:b.email.trim(),device:b.device.trim(),issue:b.issue.trim(),category:b.category||"Other",priority:b.priority||"Normal",status:"Received",createdAt:new Date().toISOString()};a.push(x);save(a);return out(res,201,x)}catch(e){return out(res,400,{error:e.message})}}
 let m=u.pathname.match(/^\/api\/requests\/([^/]+)$/);
 if(m&&req.method==="PATCH"){let a=all(),x=a.find(z=>z.id===m[1]);if(!x)return out(res,404,{error:"Not found"});let b=await read(req);if(!["Received","Diagnosing","Repairing","Ready for pickup","Completed"].includes(b.status))return out(res,400,{error:"Invalid status"});x.status=b.status;save(a);return out(res,200,x)}
 if(m&&req.method==="DELETE"){let a=all(),b=a.filter(z=>z.id!==m[1]);if(a.length===b.length)return out(res,404,{error:"Not found"});save(b);return out(res,200,{success:true})}
 if(u.pathname.startsWith("/api/"))return out(res,404,{error:"API route not found"});
 let f=path.join(pub,u.pathname==="/"?"index.html":decodeURIComponent(u.pathname));if(!f.startsWith(pub))return out(res,403,"Forbidden","text/plain");
 fs.readFile(f,(e,d)=>e?out(res,404,"Not found","text/plain"):out(res,200,d,({".html":"text/html; charset=utf-8",".css":"text/css",".js":"text/javascript"}[path.extname(f)]||"application/octet-stream")));
}).listen(port,()=>console.log("RepairHub running at http://localhost:"+port));
