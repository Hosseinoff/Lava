const products=[
{id:1,name:"اسپرسو لاوا",desc:"روست اختصاصی · ۳۰ml",price:95000,cat:"coffee",emoji:"☕",cls:"espresso"},
{id:2,name:"لاته وانیل",desc:"اسپرسو · شیر · وانیل",price:155000,cat:"coffee",emoji:"☕",cls:"latte"},
{id:3,name:"آیس آمریکانو",desc:"اسپرسو · آب · یخ",price:125000,cat:"cold",emoji:"🧊",cls:"espresso"},
{id:4,name:"موکا سرد",desc:"شکلات · اسپرسو · شیر",price:165000,cat:"cold",emoji:"🥤",cls:"latte"},
{id:5,name:"چیزکیک لوتوس",desc:"دسر تازه‌ی روز",price:185000,cat:"dessert",emoji:"🍰",cls:"dessert"},
{id:6,name:"کروسان بادام",desc:"کره‌ای · تازه‌پخت",price:135000,cat:"breakfast",emoji:"🥐",cls:"dessert"},
{id:7,name:"صبحانه لاوا",desc:"نان · تخم‌مرغ · پنیر · سبزی",price:245000,cat:"breakfast",emoji:"🍳",cls:"latte"},
{id:8,name:"کیک شکلاتی",desc:"شکلات تلخ · گاناش",price:175000,cat:"dessert",emoji:"🍫",cls:"espresso"}
];
const fa=n=>new Intl.NumberFormat("fa-IR").format(n);
const getCart=()=>JSON.parse(localStorage.getItem("lavaCart")||"[]");
const setCart=c=>{localStorage.setItem("lavaCart",JSON.stringify(c));updateCount();};
function updateCount(){const el=document.getElementById("cartCount");if(el){const n=getCart().reduce((a,x)=>a+x.qty,0);el.textContent=fa(n)}}
function add(id){const c=getCart(),x=c.find(i=>i.id===id);x?x.qty++:c.push({id,qty:1});setCart(c);toast("به سفارش شما اضافه شد ✓")}
function change(id,d){let c=getCart(),x=c.find(i=>i.id===id);if(!x)return;x.qty+=d;c=c.filter(i=>i.qty>0);setCart(c);renderCart()}
function toast(t){let e=document.querySelector(".toast");if(!e){e=document.createElement("div");e.className="toast";document.body.append(e)}e.textContent=t;e.classList.add("show");setTimeout(()=>e.classList.remove("show"),1600)}
function renderMenu(filter="all"){const grid=document.getElementById("menuGrid");if(!grid)return;grid.innerHTML=products.filter(p=>filter==="all"||p.cat===filter).map(p=>`<article class="menu-item glass reveal"><div class="product-img ${p.cls}"><span>${p.emoji}</span></div><div class="menu-meta"><div><h3>${p.name}</h3><p>${p.desc}</p><strong>${fa(p.price)} تومان</strong></div><button class="add-btn" aria-label="افزودن ${p.name}" onclick="add(${p.id})">+</button></div></article>`).join("")}
function renderCart(){const el=document.getElementById("cart");if(!el)return;const c=getCart();if(!c.length){el.innerHTML=`<div class="cart-empty"><h3>سبد سفارش خالی است.</h3><p>از منو چند انتخاب خوشمزه اضافه کنید.</p><a class="btn btn-dark" href="menu.html">رفتن به منو</a></div>`;return}let total=0;el.innerHTML=c.map(i=>{const p=products.find(x=>x.id===i.id);const sub=p.price*i.qty;total+=sub;return `<div class="cart-row"><div><h3>${p.name}</h3><p>${fa(p.price)} تومان</p></div><div class="qty"><button onclick="change(${p.id},-1)">−</button><b>${fa(i.qty)}</b><button onclick="change(${p.id},1)">+</button></div><strong>${fa(sub)}</strong></div>`}).join("")+`<div class="cart-total"><span>مجموع</span><span>${fa(total)} تومان</span></div>`}
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderMenu(b.dataset.filter)}));
document.getElementById("contactForm")?.addEventListener("submit",e=>{e.preventDefault();document.getElementById("contactNote").textContent="پیام شما با موفقیت ثبت شد. به‌زودی با شما تماس می‌گیریم.";e.target.reset()});
document.getElementById("checkoutForm")?.addEventListener("submit",e=>{e.preventDefault();if(!getCart().length){document.getElementById("orderNote").textContent="سبد سفارش شما خالی است.";return}document.getElementById("orderNote").textContent="سفارش آزمایشی شما ثبت شد ✓";localStorage.removeItem("lavaCart");renderCart();updateCount();e.target.reset()});
renderMenu();renderCart();updateCount();
const style=document.createElement("style");style.textContent=`.toast{position:fixed;bottom:24px;left:50%;transform:translate(-50%,20px);opacity:0;z-index:50;background:#191715;color:#fff;padding:11px 18px;border-radius:15px;font-size:12px;box-shadow:0 15px 40px #0002;transition:.3s}.toast.show{opacity:1;transform:translate(-50%,0)}`;document.head.append(style);