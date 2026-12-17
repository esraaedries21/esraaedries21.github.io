async function api(path,token,options={}){
 const r=await fetch(cloud.url+path,{...options,headers:{apikey:cloud.key,...(token?{Authorization:'Bearer '+token}:{}),'Content-Type':'application/json',...options.headers}})
 if(r.status===429)throw Error('طلبات كتير. استني شوية وحاولي تاني.')
 if(!r.ok&&path.startsWith('/auth/'))throw Error('راجعي البريد وكلمة المرور وتأكدي من تفعيل الحساب من رسالة البريد.')
 if(!r.ok)throw Error('تعذّر الاتصال أو الحفظ ('+r.status+'). راجعي تسجيل الدخول وصلاحيات الحساب.')
 return r.status===204?null:r.json()
}
function upgrade(data){
 if(data)for(const it of [...data.jobs,...data.logos,...data.awards,...data.reviews,...data.jobs.flatMap(j=>j.groups.flatMap(g=>g.items))]){
 if(/^assets\/(?:item|logo)[0-9-]+\.png$/.test(it.img))it.img=it.img.slice(0,-4)+'.webp'
 if(/^assets\/item9-[0-3]\.webp$/.test(it.img)){it.img=it.img.replace('.webp','.jpg');it.w=1012;it.h=1432}
 if(it.url==='https://publuu.com/flip-book/902608/2606017/page/1')it.url=''
 }
 return data
}
async function published(timeout=15000){
 const rows=await api('/rest/v1/portfolio_content?id=eq.live&select=content','',{signal:AbortSignal.timeout(timeout)})
 return upgrade(rows[0]?.content)
}
