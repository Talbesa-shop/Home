const API="https://svdlrnpdpfvxsbwrjepj.supabase.co/functions/v1/shop"; // the Supabase function
const SZ=["S","M","L","XL"],SHIP=60,FREE=1500,ST=["new","confirmed","shipped","delivered","cancelled"];
const HEX={Black:"#1c1c22",White:"#f1f1f1",Cobalt:"#2641d9",Sand:"#cdb98f",Olive:"#6b7343",Red:"#c9302c",Grey:"#8b8f99"};
const CN={Black:"أسود",White:"أبيض",Cobalt:"أزرق",Sand:"رملي",Olive:"زيتي",Red:"أحمر",Grey:"رمادي"};
const SH={tee:'<path d="M30 20l20-8c3 8 17 8 20 0l20 8 14 22-16 8-6-8v50H38V42l-6 8-16-8z"/>',
hoodie:'<path d="M32 22l18-10c3 6 17 6 20 0l18 10 14 40-14 4-4-12v46H36V54l-4 12-14-4z"/><path d="M50 12c2 14 18 14 20 0" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="3"/>',
pants:'<path d="M34 14h52l6 92H66L60 50l-6 56H28z"/>'};
const TX={en:{h1:'Pick it.<br><span>Wear it.</span>',sub:'Choose your piece, size and colour. Pay when it arrives.',p1:'Cash on delivery',p2:'Free delivery over 1,500 EGP',p3:'Exchange within 7 days',All:'All',tee:'Tops',hoodie:'Hoodies',pants:'Bottoms',cart:'Cart',yc:'Your cart',empty:'Your cart is empty. Pick something you like.',add:'Add to cart',added:'Added',max:'Max in stock',sold:'Sold out',left:'Only {n} left',lim:'Limited',items:'Items',del:'Delivery',free:'Free',total:'Total',go:'Continue to order',dd:'Delivery details',name:'Full name',phone:'Phone number',city:'City',addr:'Street address',notes:'Notes (optional)',cod:'Pay cash on delivery.',place:'Place order',back:'Back to cart',thanks:'Thank you',ordno:'Your order number is',confirm:'Send the summary below to confirm it.',saved:'Your order was saved.',demo:'Demo mode: this order was not saved to a database.',e1:'Fill in your name, city and address.',e2:'Enter a valid Egyptian mobile number, like 01012345678.',e3:'Could not place the order. Some items may be sold out. Review your cart and try again.',copy:'Copy order summary',copied:'Copied',newo:'Start a new order',egp:'EGP',d:'d',foot:'Talbesa. Prices in Egyptian pounds (EGP).',
adm:'Admin',pw:'Password',login:'Log in',wrong:'Wrong password.',locked:'Too many tries. Wait a bit.',close:'Close',logout:'Log out',prods:'Products',ords:'Orders',newp:'Add a product',nen:'Name (English)',nar:'Name (Arabic)',type:'Type',price:'Price (EGP)',cols:'Colours',stock:'Stock per size (0 = not available)',limu:'Limited time, ends at (optional)',active:'Visible in shop',save:'Save',savedok:'Saved',delete:'Delete',sure:'Tap again to delete',noo:'No orders yet.',e5:'Add a name, a price and at least one colour.',st_new:'New',st_confirmed:'Confirmed',st_shipped:'Shipped',st_delivered:'Delivered',st_cancelled:'Cancelled',tip:'Demo password: demo',signup:'Create account',needlogin:'Create an account to place your order. Already have one? Tap Log in.',acct:'My account',hello:'Hello',myords:'My orders',e6:'Wrong phone number or password.',e7:'This phone number already has an account. Log in instead.',e8:'Enter your name, a valid Egyptian mobile number and a password of at least 6 characters.',noords2:'You have not ordered yet.',logoutu:'Log out',dnote:'Demo: your account is saved in this browser only.',cat:'Category',cats:'Categories',newc:'Add a category',photos:'Photos',addph:'+ Add photos',uploading:'Preparing photos...',e9:'This category still has products. Move or delete them first.',e10:'Add a category first (Categories tab).',e11:'Could not read that photo. Try a JPG or PNG.',e5c:'Type a category name.',phnote:'The first photo is the main one (up to 6).',rm:'Remove'},
ar:{h1:'اختارها.<br><span>البسها.</span>',sub:'اختار القطعة والمقاس واللون، وادفع عند الاستلام.',p1:'الدفع عند الاستلام',p2:'شحن مجاني فوق 1,500 ج.م',p3:'استبدال خلال 7 أيام',All:'الكل',tee:'تيشيرتات',hoodie:'هوديز',pants:'بناطيل',cart:'السلة',yc:'سلتك',empty:'سلتك فاضية. اختار حاجة تعجبك.',add:'أضف للسلة',added:'تمت الإضافة',max:'وصلت للحد الأقصى',sold:'نفد',left:'باقي {n} فقط',lim:'لفترة محدودة',items:'المنتجات',del:'الشحن',free:'مجاني',total:'الإجمالي',go:'متابعة الطلب',dd:'بيانات التوصيل',name:'الاسم بالكامل',phone:'رقم الموبايل',city:'المدينة',addr:'العنوان',notes:'ملاحظات (اختياري)',cod:'الدفع كاش عند الاستلام.',place:'تأكيد الطلب',back:'الرجوع للسلة',thanks:'شكراً لك',ordno:'رقم طلبك',confirm:'ابعت الملخص ده لتأكيد الطلب.',saved:'تم حفظ طلبك.',demo:'نسخة تجريبية: الطلب ده لم يُحفظ في قاعدة بيانات.',e1:'اكتب اسمك والمدينة والعنوان.',e2:'اكتب رقم موبايل مصري صحيح، مثل 01012345678.',e3:'تعذر إتمام الطلب. ممكن بعض المنتجات خلصت. راجع سلتك وحاول تاني.',copy:'انسخ ملخص الطلب',copied:'تم النسخ',newo:'طلب جديد',egp:'ج.م',d:'ي',foot:'Talbesa. الأسعار بالجنيه المصري.',
adm:'لوحة التحكم',pw:'كلمة السر',login:'دخول',wrong:'كلمة السر غلط.',locked:'محاولات كتير. استنى شوية.',close:'إغلاق',logout:'تسجيل خروج',prods:'المنتجات',ords:'الطلبات',newp:'إضافة منتج',nen:'الاسم (إنجليزي)',nar:'الاسم (عربي)',type:'النوع',price:'السعر (ج.م)',cols:'الألوان',stock:'المخزون لكل مقاس (0 = غير متاح)',limu:'عرض محدود، ينتهي في (اختياري)',active:'ظاهر في المتجر',save:'حفظ',savedok:'تم الحفظ',delete:'حذف',sure:'اضغط تاني للحذف',noo:'مفيش طلبات لسه.',e5:'اكتب اسماً وسعراً ولوناً واحداً على الأقل.',st_new:'جديد',st_confirmed:'مؤكد',st_shipped:'تم الشحن',st_delivered:'تم التسليم',st_cancelled:'ملغي',tip:'كلمة سر التجربة: demo',signup:'إنشاء حساب',needlogin:'اعمل حساب علشان تكمّل طلبك. عندك حساب؟ اضغط دخول.',acct:'حسابي',hello:'أهلاً',myords:'طلباتي',e6:'رقم الموبايل أو كلمة السر غلط.',e7:'الرقم ده عنده حساب بالفعل. سجّل دخولك.',e8:'اكتب اسمك ورقم موبايل مصري صحيح وكلمة سر 6 حروف على الأقل.',noords2:'لسه ماطلبتش حاجة.',logoutu:'تسجيل خروج',dnote:'نسخة تجريبية: الحساب بيتحفظ في المتصفح ده بس.',cat:'القسم',cats:'الأقسام',newc:'إضافة قسم',photos:'الصور',addph:'+ إضافة صور',uploading:'جاري تجهيز الصور...',e9:'القسم ده لسه فيه منتجات. انقلها أو احذفها الأول.',e10:'أضف قسم الأول (من تبويب الأقسام).',e11:'مقدرتش أقرأ الصورة دي. جرّب JPG أو PNG.',e5c:'اكتب اسم القسم.',phnote:'أول صورة هي الصورة الرئيسية (حتى 6).',rm:'حذف'}};
let L="en";try{L=localStorage.getItem("l")||(/^ar/i.test(navigator.language)?"ar":"en")}catch(e){}
let P=[],CATS=[],cart=[],cat="All",sel={},step="cart",adminTok=null,demo=false,loaded=false,atab="p",AD=null,user=null,userTok=null,authMode="login",afterAuth="acct",myO=[];
const $=i=>document.getElementById(i),t=k=>TX[L][k]??TX.en[k]??k,
esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),
nm=x=>x.n[L]||x.n.en,cn=c=>L=="ar"?CN[c]:c,money=n=>n+" "+t("egp"),
sum=()=>{const s=cart.reduce((a,i)=>a+i.p*i.q,0),sh=!s||s>=FREE?0:SHIP;return{s,sh,t:s+sh}},
inCart=(id,z)=>cart.filter(i=>i.id==id&&i.s==z).reduce((a,i)=>a+i.q,0),
firstSz=x=>x.stock.M>0?"M":SZ.find(z=>x.stock[z]>0)||null;
function toast(m){const e=$("toast");e.textContent=m;e.classList.add("show");clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove("show"),1800)}

function normPhone(p){p=String(p||"").replace(/[\s-]/g,"").replace(/^\+?20(?=1)/,"0");if(/^1[0125]\d{8}$/.test(p))p="0"+p;return /^01[0125]\d{8}$/.test(p)?p:null}
const acctLabel=()=>$("acct").textContent=user?user.name.split(" ")[0]:t("login");
async function loadMyOrders(){try{myO=await call("/api/my-orders")}catch(e){myO=[]}}
function prefill(){const f=$("f");if(!user||!f)return;const v={n:user.name,p:user.phone,c:user.city,a:user.address};for(const k in v)f.querySelector(`[name=${k}]`).value=v[k]||""}
// ---------- data: real server if present, otherwise in-memory demo ----------
const guessShape=n=>/bottom|pant|trouser|jean|short|skirt|بنطل|شورت|جينز|تنورة/i.test(n)?"pants":/hood|jacket|coat|sweat|jumper|هود|جاكيت|سويت|بالطو/i.test(n)?"hoodie":"tee";
const mk=(id,en,ar,t,p,col,st,lim)=>({id,n:{en,ar},shape:t,cat:{tee:1,hoodie:2,pants:3}[t],imgs:[],p,col,stock:{S:st[0],M:st[1],L:st[2],XL:st[3]},lim:lim||null,active:true});
const D={o:[],u:[],c:[{id:1,n:{en:"Tops",ar:"تيشيرتات"}},{id:2,n:{en:"Hoodies",ar:"هوديز"}},{id:3,n:{en:"Bottoms",ar:"بناطيل"}}],i:{},ic:0,p:[mk(1,"Everyday tee","تيشيرت يومي","tee",350,["White","Black","Cobalt","Sand"],[12,20,15,6]),
mk(2,"Oversized tee","تيشيرت أوفرسايز","tee",420,["Black","Grey","Olive"],[0,8,10,4]),
mk(3,"Pullover hoodie","هودي بولوفر","hoodie",850,["Black","Grey","Cobalt","Red"],[5,9,7,2]),
mk(4,"Zip hoodie","هودي بسوستة","hoodie",950,["Olive","Black","Sand"],[3,6,6,0]),
mk(5,"Cargo pants","بنطلون كارجو","pants",780,["Olive","Black","Sand"],[4,10,9,5]),
mk(6,"Sweatpants","بنطلون رياضي","pants",600,["Grey","Black","Cobalt"],[8,12,10,6]),
mk(7,"Polo shirt","تيشيرت بولو","tee",480,["White","Cobalt","Red"],[6,9,9,3]),
mk(8,"Heavy hoodie","هودي تقيل","hoodie",1100,["Black","Red","Grey"],[2,3,4,1],new Date(Date.now()+2.2*864e5).toISOString())]};
try{const z=JSON.parse(localStorage.getItem("demo")||"null");if(z){D.u=z.u||[];D.o=z.o||[]}}catch(e){}
const sv=()=>{try{localStorage.setItem("demo",JSON.stringify({u:D.u,o:D.o}))}catch(e){}};
function fake(path,m,b){
 const live=p=>p.active&&(!p.lim||new Date(p.lim)>Date.now());
 const me=()=>D.u.find(x=>"u"+x.id==userTok),pub=u=>({id:u.id,name:u.name,phone:u.phone,city:u.city,address:u.address});
 if(path=="/api/register"){const ph=normPhone(b.phone);if(!ph||!String(b.name||"").trim()||String(b.password||"").length<6)throw 400;if(D.u.some(x=>x.phone==ph))throw 409;
  const u={id:D.u.length+1,name:b.name.trim(),phone:ph,pw:b.password,city:"",address:""};D.u.push(u);sv();return{token:"u"+u.id,user:pub(u)}}
 if(path=="/api/login"){const u=D.u.find(x=>x.phone==normPhone(b.phone)&&x.pw==b.password);if(!u)throw 401;return{token:"u"+u.id,user:pub(u)}}
 if(path=="/api/me"){if(!me())throw 401;return pub(me())}
 if(path=="/api/my-orders"){if(!me())throw 401;return D.o.filter(o=>o.user_id==me().id)}
 if(path=="/api/logout")return{ok:1};
 if(path=="/api/products")return D.p.filter(live);
 if(path=="/api/categories")return D.c;
 if(path=="/api/orders"){if(!me())throw 401;const need={},rows=[];let sub=0;
  for(const i of b.items){const p=D.p.find(x=>x.id==i.id&&live(x));if(!p||!p.col.includes(i.color)||!SZ.includes(i.size)||!(i.qty>0))throw 400;
   const k=p.id+i.size;need[k]=(need[k]||0)+i.qty;if(need[k]>p.stock[i.size])throw 409;sub+=p.p*i.qty;rows.push({product_id:p.id,name_en:p.n.en,name_ar:p.n.ar,size:i.size,color:i.color,qty:i.qty})}
  rows.forEach(r=>D.p.find(x=>x.id==r.product_id).stock[r.size]-=r.qty);
  const sh=sub>=FREE?0:SHIP,code="TLB-"+(1000+Math.floor(Math.random()*9000));
  me().city=b.city;me().address=b.address;D.o.unshift({user_id:me().id,code,customer_name:b.name,phone:b.phone,city:b.city,address:b.address,notes:b.notes,total:sub+sh,status:"new",created_at:new Date().toISOString().slice(0,19).replace("T"," "),items:rows});sv();return{code,total:sub+sh}}
 if(path=="/api/admin/login"){if(b.password!=="demo")throw 401;return{token:"demo"}}
 if(!adminTok)throw 401;
 if(path=="/api/admin/data")return{cats:D.c,products:D.p,orders:D.o};
 if(path=="/api/admin/product"&&m=="POST"){const x=D.p.find(p=>p.id==b.id),ct=D.c.find(c=>c.id==b.cat);if(!ct)throw 400;const v={...b,cat:ct.id,n:{en:b.n.en||b.n.ar,ar:b.n.ar||b.n.en}};
  if(x)Object.assign(x,v);else{v.id=Math.max(0,...D.p.map(p=>p.id))+1;v.shape=guessShape(ct.n.en+" "+ct.n.ar+" "+v.n.en);v.imgs=[];D.p.push(v)}return{id:v.id}}
 if(path=="/api/admin/category"&&m=="POST"){if(!(b.n.en||b.n.ar))throw 400;const x=D.c.find(c=>c.id==b.id),n={en:b.n.en||b.n.ar,ar:b.n.ar||b.n.en};if(x)x.n=n;else D.c.push({id:Math.max(0,...D.c.map(c=>c.id))+1,n});return{ok:1}}
 if(path.startsWith("/api/admin/category/")&&m=="DELETE"){const id=+path.split("/").pop();if(D.p.some(p=>p.cat==id))throw 409;D.c=D.c.filter(c=>c.id!=id);return{ok:1}}
 if(path=="/api/admin/image"&&m=="POST"){const p=D.p.find(x=>x.id==b.product_id);if(!p||!/^data:image\//.test(b.data)||p.imgs.length>=6)throw 400;const id=++D.ic;p.imgs.push({id,url:b.data});return{id}}
 if(path.startsWith("/api/admin/image/")&&m=="DELETE"){const id=+path.split("/").pop();D.p.forEach(p=>p.imgs=p.imgs.filter(i=>i.id!=id));return{ok:1}}
 if(path.startsWith("/api/admin/product/")&&m=="DELETE"){D.p=D.p.filter(p=>p.id!=path.split("/").pop());return{ok:1}}
 if(path.startsWith("/api/admin/order/")){const o=D.o.find(x=>x.code==path.split("/").pop());if(!o||o.status=="cancelled")throw 400;o.status=b.status;sv();
  if(b.status=="cancelled")o.items.forEach(i=>{const p=D.p.find(x=>x.id==i.product_id);if(p)p.stock[i.size]+=i.qty});return{ok:1}}
 throw 404}
async function call(path,m="GET",b){
 if(demo)return JSON.parse(JSON.stringify(fake(path,m,b)));
 const r=await fetch(API+path,{method:m,headers:{"Content-Type":"application/json",...(adminTok?{"x-admin-token":adminTok}:{}),...(userTok?{"x-user-token":userTok}:{})},body:b?JSON.stringify(b):undefined});
 if(!r.ok)throw r.status;return r.json()}
async function loadProducts(){
 const get=()=>Promise.all([call("/api/products"),call("/api/categories")]);
 try{[P,CATS]=await get();loaded=true}catch(e){if(loaded)return;demo=true;loaded=true;[P,CATS]=await get()}
 P.forEach(x=>{const s=sel[x.id];if(!s||!x.col.includes(s.c))sel[x.id]={s:firstSz(x),c:x.col[0]};else if(!(x.stock[s.s]>0))s.s=firstSz(x)});if(cat!="All"&&!CATS.some(c=>String(c.id)==cat))cat="All";tabs();grid()}

// ---------- shop ----------
function applyLang(){document.documentElement.lang=L;document.documentElement.dir=L=="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-t]").forEach(e=>e.innerHTML=t(e.dataset.t));$("lang").textContent=L=="ar"?"EN":"عربي";acctLabel();
 tabs();grid();render();if($("adm").classList.contains("open"))adminRender()}
function tabs(){$("tabs").innerHTML=[{id:"All"},...CATS].map(c=>`<button data-c="${c.id}" aria-pressed="${String(c.id)==cat}">${c.n?esc(c.n[L]||c.n.en):t("All")}</button>`).join("")}
function artHTML(x,s){const b=x.lim?`<span class="badge">${t("lim")} <b data-lim="${esc(x.lim)}"></b></span>`:"",n=(x.imgs||[]).length;
 if(n){const k=Math.min(s.i||0,n-1);return `<div class="art has">${b}<div class="sway ph-wrap"><svg class="hook" viewBox="0 0 40 34" aria-hidden="true"><path d="M20 34V22c0-6 8-6 8-12s-8-5-8 1"/></svg><img class="ph" src="${x.imgs[k].url}" alt="${esc(nm(x))}" loading="lazy"></div>${n>1?`<div class="dots">${x.imgs.map((_,j)=>`<button data-i="${j}" aria-label="${j+1}" aria-pressed="${j==k}"></button>`).join("")}</div>`:""}</div>`}
 return `<div class="art">${b}<svg class="sway" viewBox="0 0 120 130" aria-hidden="true"><g class="hk"><path d="M60 30V19c0-7 9-7 9-13s-9-5-9 1"/><path d="M60 30L22 54M60 30L98 54"/></g><g transform="translate(60 28) scale(.84) translate(-60 0)" fill="${HEX[s.c]}" stroke="rgba(255,255,255,.3)" stroke-width="1.6">${SH[x.shape]||SH.tee}</g></svg></div>`}
function card(x){const s=sel[x.id]||(sel[x.id]={s:firstSz(x),c:x.col[0]}),left=s.s?x.stock[s.s]:0,out=!s.s;
 return `<article class="p" data-id="${x.id}">${artHTML(x,s)}
<div class="info"><div class="row"><span class="name">${esc(nm(x))}</span><span class="price">${money(x.p)}</span></div>
<div class="opts" role="group">${SZ.map(z=>`<button class="sz" data-s="${z}" aria-pressed="${s.s==z}"${x.stock[z]>0?"":" disabled"}>${z}</button>`).join("")}</div>
${left>0&&left<=3?`<small class="low">${t("left").replace("{n}",left)}</small>`:""}
<div class="opts" role="group">${x.col.map(c=>`<button class="dot" data-k="${c}" title="${cn(c)}" aria-label="${cn(c)}" aria-pressed="${s.c==c}" style="background:${HEX[c]}"></button>`).join("")}<small>${cn(s.c)}</small></div>
<button class="add" data-add="1"${out?" disabled":""}>${out?t("sold"):t("add")}</button></div></article>`}
function grid(){$("grid").innerHTML=P.filter(x=>cat=="All"||String(x.cat)==cat).map(card).join("");tick()}
function tick(){document.querySelectorAll("[data-lim]").forEach(e=>{const s=Math.floor((new Date(e.dataset.lim)-Date.now())/1e3);
 if(s<=0){if(!tick.r){tick.r=1;loadProducts().finally(()=>tick.r=0)}return}
 const d=Math.floor(s/86400),p=n=>String(n).padStart(2,"0");e.textContent=(d?d+t("d")+" ":"")+p(Math.floor(s%86400/3600))+":"+p(Math.floor(s%3600/60))+":"+p(s%60)})}
setInterval(tick,1000);

function render(){const c=cart.reduce((a,i)=>a+i.q,0),T=sum();$("cnt").textContent=c;saveCart();$("title").textContent=t(step=="cart"?"yc":step=="form"?"dd":step=="auth"?(authMode=="login"?"login":"signup"):step=="acct"?"acct":"thanks");
 if(step=="cart"){$("body").innerHTML=cart.length?cart.map((i,k)=>`<div class="it"><div class="sw" style="background:${HEX[i.c]}"></div><div><div class="name">${esc(nm(i))}</div><small>${cn(i.c)}, ${i.s}</small><small>${money(i.p)}</small></div><div class="q"><button data-m="${k}" aria-label="-">−</button><span>${i.q}</span><button data-pl="${k}" aria-label="+">+</button></div></div>`).join(""):`<p class="empty">${t("empty")}</p>`;
  $("foot").innerHTML=cart.length?`<div class="tot"><span>${t("items")}</span><span>${money(T.s)}</span></div><div class="tot"><span>${t("del")}</span><span>${T.sh?money(T.sh):t("free")}</span></div><div class="tot g"><span>${t("total")}</span><span>${money(T.t)}</span></div><button class="go" style="width:100%;margin-top:12px" data-go="form">${t("go")}</button>`:""}
 else if(step=="form"){$("body").innerHTML=`<div id="f" style="display:grid;gap:10px"><label>${t("name")}<input name="n" autocomplete="name"></label><label>${t("phone")}<input name="p" type="tel" inputmode="tel" dir="ltr" autocomplete="tel" placeholder="01012345678"></label><label>${t("city")}<input name="c" autocomplete="address-level2"></label><label>${t("addr")}<input name="a" autocomplete="street-address"></label><label>${t("notes")}<input name="o"></label><div class="err" id="err" role="alert"></div><small>${t("cod")}</small></div>`;
  $("foot").innerHTML=`<div class="tot g"><span>${t("total")}</span><span>${money(T.t)}</span></div><button class="go" style="width:100%;margin-top:12px" data-go="place">${t("place")}</button><button class="sec" data-go="cart">${t("back")}</button>`}
 else if(step=="auth"){const reg=authMode=="register";
  $("body").innerHTML=`${afterAuth=="form"?`<p>${t("needlogin")}</p>`:""}<div class="tabs"><button data-am="login" aria-pressed="${!reg}">${t("login")}</button><button data-am="register" aria-pressed="${reg}">${t("signup")}</button></div><div id="af" style="display:grid;gap:10px">${reg?`<label>${t("name")}<input name="n" autocomplete="name"></label>`:""}<label>${t("phone")}<input name="p" type="tel" inputmode="tel" dir="ltr" autocomplete="tel" placeholder="01012345678"></label><label>${t("pw")}<input name="w" type="password" autocomplete="${reg?"new-password":"current-password"}"></label><div class="err" id="aerr" role="alert"></div>${demo?`<small>${t("dnote")}</small>`:""}</div>`;
  $("foot").innerHTML=`<button class="go" style="width:100%" data-go="authgo">${t(reg?"signup":"login")}</button>`}
 else if(step=="acct"){$("body").innerHTML=`<h3 style="margin:0 0 4px">${t("hello")}, ${esc(user.name)}</h3><small dir="ltr">${esc(user.phone)}</small><h4>${t("myords")}</h4>`+(myO.length?myO.map(o=>`<div class="pe"><div class="row"><b>${esc(o.code)}</b><small dir="ltr">${esc(o.created_at)}</small></div><div>${o.items.map(i=>`${i.qty} × ${esc(L=="ar"?i.name_ar:i.name_en)} (${cn(i.color)}, ${i.size})`).join("<br>")}</div><div class="row"><b>${money(o.total)}</b><span>${t("st_"+o.status)}</span></div></div>`).join(""):`<p class="empty">${t("noords2")}</p>`);
  $("foot").innerHTML=`<button class="sec" data-go="logoutu">${t("logoutu")}</button>`}}
async function place(){const f=$("f"),d={};["n","p","c","a","o"].forEach(k=>d[k]=f.querySelector(`[name=${k}]`).value.trim());
 if(!d.n||!d.c||!d.a){$("err").textContent=t("e1");return}
 if(!/^(\+?20|0)?1[0125]\d{8}$/.test(d.p.replace(/[\s-]/g,""))){$("err").textContent=t("e2");return}
 let j;try{j=await call("/api/orders","POST",{name:d.n,phone:d.p,city:d.c,address:d.a,notes:d.o,items:cart.map(i=>({id:i.id,size:i.s,color:i.c,qty:i.q}))})}
 catch(e){if(e==401){user=null;userTok=null;acctLabel();step="auth";afterAuth="form";render();return}$("err").textContent=t("e3");loadProducts();return}
 const txt=`Talbesa ${j.code}\n`+cart.map(i=>`${i.q} x ${i.n.en} (${i.c}, ${i.s})`).join("\n")+`\nTotal: ${j.total} EGP (COD)\n${d.n}\n${d.p}\n${d.a}, ${d.c}`+(d.o?`\n${d.o}`:"");
 user.city=d.c;user.address=d.a;cart=[];step="done";$("title").textContent=t("thanks");
 $("body").innerHTML=`<div class="done"><h3>${t("thanks")}, ${esc(d.n.split(" ")[0])}.</h3><p>${t("ordno")} <b>${j.code}</b>. ${t("confirm")}</p><pre id="sm" dir="ltr"></pre><p>${demo?t("demo"):t("saved")}</p></div>`;
 $("sm").textContent=txt;window._txt=txt;count();
 $("foot").innerHTML=`<button class="sec" data-go="copy">${t("copy")}</button><button class="sec" data-go="new">${t("newo")}</button>`;loadProducts()}
function saveCart(){try{localStorage.setItem("cart",JSON.stringify(cart))}catch(e){}}
const count=()=>{$("cnt").textContent=cart.reduce((a,i)=>a+i.q,0);saveCart()};
function openCart(v){$("cart").classList.toggle("open",v);$("shade").classList.toggle("open",v);$("cart").setAttribute("aria-hidden",!v)}

// ---------- hidden admin: tap the logo 6 times ----------
let taps=0;
function logoTap(){taps++;clearTimeout(logoTap.h);logoTap.h=setTimeout(()=>taps=0,2500);if(taps>=6){taps=0;$("adm").classList.add("open");adminRender()}}
const loc=iso=>iso?new Date(new Date(iso)-new Date(iso).getTimezoneOffset()*6e4).toISOString().slice(0,16):"";
function pedit(p){const id=p.id||"";return `<div class="pe" data-pid="${id}"><h3>${id?esc(nm(p)):t("newp")}</h3>
<div class="two"><label>${t("nen")}<input data-f="ne" dir="ltr" value="${esc(p.n.en)}"></label><label>${t("nar")}<input data-f="na" dir="rtl" value="${esc(p.n.ar)}"></label></div>
<div class="two"><label>${t("cat")}<select data-f="ca">${AD.cats.map(c=>`<option value="${c.id}"${p.cat==c.id?" selected":""}>${esc(L=="ar"?c.n.ar:c.n.en)}</option>`).join("")}</select></label><label>${t("price")}<input data-f="pr" type="number" min="1" inputmode="numeric" value="${p.p}"></label></div>
<div><b>${t("cols")}</b><div class="chips">${Object.keys(HEX).map(c=>`<label><input type="checkbox" data-f="co" value="${c}"${p.col.includes(c)?" checked":""}>${cn(c)}</label>`).join("")}</div></div>
<div><b>${t("stock")}</b><div class="g4">${SZ.map(z=>`<label>${z}<input data-f="st" data-z="${z}" type="number" min="0" inputmode="numeric" value="${p.stock[z]||0}"></label>`).join("")}</div></div>
<div><b>${t("photos")}</b><div class="thumbs" data-th>${thumbs(p,[])}</div><label class="addph">${t("addph")}<input type="file" accept="image/*" multiple data-f="file" hidden></label><small>${t("phnote")}</small></div>
<div class="two"><label>${t("limu")}<input data-f="li" type="datetime-local" value="${loc(p.lim)}"></label><label class="chk"><input data-f="ac" type="checkbox"${p.active!==false?" checked":""}><span>${t("active")}</span></label></div>
<div class="two"><button class="go" data-a="save">${t("save")}</button>${id?`<button class="sec" style="margin:0" data-a="del">${t("delete")}</button>`:"<span></span>"}</div></div>`}
const pend=new WeakMap(),curP=c=>AD.products.find(x=>x.id==+c.dataset.pid)||{imgs:[]};
const thumbs=(p,pd)=>(p.imgs||[]).map(i=>`<span class="th"><img src="${i.url}" alt=""><button data-a="imgdel" data-iid="${i.id}" aria-label="${t("rm")}">×</button></span>`).join("")+pd.map((d,j)=>`<span class="th"><img src="${d}" alt=""><button data-a="pendel" data-j="${j}" aria-label="${t("rm")}">×</button></span>`).join("");
function shrink(file){return new Promise((ok,no)=>{const r=new FileReader();r.onerror=no;r.onload=()=>{const im=new Image();im.onerror=no;im.onload=()=>{const k=Math.min(1,1000/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);let q=.82,d=c.toDataURL("image/jpeg",q);while(d.length>420000&&q>.4){q-=.15;d=c.toDataURL("image/jpeg",q)}ok(d)};im.src=r.result};r.readAsDataURL(file)})}
async function uploadPhoto(pid,d){
 if(demo)return call("/api/admin/image","POST",{product_id:pid,data:d});
 const mime=d.slice(5,d.indexOf(";")),bin=atob(d.split(",")[1]),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
 const r=await fetch(API+"/api/admin/image?product_id="+pid,{method:"POST",headers:{"content-type":mime,"x-admin-token":adminTok},body:u});
 if(!r.ok)throw r.status;return r.json()}
const cedit=c=>`<div class="pe" data-cid="${c.id||""}"><h3>${c.id?esc(L=="ar"?c.n.ar:c.n.en):t("newc")}</h3><div class="two"><label>${t("nen")}<input data-f="cen" dir="ltr" value="${esc(c.n.en)}"></label><label>${t("nar")}<input data-f="car" dir="rtl" value="${esc(c.n.ar)}"></label></div><div class="two"><button class="go" data-a="csave">${t("save")}</button>${c.id?`<button class="sec" style="margin:0" data-a="cdel">${t("delete")}</button>`:"<span></span>"}</div></div>`;
async function adminRender(){const el=$("admc");
 if(!adminTok){el.innerHTML=`<div class="row"><h2>${t("adm")}</h2><button class="lang" data-a="aclose">${t("close")}</button></div><div class="pe" style="max-width:380px;margin-inline:auto"><label>${t("pw")}<input type="password" id="pw" autocomplete="current-password"></label><div class="err" id="lerr" role="alert"></div><button class="go" data-a="login">${t("login")}</button>${demo?`<small>${t("tip")}</small>`:""}</div>`;return}
 try{AD=await call("/api/admin/data")}catch(e){adminTok=null;return adminRender()}
 const blank={n:{en:"",ar:""},cat:(AD.cats[0]||{}).id,p:"",col:[],stock:{},lim:null,imgs:[]};
 el.innerHTML=`<div class="row"><h2>${t("adm")}</h2><div class="hbtns"><button class="lang" data-a="logout">${t("logout")}</button><button class="lang" data-a="aclose">${t("close")}</button></div></div>
<div class="tabs"><button data-at="p" aria-pressed="${atab=="p"}">${t("prods")}</button><button data-at="c" aria-pressed="${atab=="c"}">${t("cats")}</button><button data-at="o" aria-pressed="${atab=="o"}">${t("ords")} (${AD.orders.length})</button></div>`+
 (atab=="p"?pedit(blank)+AD.products.map(pedit).join(""):atab=="c"?cedit({n:{en:"",ar:""}})+AD.cats.map(cedit).join(""):AD.orders.length?AD.orders.map(o=>`<div class="pe"><div class="row"><b>${esc(o.code)}</b><small dir="ltr">${esc(o.created_at)}</small></div><div>${esc(o.customer_name)}, <span dir="ltr">${esc(o.phone)}</span><br>${esc(o.address)}, ${esc(o.city)}${o.notes?"<br>"+esc(o.notes):""}</div><div>${o.items.map(i=>`${i.qty} × ${esc(L=="ar"?i.name_ar:i.name_en)} (${cn(i.color)}, ${i.size})`).join("<br>")}</div><div class="row"><b>${money(o.total)}</b><select data-os="${esc(o.code)}"${o.status=="cancelled"?" disabled":""}>${ST.map(s=>`<option value="${s}"${s==o.status?" selected":""}>${t("st_"+s)}</option>`).join("")}</select></div></div>`).join(""):`<p class="empty">${t("noo")}</p>`)}
async function adminSave(b){const c=b.closest(".pe"),g=f=>c.querySelector(`[data-f=${f}]`);
 const body={id:+c.dataset.pid||undefined,n:{en:g("ne").value.trim(),ar:g("na").value.trim()},cat:+g("ca").value,p:parseInt(g("pr").value)||0,col:[...c.querySelectorAll("[data-f=co]:checked")].map(e=>e.value),
 stock:Object.fromEntries([...c.querySelectorAll("[data-f=st]")].map(e=>[e.dataset.z,Math.max(0,parseInt(e.value)||0)])),lim:g("li").value?new Date(g("li").value).toISOString():null,active:g("ac").checked};
 if(!body.cat){toast(t("e10"));return}
 if((!body.n.en&&!body.n.ar)||body.p<1||!body.col.length){toast(t("e5"));return}
 try{const r=await call("/api/admin/product","POST",body);for(const d of pend.get(c)||[])await uploadPhoto(r.id,d);pend.delete(c);await loadProducts();await adminRender();toast(t("savedok"))}catch(e){toast("Error "+e)}}

document.addEventListener("click",async e=>{
 if(e.target.closest("#logo")){logoTap();return}
 const b=e.target.closest("button");if(!b)return;const a=b.closest("article");
 if(b.id=="lang"){L=L=="ar"?"en":"ar";try{localStorage.setItem("l",L)}catch(_){}applyLang();return}
 if(b.dataset.c){cat=b.dataset.c;tabs();grid();return}
 if(a){const id=+a.dataset.id,x=P.find(y=>y.id==id),s=sel[id];
  if(b.dataset.s){s.s=b.dataset.s;grid();return}
  if(b.dataset.k){s.c=b.dataset.k;grid();return}
  if(b.dataset.i){s.i=+b.dataset.i;grid();return}
  if(b.dataset.add){if(inCart(id,s.s)>=x.stock[s.s]){toast(t("max"));return}
   const f=cart.find(i=>i.id==id&&i.s==s.s&&i.c==s.c);if(f)f.q++;else cart.push({id,n:x.n,p:x.p,s:s.s,c:s.c,q:1});count();toast(t("added"));return}}
 if(b.id=="open"){step="cart";render();openCart(true)}
 if(b.id=="close")openCart(false);
 if(b.dataset.pl){const i=cart[+b.dataset.pl],x=P.find(y=>y.id==i.id);if(!x||inCart(i.id,i.s)<x.stock[i.s]){i.q++;render()}else toast(t("max"))}
 if(b.dataset.m){const k=+b.dataset.m;if(--cart[k].q<=0)cart.splice(k,1);render()}
 if(b.id=="acct"){step=user?"acct":"auth";afterAuth="acct";if(user)await loadMyOrders();render();openCart(true);return}
 if(b.dataset.am){authMode=b.dataset.am;render();return}
 const g=b.dataset.go;if(g=="form"&&!user){step="auth";afterAuth="form";authMode="register";render();return}
 if(g=="form"||g=="cart"){step=g;render();if(g=="form")prefill()}
 if(g=="authgo"){const f=$("af"),v=n=>(f.querySelector(`[name=${n}]`)||{value:""}).value.trim(),reg=authMode=="register",pw=f.querySelector("[name=w]").value;
  if(reg&&(!v("n")||!normPhone(v("p"))||pw.length<6)){$("aerr").textContent=t("e8");return}
  try{const j=await call(reg?"/api/register":"/api/login","POST",{name:v("n"),phone:v("p"),password:pw});
   userTok=j.token;user=j.user;try{localStorage.setItem("ut",userTok)}catch(_){}acctLabel();
   if(afterAuth=="form"){step="form";render();prefill()}else{step="acct";await loadMyOrders();render()}}
  catch(x){$("aerr").textContent=t(x==409?"e7":x==429?"locked":x==400?"e8":"e6")}}
 if(g=="logoutu"){try{await call("/api/logout","POST",{})}catch(_){}user=null;userTok=null;try{localStorage.removeItem("ut")}catch(_){}acctLabel();step="cart";render();openCart(false)}
 if(g=="place")place();
 if(g=="copy"){try{await navigator.clipboard.writeText(window._txt);toast(t("copied"))}catch(_){}}
 if(g=="new"){step="cart";render();openCart(false)}
 // admin
 const ac=b.dataset.a;
 if(ac=="aclose")$("adm").classList.remove("open");
 if(ac=="logout"){adminTok=null;adminRender()}
 if(ac=="login"){try{const j=await call("/api/admin/login","POST",{password:$("pw").value});adminTok=j.token;adminRender()}catch(x){$("lerr").textContent=t(x==429?"locked":"wrong")}}
 if(b.dataset.at){atab=b.dataset.at;adminRender()}
 if(ac=="save")adminSave(b);
 if(ac=="imgdel"){try{await call("/api/admin/image/"+b.dataset.iid,"DELETE");const pr=curP(b.closest(".pe"));pr.imgs=pr.imgs.filter(i=>i.id!=+b.dataset.iid);b.closest(".th").remove();loadProducts()}catch(x){toast("Error "+x)}}
 if(ac=="pendel"){const c=b.closest(".pe"),arr=pend.get(c)||[];arr.splice(+b.dataset.j,1);c.querySelector("[data-th]").innerHTML=thumbs(curP(c),arr)}
 if(ac=="csave"){const c=b.closest(".pe"),n={en:c.querySelector("[data-f=cen]").value.trim(),ar:c.querySelector("[data-f=car]").value.trim()};if(!n.en&&!n.ar){toast(t("e5c"));return}
  try{await call("/api/admin/category","POST",{id:+c.dataset.cid||undefined,n});await loadProducts();await adminRender();toast(t("savedok"))}catch(x){toast("Error "+x)}}
 if(ac=="cdel"){if(!b.dataset.sure){b.dataset.sure=1;b.textContent=t("sure");return}
  try{await call("/api/admin/category/"+b.closest(".pe").dataset.cid,"DELETE");await loadProducts();adminRender()}catch(x){toast(x==409?t("e9"):"Error "+x)}}
 if(ac=="del"){if(!b.dataset.sure){b.dataset.sure=1;b.textContent=t("sure");return}
  try{await call("/api/admin/product/"+b.closest(".pe").dataset.pid,"DELETE");await loadProducts();adminRender()}catch(x){toast("Error "+x)}}});
document.addEventListener("change",async e=>{
 if(e.target.dataset.f=="file"){const c=e.target.closest(".pe"),arr=pend.get(c)||[];toast(t("uploading"));
  for(const f of e.target.files){try{if(arr.length+curP(c).imgs.length<6)arr.push(await shrink(f))}catch(_){toast(t("e11"))}}
  pend.set(c,arr);e.target.value="";c.querySelector("[data-th]").innerHTML=thumbs(curP(c),arr);return}
 const c=e.target.dataset.os;if(!c)return;
 try{await call("/api/admin/order/"+c,"PATCH",{status:e.target.value});await loadProducts();adminRender()}catch(x){toast("Error "+x)}});
document.addEventListener("keydown",e=>{if(e.key=="Escape"){openCart(false);$("adm").classList.remove("open")}if(e.key=="Enter"&&e.target.id=="pw")document.querySelector("[data-a=login]").click();if(e.key=="Enter"&&e.target.closest&&e.target.closest("#af"))document.querySelector("[data-go=authgo]").click()});
$("li").onload=()=>{$("li").style.display="";$("lt").style.display="none"};
$("li").src="logo.png";
try{cart=JSON.parse(localStorage.getItem("cart")||"[]")}catch(e){cart=[]}
applyLang();loadProducts().then(async()=>{try{cart=cart.filter(i=>{const x=P.find(y=>y.id==i.id);if(!x||!(x.stock[i.s]>0))return false;i.p=x.p;i.q=Math.min(i.q,x.stock[i.s]);return i.q>0})}catch(e){cart=[]}render();try{const k=localStorage.getItem("ut");if(k){userTok=k;user=await call("/api/me");acctLabel()}}catch(e){userTok=null;user=null;try{localStorage.removeItem("ut")}catch(_){}}});
