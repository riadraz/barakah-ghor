const DEMO = true; // চালু করার দিন false করুন | set to false on launch day
const PHONE = "8801327369746"; // WhatsApp Business নম্বর
const categories = {all:["সব পণ্য","All items"],R:["রান্নাঘর","Kitchen"],M:["মিষ্টি ও বেকারি","Sweets & bakery"],B:["বাজার","Groceries"],P:["পাঠশালা","School"],C:["পরিচ্ছন্নতা","Cleaning"],T:["ব্যক্তিগত যত্ন","Personal care"],N:["নামাজ ও ঘর","Prayer & home"],H:["ভেষজ","Herbal"],S:["শিশু","Kids"],G:["গৃহস্থালি","Household"],D:["পোশাক","Clothing"],K:["ঘরের খাবার","Home food"],F:["আসবাব","Furniture"],O:["অফার","Offers"]};
// image: "images/products/R01.jpg"
const products = [
  {code:"R01-200G",name:"হলুদ গুঁড়া",en:"Turmeric powder",sizeEn:"200 g",size:"২০০ গ্রাম",price:"",image:"images/products/bg-r01-200g-main-v1.jpg"},
  {code:"R01-500G",name:"হলুদ গুঁড়া",en:"Turmeric powder",sizeEn:"500 g",size:"৫০০ গ্রাম",price:"",image:"images/products/bg-r01-500g-main-v1.jpg"},
  {code:"R02",name:"আমের আচার",en:"Mango pickle",sizeEn:"400 g",size:"৪০০ গ্রাম",price:"",image:"images/products/bg-r02-400g-main-v1.jpg"},
  {code:"M01",name:"নারকেল পিঠা",en:"Coconut pitha",sizeEn:"6 pieces",size:"৬টি",price:"",image:"images/products/bg-m01-6pc-main-v1.jpg"},
  {code:"B01",name:"ফ্যামিলি কম্বো",en:"Family combo",sizeEn:"Rice, dal, oil",size:"চাল, ডাল, তেল",price:"",image:"images/products/bg-b01-std-main-v1.jpg"},
  {code:"P01",name:"খাতার সেট",en:"Notebook set",sizeEn:"6 pieces",size:"৬টি",price:"",image:"images/products/bg-p01-6pc-main-v1.jpg"},
  {code:"C01",name:"ডিশ ওয়াশ লিকুইড",en:"Dishwashing liquid",sizeEn:"500 ml",size:"৫০০ মিলি",price:"",image:"images/products/bg-c01-500ml-main-v1.jpg"},
  {code:"C02",name:"ডিটারজেন্ট পাউডার",en:"Detergent powder",sizeEn:"500 g",size:"৫০০ গ্রাম",price:"",image:"images/products/bg-c02-500g-main-v1.jpg"},
  {code:"T01",name:"নারকেল তেল",en:"Coconut oil",sizeEn:"200 ml",size:"২০০ মিলি",price:"",image:"images/products/bg-t01-200ml-main-v1.jpg"},
  {code:"T02",name:"গোসলের সাবান",en:"Bath soap",sizeEn:"3 pieces",size:"৩টি",price:"",image:"images/products/bg-t02-3pc-main-v1.jpg"},
  {code:"N01",name:"জায়নামাজ",en:"Prayer mat",sizeEn:"1 piece",size:"১টি",price:"",image:"images/products/bg-n01-1pc-main-v1.jpg"},
  {code:"N02",name:"তসবিহ",en:"Prayer beads",sizeEn:"1 piece",size:"১টি",price:"",image:"images/products/bg-n02-1pc-main-v1.jpg"},
  {code:"H01",name:"মধু",en:"Honey",sizeEn:"250 g",size:"২৫০ গ্রাম",price:"",image:"images/products/bg-h01-250g-main-v1.jpg"},
  {code:"H02",name:"কালোজিরা",en:"Black seed",sizeEn:"100 g",size:"১০০ গ্রাম",price:"",image:"images/products/bg-h02-100g-main-v1.jpg"},
  {code:"S01",name:"বেবি ডায়াপার",en:"Baby diapers",sizeEn:"20 pieces",size:"২০টি",price:"",image:"images/products/bg-s01-20pc-main-v1.jpg"},
  {code:"S02",name:"বেবি ওয়াইপস",en:"Baby wipes",sizeEn:"80 sheets",size:"৮০টি",price:"",image:"images/products/bg-s02-80pc-main-v1.jpg"},
  {code:"G01",name:"বয়াম সেট",en:"Storage jar set",sizeEn:"3 pieces",size:"৩টি",price:"",image:"images/products/bg-g01-3pc-main-v1.jpg"},
  {code:"G02",name:"এলইডি বাতি",en:"LED bulb",sizeEn:"1 piece",size:"১টি",price:"",image:"images/products/bg-g02-1pc-main-v1.jpg"},
  {code:"D01",name:"গামছা",en:"Gamcha (cotton towel)",sizeEn:"3 pieces",size:"৩টি",price:"",image:"images/products/bg-d01-3pc-main-v1.jpg"},
  {code:"D02",name:"লুঙ্গি",en:"Lungi",sizeEn:"1 piece",size:"১টি",price:"",image:"images/products/bg-d02-1pc-main-v1.jpg"},
  {code:"K01",name:"খিচুড়ি",en:"Khichuri",sizeEn:"1 serving",size:"১ জনের",price:"",image:"images/products/bg-k01-1pl-main-v1.jpg"},
  {code:"K02",name:"পরোটা",en:"Paratha",sizeEn:"10 pieces",size:"১০টি",price:"",image:"images/products/bg-k02-10pc-main-v1.jpg"},
  {code:"F01",name:"ভাঁজ করা টেবিল",en:"Folding table",sizeEn:"1 piece",size:"১টি",price:"",image:"images/products/bg-f01-1pc-main-v1.jpg"},
  {code:"F02",name:"জুতার তাক",en:"Shoe rack",sizeEn:"1 piece",size:"১টি",price:"",image:"images/products/bg-f02-1pc-main-v1.jpg"},
  {code:"O01",name:"রমজান প্যাক",en:"Ramadan pack",sizeEn:"Iftar items",size:"ইফতার সামগ্রী",price:"",image:"images/products/bg-o01-std-main-v1.jpg"}
];
const $ = id => document.getElementById(id);
const wa = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text + "\n" + t("আমি শর্তাবলি ও গোপনীয়তা নীতি পড়েছি এবং অর্ডারের জন্য আমার তথ্য ব্যবহারে সম্মত।", "I have read the terms and privacy policy and agree to my data being used for this order.") + "\n" + new URL("policies.html", location.href).href)}`;
// প্রশ্নের জন্য, অর্ডার নয় | questions only, works in demo mode too
const ask = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
let lang = "bn";
try { if (localStorage.getItem("lang") === "en") lang = "en"; } catch {}
const t = (bn, en) => lang === "en" ? en : bn;
let current = categories[location.hash.slice(1)] ? location.hash.slice(1) : "all";

function render(){
  const q = $("search").value.trim().toLowerCase();
  const list = products.filter(p => (current==="all" || p.code[0]===current) && (p.name + " " + p.en).toLowerCase().includes(q));
  $("heading").textContent = t(...categories[current]);
  $("empty").hidden = list.length > 0;
  $("grid").innerHTML = list.map(p => { const name = t(p.name,p.en); return `<article class="card">
    <div class="pic">${p.image ? `<img src="${p.image}" alt="${name}" loading="lazy">` : p.code}</div>
    <div class="body"><h3>${name}</h3><p>${t(p.size,p.sizeEn)}<br>${DEMO ? t("নমুনা পণ্য","Sample item") : p.price ? "৳"+p.price : t("দাম জানতে মেসেজ দিন","Message us for the price")}</p>
    ${DEMO ? `<p><strong>${t("শীঘ্রই আসছে","Coming soon")}</strong></p><a class="btn ask" target="_blank" rel="noopener" aria-label="${name} ${t(p.size,p.sizeEn)}: ${t("হোয়াটসঅ্যাপে জিজ্ঞেস করুন","Ask on WhatsApp")}" href="${ask(t(`আসসালামু আলাইকুম। ${name} ${p.size} (${p.code}) সম্পর্কে জানতে চাই।`,`Hello, I have a question about ${name} ${p.sizeEn} (${p.code}).`))}">${t("হোয়াটসঅ্যাপে জিজ্ঞেস করুন","Ask on WhatsApp")}</a>` : `<a class="btn" href="${wa(t(`আমি ${p.code} ${name} অর্ডার করতে চাই`,`I want to order ${p.code} ${name}`))}">${t("হোয়াটসঅ্যাপে অর্ডার","Order on WhatsApp")}</a>`}</div></article>`; }).join("");
  document.querySelectorAll(".cat").forEach(b => b.setAttribute("aria-pressed", b.dataset.key===current));
}
function applyLang(){
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-en]").forEach(el => { el.dataset.bn ??= el.textContent; el.textContent = t(el.dataset.bn, el.dataset.en); });
  $("lang").textContent = t("English","বাংলা");
  $("lang").lang = t("en","bn");
  $("search").placeholder = t("পণ্য খুঁজুন","Search items");
  $("search").setAttribute("aria-label", $("search").placeholder);
  $("cats").setAttribute("aria-label", t("ক্যাটাগরি","Categories"));
  $("cats").innerHTML = Object.entries(categories).map(([k,v]) => `<button class="cat" data-key="${k}">${t(...v)}</button>`).join("");
  if (!DEMO) document.querySelector("[data-order]").href = wa(t("আমি অর্ডার করতে চাই","I want to order"));
  $("chat").href = ask(t("আসসালামু আলাইকুম। বরকত ঘর সম্পর্কে একটি প্রশ্ন আছে।","Hello, I have a question about Barakah Ghor."));
  render();
}
$("cats").onclick = e => { const k = e.target.dataset.key; if(k){ current=k; history.replaceState(null,"","#"+k); render(); } };
$("search").oninput = render;
$("lang").onclick = () => { lang = t("en","bn"); try { localStorage.setItem("lang", lang); } catch {} applyLang(); };
if (DEMO) {
  document.querySelector("[data-order]").style.display = "none";
  const set = (id, bn, en) => { $(id).textContent = bn; $(id).dataset.en = en; };
  set("delivery", "পশ্চিম শেওড়াপাড়ায় হোম ডেলিভারি শীঘ্রই আসছে।", "Home delivery in West Shewrapara is coming soon.");
  set("packnote", "চালু হওয়ার দিন থেকে আমরা এই নিয়মে প্যাক করব।", "We will pack this way from our opening day.");
  $("packnote").hidden = false;
  set("empty", "কিছু পাওয়া যায়নি।", "Nothing found.");
  document.head.insertAdjacentHTML("beforeend", '<meta name="robots" content="noindex">');
} else $("demo").remove();
applyLang();
