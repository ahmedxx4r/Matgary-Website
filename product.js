(function(){
  const params=new URLSearchParams(location.search);
  const id=parseInt(params.get("id"));
  const p=products.find(x=>x.id===id) || products[0];

  document.title=`${p.name} | متجري`;
  document.getElementById("breadcrumbName").textContent=p.name;

  const featuresHtml=(p.features||[]).map(f=>`<li>${f}</li>`).join("");

  document.getElementById("productDetail").innerHTML=`
    <div class="detail-image-wrap">
      <img src="${p.image}" alt="${p.name}">
    </div>
    <div class="detail-info">
      <h1 class="detail-title">${p.name}</h1>
      <div class="detail-price">${p.price} ج.م</div>
      <div class="detail-hype">${p.hype||p.desc}</div>
      <div class="features-title">مميزات المنتج</div>
      <ul class="features-list">${featuresHtml}</ul>
      <div class="detail-actions">
        <button class="add-btn" onclick="addToCart(${p.id})">أضف للسلة 🛒</button>
      </div>
      <a class="back-link" href="index.html">← رجوع لكل المنتجات</a>
    </div>
  `;
})();
