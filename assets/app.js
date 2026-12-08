
var WA = "https://wa.me/201550717462?text=";
var CATS = {clean:"عروض التنظيف", hair:"عروض الشعر", perfume:"عطور حريمي", luxury:"عروض فاخرة"};
/* name, desc, price, oldPrice, shippingLabel, cats, badge, customPriceHTML */
var OFFERS = [
 ["عرض المنظفات والمعطرات","Air Touch تندر + Secret Garden منعم 950مل + Clean صحون ليمون 2 لتر",235,null,"شامل التوصيل",["clean"]],
 ["2× Clean منظف صحون","منظف صحون Clean بقوة الليمون — قطعتين",225,null,"شامل التوصيل",["clean"]],
 ["هير فود شامبو+بلسم+ماسك","مجموعة هير فود للعناية بالشعر",395,466,null,["hair"]],
 ["مجموعة كيراكيور 6 قطع بالكيراتين","مجموعة كيراكيور الكاملة بالكيراتين",690,805,null,["hair"]],
 ["مجموعة زيت الأرجان","شامبو 615مل + بلسم 400مل + زيت 100مل",350,430,null,["hair"]],
 ["Clear ضد القشرة","شامبو + اسبراي + كريم تصفيف ضد القشرة",290,null,null,["hair"]],
 ["Free شامبو+بلسم 400مل","بدون سلفات — شامبو وبلسم 400مل",200,225,null,["hair"]],
 ["عرض فاخر Golden Touch + Tender","مجموعة جولدن تاتش مع برفان تندر",420,null,"شامل التوصيل",["luxury"]],
 ["برفانات حريمي: لمسة+سبيشال+ألور جولد","3 برفانات حريمي في عرض واحد",450,null,"شامل التوصيل",["perfume","luxury"]],
 ["عرض الليمون للتنظيف","لهلوبة ليمون + سوبر كلينتول + برايت 660مل + كلين ملمع زجاج",285,null,"شامل التوصيل",["clean"]],
 ["مجموعة تندر","شاور جل 710مل + برفان تندر + سبراي + رول أون",460,null,"شامل التوصيل",["luxury"]],
 ["Clean 3×700مل White Friday","3 عبوات Clean منظف صحون 700مل",140,null,null,["clean"],"خصم 50%"],
 ["عرض لافيستا LaVista + Emotion","برفان لافيستا + برفان إيموشن",277,null,null,["perfume"]],
 ["عرض المون Moon + ME","برفان مون + برفان ME",315,null,null,["perfume"]],
 ["عرض تندر وجرين Tender + Green","برفان تندر + برفان جرين",265,null,"شامل التوصيل",["perfume"]],
 ["Tender + Tender Bouquet","برفان تندر + تندر بوكيه",335,null,null,["perfume"]],
 ["عرض بيرلا Perla + الخيال","برفان بيرلا + برفان الخيال",335,null,null,["perfume"]],
 ["Sporty Day + Magic Black","برفان سبورتي داي + ماجيك بلاك",235,null,null,["perfume"]],
 ["برفان تندر Tender","قطعة واحدة أو قطعتين بسعر أوفر",null,null,"شامل الشحن",["perfume","luxury"],null,"165 <small>ج للقطعة</small> · 295 <small>ج للقطعتين</small>"],
 ["Allure Gold + ME","برفان ألور جولد + برفان ME",295,null,null,["perfume"]],
 ["مجموعة كليوباترا للشعر الناعم","شامبو + كريم + بلسم + زيت",380,450,null,["hair"]],
 ["بلاش ميست معطر شعر","معطر شعر بلاش ميست — الأربعة أو القطعة",null,null,null,["hair"],null,"275 <small>ج للأربعة</small> · 75 <small>ج للقطعة</small>"],
 ["مجموعة كيراكيور الصغيرة","مجموعة كيراكيور بالكيراتين",520,625,null,["hair"]],
 ["مجموعة جرو فاست Grow Fast","مجموعة جرو فاست للعناية بالشعر",360,425,null,["hair"]],
 ["مجموعة أنتي فريز","شامبو + بلسم أنتي فريز",265,300,null,["hair"]],
 ["مجموعة جلامور Glamour","مجموعة جلامور للعناية بالشعر",333,null,"شامل مصاريف الشحن",["hair"]],
 ["Nature's السدر شامبو+ماسك","شامبو وماسك السدر من Nature's",199,null,"شامل مصاريف الشحن",["hair"]],
 ["الشاور + الشامبو Nature's / Tender","شاور جل + شامبو في عرض واحد",395,null,null,["hair"]],
 ["مجموعة كيرلي فاي Curlify","مجموعة كيرلي فاي للشعر الكيرلي",400,555,null,["hair"]],
 ["مجموعة كليوباترا لتطويل الشعر","مجموعة كليوباترا لتطويل الشعر وجماله",325,377,null,["hair"]]
];
var FEATURED = [8, 10, 7, 3];
var VARIANTS = {
  18: [
    {label:"قطعة واحدة", price:165},
    {label:"قطعتين", price:295}
  ],
  21: [
    {label:"الأربعة", price:275},
    {label:"قطعة واحدة", price:75}
  ]
};

var BUNDLES = [
  {
    id:"hair-care",
    type:"للشعر والعناية",
    name:"باقة العناية بالشعر",
    desc:"روتين متكامل للترطيب والتغذية ولمعة أجمل، مجمع في طلب واحد.",
    discountPct:10,
    components:[
      {index:2, variantIndex:null},
      {index:4, variantIndex:null},
      {index:21, variantIndex:0}
    ]
  },
  {
    id:"home-clean",
    type:"للبيت والمطبخ",
    name:"باقة التنظيف",
    desc:"أساسيات التنظيف والمعطرات اللي تخلي البيت جاهز ومنعش من غير لف كتير.",
    discountPct:10,
    components:[
      {index:0, variantIndex:null},
      {index:9, variantIndex:null},
      {index:11, variantIndex:null}
    ]
  },
  {
    id:"gift",
    type:"هدية جاهزة",
    name:"باقة هدايا سلمى",
    desc:"اختيار فاخر للهدايا: برفانات حريمي مع مجموعة تندر الذهبية.",
    discountPct:10,
    components:[
      {index:8, variantIndex:null},
      {index:10, variantIndex:null}
    ]
  }
];

var grid = document.getElementById("grid");
var featuredGrid = document.getElementById("featured-grid");
var featuredSection = document.getElementById("featured-section");
var empty = document.getElementById("empty");
var emptyTitle = document.getElementById("empty-title");
var emptyText = document.getElementById("empty-text");
var count = document.getElementById("count");
var activeFilterText = document.getElementById("active-filter-text");
var search = document.getElementById("search");
var clearSearchBtn = document.getElementById("clear-search");
var sortSelect = document.getElementById("sort");
var dealsOnlyBtn = document.getElementById("deals-only");
var shippingOnlyBtn = document.getElementById("shipping-only");
var favoritesFilterBtn = document.getElementById("favorites-filter");
var clearFiltersBtn = document.getElementById("clear-filters");

var activeCat = "all";
var favoritesOnly = false;
var dealsOnly = false;
var shippingOnly = false;
var favorites = new Set();
var cart = new Map();
var quickState = {index:null, variantIndex:0, qty:1};
var lastFocused = null;
var toastTimer = null;
var clearCartTimer = null;

var WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.47-1.76-1.64-2.06-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.89 1.22 3.09.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.04 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.82 9.82 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.82 9.82 0 0 1 6.99 2.9 9.82 9.82 0 0 1 2.9 7c0 5.45-4.45 9.87-9.9 9.87m8.42-18.3A11.8 11.8 0 0 0 12.04 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.16-3.48-8.41"/></svg>';
var BAG_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1.2 12.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/></svg>';
var HEART_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6.2a5 5 0 1 1 7.5 6.4Z"/></svg>';
var TRASH_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="m6 7 1 13h10l1-13"/><path d="M10 11v5M14 11v5"/></svg>';

function pad(n){ return (n < 10 ? "0" : "") + n; }
function money(n){ return Number(n || 0).toLocaleString("en-US"); }
function esc(s){
  return String(s).replace(/[&<>"']/g, function(ch){
    return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch];
  });
}
function normalizeText(s){
  return String(s || "")
    .toLowerCase()
    .replace(/[ً-ٰٟ]/g, "")
    .replace(/[إأآا]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/\s+/g, " ")
    .trim();
}
function offerPrice(o, i){
  if (VARIANTS[i]) {
    return Math.min.apply(null, VARIANTS[i].map(function(v){ return v.price; }));
  }
  return o[2] || 0;
}
function discountPct(o){
  if (o[6]) {
    var parsed = parseInt(String(o[6]).replace(/[^0-9]/g, ""), 10);
    if (parsed) return parsed;
  }
  if (o[3] && o[2]) return Math.round((1 - o[2] / o[3]) * 100);
  return 0;
}
function savings(o){
  return (o[3] && o[2]) ? Math.max(0, o[3] - o[2]) : 0;
}
function cartQtyForOffer(index){
  var total = 0;
  cart.forEach(function(item){
    if (item.index === index) total += item.qty;
  });
  return total;
}
function addButtonHTML(index){
  if (VARIANTS[index]) return BAG_ICON + "<span>اختاري العرض</span>";
  var qty = cartQtyForOffer(index);
  if (qty > 0) {
    return BAG_ICON + "<span>زوّدي في السلة</span><span class=\"in-cart-count\" aria-label=\"الكمية في السلة " + qty + "\">" + qty + "</span>";
  }
  return BAG_ICON + "<span>ضيفي للسلة</span>";
}
function priceHTML(o){
  if (o[7]) return '<span class="price custom">' + o[7] + '</span>';
  return '<span class="price">' + money(o[2]) + ' <small>جنيه</small></span>';
}
function quickOrderHref(o, i){
  if (VARIANTS[i]) return "#";
  return WA + encodeURIComponent("أهلاً، عايزة أطلب: " + o[0] + " بسعر " + o[2] + " جنيه.");
}
function cardHTML(o, i){
  var name = o[0], desc = o[1], old = o[3], ship = o[4], cats = o[5];
  var pct = discountPct(o);
  var save = savings(o);
  var isFavorite = favorites.has(i);
  var quickAction = VARIANTS[i]
    ? '<button class="quick-order-btn" type="button" data-action="view" data-index="' + i + '" aria-label="اختيار تفاصيل ' + esc(name) + '">' + WA_ICON + '</button>'
    : '<a class="quick-order-btn" target="_blank" rel="noopener" href="' + quickOrderHref(o, i) + '" aria-label="طلب سريع: ' + esc(name) + '">' + WA_ICON + '</a>';

  return '<article class="card" data-card-index="' + i + '">'
    + '<div class="card-media">'
    +   '<button class="card-img" type="button" data-action="view" data-index="' + i + '" aria-label="عرض تفاصيل ' + esc(name) + '">'
    +     '<img src="assets/offer-' + pad(i + 1) + '.jpg" alt="' + esc(name) + '" loading="lazy">'
    +   '</button>'
    +   (pct ? '<span class="badge-off">خصم ' + pct + '%</span>' : '')
    +   (ship ? '<span class="badge-ship">✦ ' + esc(ship) + '</span>' : '')
    +   '<button class="favorite-btn" type="button" data-action="favorite" data-index="' + i + '" aria-pressed="' + isFavorite + '" aria-label="' + (isFavorite ? 'إزالة من المفضلة: ' : 'إضافة للمفضلة: ') + esc(name) + '">' + HEART_ICON + '</button>'
    + '</div>'
    + '<div class="card-body">'
    +   '<div class="card-meta"><span class="card-cat">' + cats.map(function(c){ return CATS[c]; }).join(" · ") + '</span>'
    +   (save ? '<span class="saving-pill">وفّري ' + money(save) + ' ج</span>' : '')
    +   '</div>'
    +   '<h3><button class="card-title-btn" type="button" data-action="view" data-index="' + i + '">' + esc(name) + '</button></h3>'
    +   '<p class="desc">' + esc(desc) + '</p>'
    +   '<div class="price-row">' + priceHTML(o)
    +   (old ? '<span class="old">' + money(old) + ' ج</span>' : '')
    +   '</div>'
    +   '<div class="card-actions">'
    +     '<button class="add-btn" type="button" data-action="add" data-index="' + i + '" aria-label="إضافة ' + esc(name) + ' للسلة">' + addButtonHTML(i) + '</button>'
    +     quickAction
    +   '</div>'
    + '</div></article>';
}

function componentPrice(component){
  if (VARIANTS[component.index]) return VARIANTS[component.index][component.variantIndex].price;
  return OFFERS[component.index][2] || 0;
}
function componentLabel(component){
  var offer = OFFERS[component.index];
  if (VARIANTS[component.index]) {
    return offer[0] + " — " + VARIANTS[component.index][component.variantIndex].label;
  }
  return offer[0];
}
function bundleById(id){
  return BUNDLES.find(function(bundle){ return bundle.id === id; }) || null;
}
function bundleRegularPrice(bundle){
  return bundle.components.reduce(function(total, component){
    return total + componentPrice(component);
  }, 0);
}
function bundlePrice(bundle){
  return Math.round(bundleRegularPrice(bundle) * (100 - bundle.discountPct) / 100);
}
function bundleSavings(bundle){
  return bundleRegularPrice(bundle) - bundlePrice(bundle);
}
function bundleShippingIncluded(bundle){
  return bundle.components.every(function(component){
    return Boolean(OFFERS[component.index][4]);
  });
}
function bundleOrderMessage(bundle){
  var lines = [
    "أهلاً، عايزة أطلب من باقات Salma Store:",
    "",
    bundle.name + " بسعر " + money(bundlePrice(bundle)) + " جنيه",
    "بدل " + money(bundleRegularPrice(bundle)) + " جنيه (خصم باقة " + bundle.discountPct + "%)",
    "",
    "مكونات الباقة:"
  ];
  bundle.components.forEach(function(component){
    lines.push("- " + componentLabel(component) + " (" + money(componentPrice(component)) + " جنيه)");
  });
  lines.push("", "من فضلك أكدي لي الطلب والتوصيل.");
  return lines.join("\n");
}
function renderBundles(){
  var container = document.getElementById("bundle-grid");
  if (!container) return;
  container.innerHTML = BUNDLES.map(function(bundle){
    var regular = bundleRegularPrice(bundle);
    var price = bundlePrice(bundle);
    var save = bundleSavings(bundle);
    var mediaClass = bundle.components.length === 2 ? "bundle-media two-images" : "bundle-media";
    return '<article class="bundle-card">'
      + '<div class="' + mediaClass + '">'
      +   bundle.components.map(function(component){
            return '<img src="assets/offer-' + pad(component.index + 1) + '.jpg" alt="' + esc(OFFERS[component.index][0]) + '" loading="lazy">';
          }).join("")
      +   '<span class="bundle-badge">خصم باقة ' + bundle.discountPct + '%</span>'
      + '</div>'
      + '<div class="bundle-body">'
      +   '<span class="bundle-type">' + esc(bundle.type) + '</span>'
      +   '<h4>' + esc(bundle.name) + '</h4>'
      +   '<p>' + esc(bundle.desc) + '</p>'
      +   '<ul class="bundle-components">'
      +     bundle.components.map(function(component){
              return '<li><span class="component-name"><span class="check">✓</span><span>' + esc(componentLabel(component)) + '</span></span>'
                + '<span class="component-price">' + money(componentPrice(component)) + ' ج</span></li>';
            }).join("")
      +   '</ul>'
      +   '<div class="bundle-price-row">'
      +     '<div class="bundle-price"><small>سعر الباقة</small><strong>' + money(price) + ' <span>جنيه</span></strong></div>'
      +     '<div class="bundle-regular"><s>' + money(regular) + ' ج</s><b>وفّري ' + money(save) + ' ج</b></div>'
      +   '</div>'
      +   '<div class="bundle-actions">'
      +     '<a class="bundle-order" target="_blank" rel="noopener" href="' + WA + encodeURIComponent(bundleOrderMessage(bundle)) + '" aria-label="طلب ' + esc(bundle.name) + ' على واتساب">' + WA_ICON + 'اطلبي الباقة واتساب</a>'
      +     '<button class="bundle-add" type="button" data-action="add-bundle" data-bundle-id="' + bundle.id + '" aria-label="إضافة ' + esc(bundle.name) + ' للسلة">' + BAG_ICON + 'ضيفيها للسلة</button>'
      +   '</div>'
      + '</div></article>';
  }).join("");
}

var observer = ("IntersectionObserver" in window) ? new IntersectionObserver(function(entries){
  entries.forEach(function(en){
    if (en.isIntersecting) {
      en.target.classList.remove("pre");
      en.target.classList.add("in");
      observer.unobserve(en.target);
      setTimeout(function(){ en.target.style.transitionDelay = "0ms"; }, 750);
    }
  });
}, {threshold:.06, rootMargin:"0px 0px -24px 0px"}) : null;

function reveal(container){
  if (!observer) return;
  container.querySelectorAll(".card").forEach(function(card, idx){
    card.classList.add("pre");
    card.style.transitionDelay = (idx % 4) * 55 + "ms";
    observer.observe(card);
  });
}

function filteredIndexes(){
  var q = normalizeText(search.value);
  var indexes = OFFERS.map(function(_, i){ return i; }).filter(function(i){
    var o = OFFERS[i];
    if (favoritesOnly && !favorites.has(i)) return false;
    if (activeCat !== "all" && o[5].indexOf(activeCat) === -1) return false;
    if (dealsOnly && discountPct(o) === 0) return false;
    if (shippingOnly && !o[4]) return false;
    if (q) {
      var haystack = normalizeText(o[0] + " " + o[1] + " " + o[5].map(function(c){ return CATS[c]; }).join(" "));
      if (haystack.indexOf(q) === -1) return false;
    }
    return true;
  });

  var mode = sortSelect.value;
  if (mode === "price-asc") {
    indexes.sort(function(a,b){ return offerPrice(OFFERS[a],a) - offerPrice(OFFERS[b],b); });
  } else if (mode === "price-desc") {
    indexes.sort(function(a,b){ return offerPrice(OFFERS[b],b) - offerPrice(OFFERS[a],a); });
  } else if (mode === "discount") {
    indexes.sort(function(a,b){
      return discountPct(OFFERS[b]) - discountPct(OFFERS[a]) || savings(OFFERS[b]) - savings(OFFERS[a]);
    });
  } else if (mode === "shipping") {
    indexes.sort(function(a,b){ return Number(Boolean(OFFERS[b][4])) - Number(Boolean(OFFERS[a][4])); });
  }
  return indexes;
}

function hasActiveFilters(){
  return activeCat !== "all" || favoritesOnly || dealsOnly || shippingOnly ||
    normalizeText(search.value) !== "" || sortSelect.value !== "default";
}

function renderProducts(){
  var browsing = !hasActiveFilters();
  featuredSection.style.display = browsing ? "" : "none";
  if (browsing) {
    featuredGrid.innerHTML = FEATURED.map(function(i){ return cardHTML(OFFERS[i], i); }).join("");
    reveal(featuredGrid);
  }

  var indexes = filteredIndexes();
  grid.innerHTML = indexes.map(function(i){ return cardHTML(OFFERS[i], i); }).join("");
  reveal(grid);

  empty.classList.toggle("show", indexes.length === 0);
  if (indexes.length === 0) {
    if (favoritesOnly && favorites.size === 0) {
      emptyTitle.textContent = "لسه مفيش حاجة في المفضلة";
      emptyText.textContent = "دوسي على القلب في أي عرض يعجبك وهتلاقيه هنا بسرعة.";
    } else {
      emptyTitle.textContent = "مفيش عرض مطابق دلوقتي";
      emptyText.textContent = "جرّبي كلمة تانية أو امسحي الفلاتر وشوفي كل العروض.";
    }
  }

  count.textContent = indexes.length + " عرض";
  var labels = [];
  if (favoritesOnly) labels.push("من المفضلة");
  else if (activeCat !== "all") labels.push("في " + CATS[activeCat]);
  if (dealsOnly) labels.push("بخصم");
  if (shippingOnly) labels.push("شامل التوصيل");
  if (normalizeText(search.value)) labels.push("للبحث الحالي");
  activeFilterText.textContent = labels.length ? " " + labels.join(" · ") : "";
  clearFiltersBtn.hidden = !hasActiveFilters();
  clearSearchBtn.hidden = !search.value;
  updateFavoriteUI();
  updateCardButtons();
}

function updateCardButtons(){
  document.querySelectorAll("[data-action='add'][data-index]").forEach(function(btn){
    var index = Number(btn.getAttribute("data-index"));
    btn.innerHTML = addButtonHTML(index);
  });
}

function updateFavoriteUI(){
  var badge = document.getElementById("favorite-count");
  badge.textContent = favorites.size;
  badge.hidden = favorites.size === 0;
  document.getElementById("favorite-chip-count").textContent = favorites.size;
  document.querySelectorAll("[data-action='favorite'][data-index]").forEach(function(btn){
    var index = Number(btn.getAttribute("data-index"));
    var active = favorites.has(index);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
    btn.setAttribute("aria-label", (active ? "إزالة من المفضلة: " : "إضافة للمفضلة: ") + OFFERS[index][0]);
  });
  var quickFav = document.querySelector("[data-action='quick-favorite']");
  if (quickFav && quickState.index !== null) {
    var activeQuick = favorites.has(quickState.index);
    quickFav.setAttribute("aria-pressed", activeQuick ? "true" : "false");
    quickFav.querySelector("span").textContent = activeQuick ? "في المفضلة" : "ضيفي للمفضلة";
  }
}

function setCategory(cat, shouldScroll){
  activeCat = cat;
  favoritesOnly = false;
  favoritesFilterBtn.setAttribute("aria-pressed", "false");
  document.querySelectorAll("#chips .chip[data-cat]").forEach(function(chip){
    chip.setAttribute("aria-pressed", chip.getAttribute("data-cat") === cat ? "true" : "false");
  });
  renderProducts();
  if (shouldScroll) document.getElementById("offers").scrollIntoView({behavior:"smooth", block:"start"});
}

function clearFilters(shouldScroll){
  activeCat = "all";
  favoritesOnly = false;
  dealsOnly = false;
  shippingOnly = false;
  search.value = "";
  sortSelect.value = "default";
  dealsOnlyBtn.setAttribute("aria-pressed", "false");
  shippingOnlyBtn.setAttribute("aria-pressed", "false");
  favoritesFilterBtn.setAttribute("aria-pressed", "false");
  document.querySelectorAll("#chips .chip[data-cat]").forEach(function(chip){
    chip.setAttribute("aria-pressed", chip.getAttribute("data-cat") === "all" ? "true" : "false");
  });
  renderProducts();
  if (shouldScroll) document.getElementById("offers").scrollIntoView({behavior:"smooth", block:"start"});
}

function showToast(message, showCartAction){
  var toast = document.getElementById("toast");
  var action = document.getElementById("toast-action");
  document.getElementById("toast-text").textContent = message;
  action.hidden = !showCartAction || document.body.classList.contains("cart-open");
  toast.hidden = false;
  requestAnimationFrame(function(){ toast.classList.add("show"); });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){
    toast.classList.remove("show");
    setTimeout(function(){ toast.hidden = true; }, 280);
  }, 3200);
}

function cartKey(index, variantIndex){
  return index + ":" + (variantIndex === null || variantIndex === undefined ? "base" : variantIndex);
}
function itemUnitPrice(item){
  if (item.bundleId) return bundlePrice(bundleById(item.bundleId));
  if (VARIANTS[item.index]) return VARIANTS[item.index][item.variantIndex].price;
  return OFFERS[item.index][2] || 0;
}
function itemLabel(item){
  if (item.bundleId) return bundleById(item.bundleId).name;
  var o = OFFERS[item.index];
  if (VARIANTS[item.index]) return o[0] + " — " + VARIANTS[item.index][item.variantIndex].label;
  return o[0];
}
function itemShippingLabel(item){
  if (item.bundleId) {
    return bundleShippingIncluded(bundleById(item.bundleId)) ? "مكونات الباقة شاملة التوصيل" : "";
  }
  return OFFERS[item.index][4] || "";
}
function cartTotals(){
  var countQty = 0, subtotal = 0, totalSavings = 0, shippingIncluded = 0;
  cart.forEach(function(item){
    countQty += item.qty;
    subtotal += itemUnitPrice(item) * item.qty;
    if (item.bundleId) {
      var bundle = bundleById(item.bundleId);
      totalSavings += bundleSavings(bundle) * item.qty;
      if (bundleShippingIncluded(bundle)) shippingIncluded += item.qty;
    } else {
      var o = OFFERS[item.index];
      totalSavings += savings(o) * item.qty;
      if (o[4]) shippingIncluded += item.qty;
    }
  });
  return {
    count: countQty,
    subtotal: subtotal,
    savings: totalSavings,
    shippingIncluded: shippingIncluded
  };
}

function addToCart(index, variantIndex, qty, options){
  options = options || {};
  if (VARIANTS[index] && (variantIndex === null || variantIndex === undefined)) {
    openQuickView(index);
    return;
  }
  var key = cartKey(index, variantIndex);
  var existing = cart.get(key);
  if (existing) existing.qty = Math.min(99, existing.qty + (qty || 1));
  else cart.set(key, {index:index, variantIndex:variantIndex, qty:qty || 1});
  updateCartUI();
  updateCardButtons();
  if (!options.silent) {
    showToast("اتضاف للسلة: " + OFFERS[index][0], true);
  }
}

function addBundleToCart(bundleId){
  var bundle = bundleById(bundleId);
  if (!bundle) return;
  var key = "bundle:" + bundleId;
  var existing = cart.get(key);
  if (existing) existing.qty = Math.min(99, existing.qty + 1);
  else cart.set(key, {bundleId:bundleId, qty:1});
  updateCartUI();
  showToast("اتضافت للسلة: " + bundle.name, true);
}

function renderCartItems(){
  var container = document.getElementById("cart-items");
  if (cart.size === 0) {
    container.innerHTML = "";
    return;
  }
  var html = "";
  cart.forEach(function(item, key){
    var bundle = item.bundleId ? bundleById(item.bundleId) : null;
    var o = bundle ? null : OFFERS[item.index];
    var title = bundle ? bundle.name : o[0];
    var imageIndex = bundle ? bundle.components[0].index : item.index;
    var unit = itemUnitPrice(item);
    var metaText = "";
    if (bundle) {
      metaText = bundle.components.length + " عروض مجمعة · خصم باقة " + bundle.discountPct + "% · ";
    } else if (VARIANTS[item.index]) {
      metaText = VARIANTS[item.index][item.variantIndex].label + " · ";
    }
    var shippingLabel = itemShippingLabel(item);
    html += '<article class="cart-item">'
      + '<img src="assets/offer-' + pad(imageIndex + 1) + '.jpg" alt="' + esc(title) + '">'
      + '<div class="cart-item-main">'
      +   '<div class="cart-item-top"><h3>' + esc(title) + '</h3>'
      +   '<button class="remove-item" type="button" data-cart-action="remove" data-key="' + key + '" aria-label="إزالة ' + esc(title) + ' من السلة">' + TRASH_ICON + '</button></div>'
      +   '<div class="cart-item-meta">' + esc(metaText) + money(unit) + ' ج ' + (bundle ? "للباقة" : "للعرض")
      +   (shippingLabel ? ' · <span class="ship">✦ ' + esc(shippingLabel) + '</span>' : '')
      +   '</div>'
      +   '<div class="cart-item-bottom">'
      +     '<div class="qty-control" aria-label="كمية ' + esc(title) + '">'
      +       '<button type="button" data-cart-action="decrease" data-key="' + key + '" aria-label="تقليل الكمية">−</button>'
      +       '<output aria-label="الكمية">' + item.qty + '</output>'
      +       '<button type="button" data-cart-action="increase" data-key="' + key + '" aria-label="زيادة الكمية">+</button>'
      +     '</div>'
      +     '<strong class="line-total">' + money(unit * item.qty) + ' ج</strong>'
      +   '</div>'
      + '</div></article>';
  });
  container.innerHTML = html;
}

function renderCartSuggestions(){
  var box = document.getElementById("cart-suggestions");
  if (cart.size === 0) {
    box.innerHTML = "";
    return;
  }
  var inCart = new Set();
  cart.forEach(function(item){
    if (item.bundleId) {
      bundleById(item.bundleId).components.forEach(function(component){
        inCart.add(component.index);
      });
    } else {
      inCart.add(item.index);
    }
  });
  var picks = [8, 10, 11, 3, 7, 0].filter(function(i){ return !inCart.has(i); }).slice(0, 2);
  if (!picks.length) {
    box.innerHTML = "";
    return;
  }
  box.innerHTML = '<h3>كمّلي طلبك</h3><p>اختيارات ممكن تعجبك مع طلبك الحالي.</p>'
    + '<div class="suggestion-list">'
    + picks.map(function(i){
        var o = OFFERS[i];
        return '<div class="suggestion">'
          + '<img src="assets/offer-' + pad(i + 1) + '.jpg" alt="' + esc(o[0]) + '">'
          + '<span><b>' + esc(o[0]) + '</b><span>' + money(offerPrice(o,i)) + ' ج' + (o[4] ? ' · ' + esc(o[4]) : '') + '</span></span>'
          + '<button type="button" data-action="add" data-index="' + i + '">ضيفي</button>'
          + '</div>';
      }).join("")
    + '</div>';
}

function orderMessage(){
  var totals = cartTotals();
  var lines = ["أهلاً، عايزة أطلب من عروض Salma Store:", ""];
  var n = 1;
  cart.forEach(function(item){
    var shippingLabel = itemShippingLabel(item);
    var line = n + ") " + itemLabel(item) + " × " + item.qty + " = " + money(itemUnitPrice(item) * item.qty) + " جنيه";
    if (shippingLabel) line += " (" + shippingLabel + ")";
    lines.push(line);
    if (item.bundleId) {
      var bundle = bundleById(item.bundleId);
      lines.push("   مكونات الباقة: " + bundle.components.map(componentLabel).join(" + "));
      lines.push("   سعر الباقة بعد خصم " + bundle.discountPct + "% بدل " + money(bundleRegularPrice(bundle)) + " جنيه");
    }
    n++;
  });
  lines.push("", "مجموع العروض: " + money(totals.subtotal) + " جنيه");
  if (totals.savings > 0) lines.push("توفير الخصومات: " + money(totals.savings) + " جنيه");

  var name = document.getElementById("customer-name").value.trim();
  var address = document.getElementById("customer-address").value.trim();
  var notes = document.getElementById("customer-notes").value.trim();
  if (name) lines.push("الاسم: " + name);
  if (address) lines.push("المنطقة / العنوان: " + address);
  if (notes) lines.push("ملاحظات: " + notes);
  lines.push("", "من فضلك أكدي لي الطلب والتوصيل.");
  return lines.join("\n");
}

function updateCartUI(){
  var totals = cartTotals();
  var badge = document.getElementById("cart-count");
  badge.textContent = totals.count;
  badge.hidden = totals.count === 0;
  document.body.classList.toggle("has-cart", totals.count > 0);

  var mobileBar = document.getElementById("mobile-cart-bar");
  mobileBar.hidden = totals.count === 0;
  document.getElementById("mobile-cart-subtitle").textContent =
    totals.count + (totals.count === 1 ? " صنف في السلة" : " أصناف في السلة");
  document.getElementById("mobile-cart-total").textContent = money(totals.subtotal) + " ج";

  document.getElementById("cart-empty").hidden = cart.size !== 0;
  document.getElementById("cart-content").hidden = cart.size === 0;
  document.getElementById("drawer-actions").hidden = cart.size === 0;

  renderCartItems();
  renderCartSuggestions();

  document.getElementById("summary-count").textContent = totals.count;
  document.getElementById("summary-savings-row").hidden = totals.savings === 0;
  document.getElementById("summary-savings").textContent = money(totals.savings) + " ج";
  document.getElementById("summary-total").textContent = money(totals.subtotal) + " ج";

  var note = "";
  if (totals.count > 0 && totals.shippingIncluded === totals.count) {
    note = "كل العروض دي مكتوب عليها شامل التوصيل أو الشحن.";
  } else if (totals.shippingIncluded > 0) {
    note = "بعض العروض شاملة التوصيل، وتوصيل الباقي هيتأكد على واتساب قبل تنفيذ الطلب.";
  } else if (totals.count > 0) {
    note = "التوصيل هيتأكد على واتساب قبل تنفيذ الطلب.";
  }
  document.getElementById("summary-shipping-note").textContent = note;
  document.getElementById("checkout-btn").href = cart.size ? WA + encodeURIComponent(orderMessage()) : "#";
}

function refreshCheckoutLink(){
  if (cart.size) {
    document.getElementById("checkout-btn").href = WA + encodeURIComponent(orderMessage());
  }
}

function setOverlayVisible(visible){
  var overlay = document.getElementById("overlay");
  if (visible) {
    overlay.hidden = false;
    requestAnimationFrame(function(){ overlay.classList.add("show"); });
    document.body.classList.add("locked");
  } else {
    overlay.classList.remove("show");
    document.body.classList.remove("locked");
    setTimeout(function(){
      if (!document.getElementById("cart-drawer").classList.contains("open") &&
          !document.getElementById("quick-modal").classList.contains("open")) {
        overlay.hidden = true;
      }
    }, 260);
  }
}

function openCart(){
  closeQuickView(true);
  clearTimeout(toastTimer);
  var toast = document.getElementById("toast");
  toast.classList.remove("show");
  toast.hidden = true;
  lastFocused = document.activeElement;
  var drawer = document.getElementById("cart-drawer");
  drawer.classList.add("open");
  document.body.classList.add("cart-open");
  drawer.setAttribute("aria-hidden", "false");
  setOverlayVisible(true);
  updateCartUI();
  setTimeout(function(){
    drawer.querySelector("[data-action='close-cart']").focus();
  }, 80);
}
function closeCart(){
  var drawer = document.getElementById("cart-drawer");
  if (!drawer.classList.contains("open")) return;
  drawer.classList.remove("open");
  document.body.classList.remove("cart-open");
  drawer.setAttribute("aria-hidden", "true");
  if (!document.getElementById("quick-modal").classList.contains("open")) setOverlayVisible(false);
  if (lastFocused && lastFocused.focus) lastFocused.focus();
}

function relatedIndexes(index){
  var cats = OFFERS[index][5];
  return OFFERS.map(function(_, i){ return i; })
    .filter(function(i){
      return i !== index && OFFERS[i][5].some(function(c){ return cats.indexOf(c) !== -1; });
    })
    .sort(function(a,b){
      var scoreA = (FEATURED.indexOf(a) !== -1 ? 3 : 0) + (OFFERS[a][4] ? 1 : 0) + discountPct(OFFERS[a]) / 100;
      var scoreB = (FEATURED.indexOf(b) !== -1 ? 3 : 0) + (OFFERS[b][4] ? 1 : 0) + discountPct(OFFERS[b]) / 100;
      return scoreB - scoreA;
    })
    .slice(0, 3);
}

function quickUnitPrice(){
  var i = quickState.index;
  if (VARIANTS[i]) return VARIANTS[i][quickState.variantIndex].price;
  return OFFERS[i][2] || 0;
}
function quickOrderMessage(){
  var i = quickState.index;
  var o = OFFERS[i];
  var label = VARIANTS[i] ? o[0] + " — " + VARIANTS[i][quickState.variantIndex].label : o[0];
  var total = quickUnitPrice() * quickState.qty;
  var lines = [
    "أهلاً، عايزة أطلب من عروض Salma Store:",
    "",
    label + " × " + quickState.qty + " = " + money(total) + " جنيه" + (o[4] ? " (" + o[4] + ")" : ""),
    "",
    "من فضلك أكدي لي الطلب والتوصيل."
  ];
  return lines.join("\n");
}
function updateQuickTotals(){
  var total = quickUnitPrice() * quickState.qty;
  document.getElementById("quick-qty-output").textContent = quickState.qty;
  document.getElementById("quick-total").textContent = money(total) + " ج";
  document.getElementById("quick-current-price").innerHTML = money(quickUnitPrice()) + " <small>جنيه</small>";
  document.getElementById("quick-order-link").href = WA + encodeURIComponent(quickOrderMessage());
}

function openQuickView(index){
  closeCart();
  lastFocused = document.activeElement;
  quickState = {index:index, variantIndex:0, qty:1};
  var o = OFFERS[index];
  var pct = discountPct(o);
  var save = savings(o);
  var variants = VARIANTS[index];
  var related = relatedIndexes(index);

  var variantHTML = "";
  if (variants) {
    variantHTML = '<fieldset class="variant-group" style="border:0;padding:0;margin-inline:0">'
      + '<legend>اختاري العرض</legend><div class="variant-options">'
      + variants.map(function(v, vi){
          return '<label class="variant-option">'
            + '<input type="radio" name="quick-variant" value="' + vi + '" aria-label="' + esc(v.label) + ' بسعر ' + money(v.price) + ' جنيه"' + (vi === 0 ? " checked" : "") + '>'
            + '<span>' + esc(v.label) + '<strong>' + money(v.price) + ' ج</strong></span>'
            + '</label>';
        }).join("")
      + '</div></fieldset>';
  }

  document.getElementById("quick-content").innerHTML =
    '<div class="quick-layout">'
    + '<div class="quick-media">'
    +   '<img src="assets/offer-' + pad(index + 1) + '.jpg" alt="' + esc(o[0]) + '">'
    +   (pct ? '<span class="badge-off">خصم ' + pct + '%</span>' : '')
    +   (o[4] ? '<span class="badge-ship">✦ ' + esc(o[4]) + '</span>' : '')
    + '</div>'
    + '<div class="quick-body">'
    +   '<span class="quick-cat">' + o[5].map(function(c){ return CATS[c]; }).join(" · ") + '</span>'
    +   '<h2 id="quick-title">' + esc(o[0]) + '</h2>'
    +   '<p class="quick-desc">' + esc(o[1]) + '</p>'
    +   '<div class="quick-price-row">'
    +     '<span class="quick-price" id="quick-current-price"></span>'
    +     (o[3] ? '<span class="old">' + money(o[3]) + ' ج</span>' : '')
    +     (save ? '<span class="quick-saving">وفّري ' + money(save) + ' ج</span>' : '')
    +   '</div>'
    +   variantHTML
    +   '<div class="quick-controls">'
    +     '<div><div class="quick-qty-label">الكمية</div>'
    +       '<div class="qty-control" aria-label="كمية العرض">'
    +         '<button type="button" data-action="quick-decrease" aria-label="تقليل الكمية">−</button>'
    +         '<output id="quick-qty-output">1</output>'
    +         '<button type="button" data-action="quick-increase" aria-label="زيادة الكمية">+</button>'
    +       '</div></div>'
    +     '<div class="quick-total"><span>المجموع</span><strong id="quick-total"></strong></div>'
    +   '</div>'
    +   '<div class="quick-actions">'
    +     '<button class="quick-add" type="button" data-action="quick-add">' + BAG_ICON + 'ضيفي للسلة</button>'
    +     '<a class="quick-order" id="quick-order-link" target="_blank" rel="noopener" href="#">' + WA_ICON + 'اطلبي ده بس</a>'
    +   '</div>'
    +   '<button class="quick-favorite" type="button" data-action="quick-favorite" aria-pressed="' + favorites.has(index) + '">' + HEART_ICON + '<span>' + (favorites.has(index) ? "في المفضلة" : "ضيفي للمفضلة") + '</span></button>'
    + '</div></div>'
    + (related.length
      ? '<section class="related"><h3>يعجبك كمان</h3><div class="related-list">'
        + related.map(function(i){
            return '<button class="related-item" type="button" data-action="view" data-index="' + i + '">'
              + '<img src="assets/offer-' + pad(i + 1) + '.jpg" alt="' + esc(OFFERS[i][0]) + '" loading="lazy">'
              + '<span><b>' + esc(OFFERS[i][0]) + '</b><span>' + money(offerPrice(OFFERS[i],i)) + ' ج' + (OFFERS[i][4] ? ' · شامل التوصيل' : '') + '</span></span>'
              + '</button>';
          }).join("")
        + '</div></section>'
      : '');

  var modal = document.getElementById("quick-modal");
  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  setOverlayVisible(true);
  requestAnimationFrame(function(){ modal.classList.add("open"); });
  updateQuickTotals();
  updateFavoriteUI();
  document.getElementById("quick-content").scrollTop = 0;
  setTimeout(function(){
    modal.querySelector("[data-action='close-quick']").focus();
  }, 80);
}

function closeQuickView(keepOverlay){
  var modal = document.getElementById("quick-modal");
  if (!modal.classList.contains("open") && modal.hidden) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  setTimeout(function(){ modal.hidden = true; }, 260);
  if (!keepOverlay && !document.getElementById("cart-drawer").classList.contains("open")) {
    setOverlayVisible(false);
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }
}

function toggleFavorite(index){
  var added;
  if (favorites.has(index)) {
    favorites.delete(index);
    added = false;
  } else {
    favorites.add(index);
    added = true;
  }
  updateFavoriteUI();
  showToast(added ? "اتضاف للمفضلة: " + OFFERS[index][0] : "اتشال من المفضلة: " + OFFERS[index][0], false);
  if (favoritesOnly) renderProducts();
}

function copyOrderSummary(){
  if (!cart.size) return;
  var text = orderMessage();
  function done(){ showToast("اتنسخ ملخص الطلب", false); }
  function fallback(){
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      done();
    } catch (e) {
      showToast("النسخ مش متاح هنا، ابعتّي الطلب من واتساب على طول", false);
    }
    document.body.removeChild(ta);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(fallback);
  } else {
    fallback();
  }
}

document.addEventListener("click", function(e){
  var categoryLink = e.target.closest("[data-category-link]");
  if (categoryLink) {
    setCategory(categoryLink.getAttribute("data-category-link"), true);
    return;
  }

  var actionEl = e.target.closest("[data-action]");
  if (actionEl) {
    var action = actionEl.getAttribute("data-action");
    var index = actionEl.hasAttribute("data-index") ? Number(actionEl.getAttribute("data-index")) : null;

    if (action === "view" && index !== null) openQuickView(index);
    else if (action === "add" && index !== null) addToCart(index, null, 1);
    else if (action === "add-bundle") addBundleToCart(actionEl.getAttribute("data-bundle-id"));
    else if (action === "favorite" && index !== null) toggleFavorite(index);
    else if (action === "best-deals") {
      clearFilters(false);
      dealsOnly = true;
      dealsOnlyBtn.setAttribute("aria-pressed", "true");
      sortSelect.value = "discount";
      renderProducts();
      document.getElementById("offers").scrollIntoView({behavior:"smooth", block:"start"});
    }
    else if (action === "clear-filters") clearFilters(true);
    else if (action === "close-cart") closeCart();
    else if (action === "close-cart-shop") {
      closeCart();
      setTimeout(function(){
        document.getElementById("offers").scrollIntoView({behavior:"smooth", block:"start"});
      }, 60);
    }
    else if (action === "close-quick") closeQuickView(false);
    else if (action === "quick-increase") {
      quickState.qty = Math.min(99, quickState.qty + 1);
      updateQuickTotals();
    }
    else if (action === "quick-decrease") {
      quickState.qty = Math.max(1, quickState.qty - 1);
      updateQuickTotals();
    }
    else if (action === "quick-add") {
      addToCart(
        quickState.index,
        VARIANTS[quickState.index] ? quickState.variantIndex : null,
        quickState.qty
      );
    }
    else if (action === "quick-favorite") toggleFavorite(quickState.index);
    return;
  }

  var cartActionEl = e.target.closest("[data-cart-action]");
  if (cartActionEl) {
    var key = cartActionEl.getAttribute("data-key");
    var item = cart.get(key);
    if (!item) return;
    var cartAction = cartActionEl.getAttribute("data-cart-action");
    if (cartAction === "increase") item.qty = Math.min(99, item.qty + 1);
    else if (cartAction === "decrease") {
      item.qty -= 1;
      if (item.qty <= 0) cart.delete(key);
    }
    else if (cartAction === "remove") {
      cart.delete(key);
      showToast("اتشال من السلة: " + itemLabel(item), false);
    }
    updateCartUI();
    updateCardButtons();
  }
});

document.addEventListener("change", function(e){
  if (e.target.name === "quick-variant") {
    quickState.variantIndex = Number(e.target.value);
    updateQuickTotals();
  }
});

document.getElementById("chips").addEventListener("click", function(e){
  var btn = e.target.closest(".chip[data-cat]");
  if (!btn) return;
  setCategory(btn.getAttribute("data-cat"), false);
});

favoritesFilterBtn.addEventListener("click", function(){
  favoritesOnly = !favoritesOnly;
  favoritesFilterBtn.setAttribute("aria-pressed", favoritesOnly ? "true" : "false");
  if (favoritesOnly) {
    activeCat = "all";
    document.querySelectorAll("#chips .chip[data-cat]").forEach(function(chip){
      chip.setAttribute("aria-pressed", chip.getAttribute("data-cat") === "all" ? "true" : "false");
    });
  }
  renderProducts();
});

dealsOnlyBtn.addEventListener("click", function(){
  dealsOnly = !dealsOnly;
  dealsOnlyBtn.setAttribute("aria-pressed", dealsOnly ? "true" : "false");
  renderProducts();
});
shippingOnlyBtn.addEventListener("click", function(){
  shippingOnly = !shippingOnly;
  shippingOnlyBtn.setAttribute("aria-pressed", shippingOnly ? "true" : "false");
  renderProducts();
});
clearFiltersBtn.addEventListener("click", function(){ clearFilters(false); });
search.addEventListener("input", function(){
  renderProducts();
  var rect = search.getBoundingClientRect();
  if (rect.top < 0 || rect.bottom > window.innerHeight) {
    document.getElementById("offers").scrollIntoView({block:"start"});
  }
});
clearSearchBtn.addEventListener("click", function(){
  search.value = "";
  renderProducts();
  search.focus();
});
sortSelect.addEventListener("change", renderProducts);

document.getElementById("nav-cart").addEventListener("click", openCart);
document.getElementById("mobile-cart-bar").addEventListener("click", openCart);
document.getElementById("toast-action").addEventListener("click", function(){
  document.getElementById("toast").classList.remove("show");
  openCart();
});
document.getElementById("nav-favorites").addEventListener("click", function(){
  if (!favoritesOnly) favoritesFilterBtn.click();
  document.getElementById("offers").scrollIntoView({behavior:"smooth", block:"start"});
});
document.getElementById("overlay").addEventListener("click", function(){
  closeCart();
  closeQuickView(false);
});
document.addEventListener("keydown", function(e){
  if (e.key === "Escape") {
    closeCart();
    closeQuickView(false);
  }
});

["customer-name", "customer-address", "customer-notes"].forEach(function(id){
  document.getElementById(id).addEventListener("input", refreshCheckoutLink);
});
document.getElementById("copy-order").addEventListener("click", copyOrderSummary);
document.getElementById("clear-cart").addEventListener("click", function(){
  var btn = this;
  if (!btn.classList.contains("confirming")) {
    btn.classList.add("confirming");
    btn.textContent = "متأكدة؟ دوسي تاني";
    clearTimeout(clearCartTimer);
    clearCartTimer = setTimeout(function(){
      btn.classList.remove("confirming");
      btn.textContent = "إفراغ السلة";
    }, 3500);
    return;
  }
  clearTimeout(clearCartTimer);
  cart.clear();
  btn.classList.remove("confirming");
  btn.textContent = "إفراغ السلة";
  updateCartUI();
  updateCardButtons();
  showToast("السلة اتفضّت", false);
});

/* category and chip counts */
(function(){
  var counts = {all:OFFERS.length, clean:0, hair:0, perfume:0, luxury:0};
  OFFERS.forEach(function(o){
    o[5].forEach(function(c){ counts[c]++; });
  });
  document.querySelectorAll("[data-category-count]").forEach(function(el){
    el.textContent = counts[el.getAttribute("data-category-count")] + " عرض";
  });
  document.querySelectorAll("[data-chip-count]").forEach(function(el){
    el.textContent = counts[el.getAttribute("data-chip-count")];
  });
})();

/* ticker content, duplicated for a seamless loop */
(function(){
  var items = [
    "عروض ديسمبر",
    "خصومات لحد <b>50%</b>",
    "باقات سلمى بخصم إضافي <b>10%</b>",
    "ضيفي أكتر من عرض في <b>سلة واحدة</b>",
    "بعض العروض <b>شاملة التوصيل</b>",
    "الطلب من واتساب في دقيقة",
    "30 عرض للشعر والعطور والبيت"
  ];
  var seq = items.map(function(t){ return "<span>✦ " + t + "</span>"; }).join("");
  document.getElementById("ticker").innerHTML = seq + seq + seq + seq;
})();

renderBundles();
renderProducts();
updateCartUI();
