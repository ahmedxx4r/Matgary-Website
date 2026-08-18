let cart=JSON.parse(localStorage.getItem("cart")||"[]");
// 🔗 لينك الـ Google Apps Script Web App بتاع الشيت — استبدله باللينك بتاعك بعد النشر (خطوات النشر في google-apps-script.gs)
const SHEET_WEBHOOK_URL="https://script.google.com/macros/s/AKfycbz0hpdGcw3Qk3JNwQQDoliZilPXgbfiUI4BV8qGsabd8pagCs1oIRGE0lGxlNKa4aZ9Fw/exec";

// 🚚 أسعار الشحن لكل محافظة (اتظبطت من قائمة الأسعار بتاعتك)
const SHIPPING_RATES={
 "القاهرة":85,"الجيزة":85,"الإسكندرية":85,"القليوبية":85,"السويس":85,"بورسعيد":85,
 "دمياط":85,"الدقهلية":85,"الشرقية":85,"كفر الشيخ":85,"الغربية":85,"المنوفية":85,
 "البحيرة":85,"الإسماعيلية":85,
 "سوهاج":95,"قنا":95,"الأقصر":95,"بني سويف":95,"أسيوط":95,"أسوان":95,"الفيوم":95,"البحر الأحمر":95,
 "الوادي الجديد":110,"جنوب سيناء":110,"مرسى مطروح":110
};

const CITY_BY_GOVERNORATE={
  "القاهرة":["وسط القاهرة","شرق القاهرة","غرب القاهرة","شمال القاهرة","جنوب القاهرة","مدينة نصر","المعادي","حلوان","المرج"],
  "الجيزة":["الجيزة","6 أكتوبر","أكتوبر","الشيخ زايد","الدقي","إمبابة","الهرم","كرداسة","العاشر من رمضان","أبو النمرس"],
  "الإسكندرية":["الإسكندرية","سموحة","لوران","المنتزه","برج العرب","الشاطبي","الجمرك","الأنفوشي"],
  "القليوبية":["بنها","قها","شبين القناطر","العبور","طوخ","قليوب","الخانكة","الخصوص"],
  "السويس":["السويس","العين السخنة","الجناين","السويس"],
  "بورسعيد":["بورسعيد","الشرق","الضواحي","القدس"],
  "دمياط":["دمياط","فارسكور","كفر البطيخ","الروضة","رأس البر"],
  "الدقهلية":["المنصورة","ميت غمر","بلقاس","الجمالية","منيا القمح","طلخا","جمال"],
  "الشرقية":["الزقازيق","العاشر من رمضان","بلبيس","مشتول السوق","ديرب نجم","منيا القمح","أبو حماد"],
  "كفر الشيخ":["كفر الشيخ","بيلا","الرياض","قلين","فوه","دسوق","مطوبس"],
  "الغربية":["طنطا","كفر الزيات","زفتى","سمنود","بسيون","السنطة"],
  "المنوفية":["شبين الكوم","أشمون","تلا","قويسنا","بركة السبع","منوف"],
  "البحيرة":["دمنهور","كوم حمادة","إيتاى البارود","رشيد","إدكو","حوش عيسى","الرحمانية"],
  "الإسماعيلية":["الإسماعيلية","فايد","التل الكبير","الشيخ زايد","القصاصين"],
  "سوهاج":["سوهاج","جرجا","طما","جهينة","دار السلام","المراغة"],
  "قنا":["قنا","أبو قرقاص","نجع حمادي","دشنا","فرشوط","قوص"],
  "الأقصر":["الأقصر","إسنا","البياضية","الزينية","أرمنت"],
  "بني سويف":["بني سويف","الفشن","ناصر","مغاغة","اهناسيا"],
  "أسيوط":["أسيوط","ديروط","ساحل سليم","الغنايم","البداري","القوصية"],
  "أسوان":["أسوان","كوم أمبو","نصر النوبة","إدفو","دراو"],
  "الفيوم":["الفيوم","إطسا","سنورس","يوسف الصديق","أطسا"],
  "البحر الأحمر":["الغردقة","مرسى علم","سفاجا","الحلابة","القصير"],
  "الوادي الجديد":["الخارجة","الداخلة","الواحات البحرية","باريس"],
  "جنوب سيناء":["شرم الشيخ","دهب","نويبع","طابا","الطور"],
  "مرسى مطروح":["مرسى مطروح","السلوم","الضبعة","حمام","النجيلة"]
};

const grid=document.getElementById("productsGrid"), cartItems=document.getElementById("cartItems");
const count=document.getElementById("cartCount"), total=document.getElementById("cartTotal");
const govSelect=document.getElementById("customerGovernorate");
const citySelect=document.getElementById("customerCity");
const cityHelp=document.getElementById("cityHelp");
const summaryProducts=document.getElementById("summaryProducts");
const summaryShipping=document.getElementById("summaryShipping");
const summaryGrandTotal=document.getElementById("summaryGrandTotal");

function updateCityOptions(){
 if(!citySelect) return;
 const selectedGov=govSelect ? govSelect.value : "";
 if(!selectedGov){
   citySelect.disabled=true;
   citySelect.innerHTML='<option value="">Please select a Governorate first.</option>';
   citySelect.value="";
   if(cityHelp) cityHelp.textContent="Please select a Governorate first.";
   return;
 }
 const cities=CITY_BY_GOVERNORATE[selectedGov]||[];
 citySelect.disabled=false;
 citySelect.innerHTML=`<option value="" disabled selected>اختر المدينة</option>${cities.map(city=>`<option value="${city}">${city}</option>`).join("")}`;
 if(cityHelp) cityHelp.textContent="";
 citySelect.value="";
}

function populateGovernorates(){
 if(!govSelect) return;
 Object.keys(SHIPPING_RATES).forEach(gov=>{
   const opt=document.createElement("option");
   opt.value=gov;
   opt.textContent=`${gov} — شحن ${SHIPPING_RATES[gov]} ج.م`;
   govSelect.appendChild(opt);
 });
 updateCityOptions();
}
function cartProductsTotal(){
 return cart.reduce((s,i)=>s+products.find(p=>p.id===i.id).price*i.qty,0);
}
function updateOrderSummary(){
 if(!summaryProducts) return;
 const productsTotal=cartProductsTotal();
 const shipping=SHIPPING_RATES[govSelect.value]||0;
 summaryProducts.textContent=`${productsTotal} ج.م`;
 summaryShipping.textContent=govSelect.value?`${shipping} ج.م`:"اختر المحافظة";
 summaryGrandTotal.textContent=`${productsTotal+shipping} ج.م`;
}
if(govSelect) govSelect.addEventListener("change",()=>{
 updateCityOptions();
 updateOrderSummary();
});

function renderProducts(){
 grid.innerHTML=products.map(p=>`
 <article class="product-card">
   <a href="product.html?id=${p.id}" class="product-image-link">
     <img class="product-image" src="${p.image}" alt="${p.name}">
   </a>
   <div class="product-info">
    <div class="product-title">${p.name}</div>
    <div class="product-desc">${p.desc}</div>
    <div class="btn-row">
      <a class="details-btn" href="product.html?id=${p.id}">التفاصيل</a>
      <button class="add-btn" onclick="addToCart(${p.id})">أضف للسلة</button>
    </div>
    <div class="price-row"><span class="price">${p.price} ج.م</span></div>
   </div>
 </article>`).join("");
 document.getElementById("productCount").textContent=`${products.length} منتجات`;
}
function save(){localStorage.setItem("cart",JSON.stringify(cart));renderCart()}
function addToCart(id){
 const item=cart.find(x=>x.id===id);
 if(item)item.qty++;
 else cart.push({id,qty:1});
 save();showToast("تمت إضافة المنتج للسلة 🛒");openCart();
}
function changeQty(id,delta){
 const item=cart.find(x=>x.id===id); if(!item)return;
 item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);save();
}
function renderCart(){
 if(!cart.length) cartItems.innerHTML='<div class="empty">السلة فاضية 😄<br>اختار منتجات وابدأ الطلب.</div>';
 else cartItems.innerHTML=cart.map(i=>{const p=products.find(x=>x.id===i.id);return `
 <div class="cart-item">
  <img src="${p.image}" alt="">
  <div class="cart-item-info">
   <div class="cart-item-title">${p.name}</div>
   <div class="price">${p.price*i.qty} ج.م</div>
   <div class="qty"><button onclick="changeQty(${p.id},-1)">−</button><b>${i.qty}</b><button onclick="changeQty(${p.id},1)">+</button></div>
   <button class="remove" onclick="changeQty(${p.id},-${i.qty})">حذف</button>
  </div>
 </div>`}).join("");
 const c=cart.reduce((s,i)=>s+i.qty,0), t=cartProductsTotal();
 count.textContent=c;total.textContent=`${t} ج.م`;
 updateOrderSummary();
}
function openCart(){document.getElementById("cartPanel").classList.add("open");document.getElementById("overlay").classList.add("show")}
function closeCart(){document.getElementById("cartPanel").classList.remove("open");document.getElementById("overlay").classList.remove("show")}
function openCheckoutModal(){
  document.getElementById("checkoutModal").classList.add("show");
  document.body.classList.add("modal-open");
}
function closeCheckoutModal(){
  document.getElementById("checkoutModal").classList.remove("show");
  document.body.classList.remove("modal-open");
}
document.getElementById("openCart").onclick=openCart;document.getElementById("closeCart").onclick=closeCart;document.getElementById("overlay").onclick=closeCart;
document.getElementById("checkoutBtn").onclick=()=>{if(!cart.length)return showToast("السلة فاضية");updateOrderSummary();openCheckoutModal()};
document.getElementById("closeModal").onclick=closeCheckoutModal;

document.getElementById("orderForm").addEventListener("submit",e=>{
 e.preventDefault();
 const customerName=document.getElementById("customerName");
 const customerPhone=document.getElementById("customerPhone");
 const customerGovernorate=document.getElementById("customerGovernorate");
 const customerCity=document.getElementById("customerCity");
 const customerAddress=document.getElementById("customerAddress");

 if(!customerGovernorate || !customerGovernorate.value){
   showToast("Please select a Governorate first.");
   if(customerGovernorate) customerGovernorate.focus();
   return;
 }
 if(!customerCity || !customerCity.value){
   showToast("Please select a Governorate first.");
   if(customerCity) customerCity.focus();
   return;
 }

 const order=cart.map(i=>{const p=products.find(x=>x.id===i.id);return `${p.name} × ${i.qty}`}).join(" | ");
 const productsTotal=cartProductsTotal();
 const shippingCost=SHIPPING_RATES[customerGovernorate.value]||0;
 const grandTotal=productsTotal+shippingCost;
 const data={name:customerName.value,phone:customerPhone.value,governorate:customerGovernorate.value,city:customerCity.value,address:customerAddress.value,order,productsTotal,shipping:shippingCost,total:grandTotal};

 const submitBtn=document.querySelector("#orderForm button[type=submit]");
 submitBtn.disabled=true;submitBtn.textContent="جارِ الإرسال...";

 fetch(SHEET_WEBHOOK_URL,{
   method:"POST",
   headers:{"Content-Type":"text/plain;charset=utf-8"},
   body:JSON.stringify(data)
 })
 .then(()=>{
   document.getElementById("checkoutModal").classList.remove("show");
   cart=[];save();closeCart();showToast("تم استلام طلبك بنجاح ❤️");
 })
 .catch(()=>{
   showToast("حصل خطأ، حاول تاني أو تواصل معانا مباشرة");
 })
 .finally(()=>{
   submitBtn.disabled=false;submitBtn.textContent="إرسال الطلب";
 });
});
function showToast(text){const t=document.getElementById("toast");t.textContent=text;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
if(grid) renderProducts();
populateGovernorates();
renderCart();
