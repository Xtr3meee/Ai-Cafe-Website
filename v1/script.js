var MENU=[
["drinks","Espresso",90,"Double shot, rich and short."],
["drinks","Cappuccino",140,"Espresso, steamed milk, thick foam."],
["drinks","Cold coffee",160,"Blended with ice cream."],
["drinks","Masala chai",70,"Ginger, cardamom, strong tea."],
["food","Veg sandwich",120,"Grilled, with green chutney."],
["food","Blueberry muffin",110,"Baked this morning."],
["food","Choco cookie",60,"Soft centre, crisp edge."],
["food","Pasta in white sauce",210,"Creamy, with garlic bread."],
["drinks","Iced lemon tea",100,"Black tea, fresh lemon, mint."],
["drinks","Hot chocolate",150,"Dark cocoa, a marshmallow on top."],
["drinks","Mango lassi",130,"Thick curd, ripe mango, pinch of cardamom."],
["food","Bun maska",80,"Soft bun, salted butter, dunk in chai."],
["food","Paneer tikka wrap",170,"Smoky paneer, onions, mint chutney."],
["food","Masala fries",120,"Crisp fries with chaat masala."],
["specials","Rose pistachio latte",190,"Espresso, milk, rose syrup, crushed pistachio."],
["specials","Jaggery cold brew",180,"Steeped 16 hours, sweetened with jaggery."],
["specials","Saffron cake slice",150,"Light sponge, saffron milk, almond crumb."],
["specials","Cardamom cinnamon roll",130,"Warm, sticky and baked at 8 am."]
];
var cart={};
try{cart=JSON.parse(sessionStorage.getItem("cafeCart")||"{}")}catch(e){cart={}}
function save(){try{sessionStorage.setItem("cafeCart",JSON.stringify(cart))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var S='<svg viewBox="0 0 64 64" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
var ICONS=[
S+'<ellipse cx="32" cy="48" rx="22" ry="5" fill="var(--hot)"/><path d="M18 26h26v8a13 13 0 0 1-26 0z" fill="var(--surface)"/><path d="M44 29h3a4 4 0 0 1 0 8h-4"/><path d="M26 12c-3 4 3 6 0 9M34 12c-3 4 3 6 0 9"/></svg>',
S+'<ellipse cx="32" cy="50" rx="24" ry="5" fill="var(--hot)"/><path d="M12 28h36v6a18 18 0 0 1-36 0z" fill="var(--surface)"/><path d="M48 31h4a5 5 0 0 1 0 10h-6"/><ellipse cx="30" cy="28" rx="15" ry="4" fill="var(--hot)"/></svg>',
S+'<path d="M20 20h24l-3 32H23z" fill="var(--surface)"/><path d="M22 32h20l-1.5 20h-17z" fill="var(--hot)"/><path d="M34 20l6-12h6"/><rect x="25" y="25" width="6" height="6" rx="1.5"/></svg>',
S+'<path d="M20 18h24l-3 32a4 4 0 0 1-4 3H27a4 4 0 0 1-4-3z" fill="var(--hot)"/><path d="M22 28h20"/><path d="M27 6c-3 4 3 6 0 9M37 6c-3 4 3 6 0 9"/></svg>',
S+'<rect x="10" y="44" width="44" height="9" rx="4" fill="var(--hot)"/><path d="M10 42c4-5 8 3 12-1s8 3 12-1 8 3 12-1 4 1 8-1v6H10z" fill="var(--accent)"/><rect x="11" y="34" width="42" height="7" rx="3" fill="#e0583f"/><path d="M10 33a12 12 0 0 1 12-12h20a12 12 0 0 1 12 12z" fill="var(--hot)"/><path d="M32 6v15"/><circle cx="32" cy="6" r="2.5" fill="var(--surface)"/></svg>',
S+'<path d="M14 34a18 18 0 0 1 36 0z" fill="var(--hot)"/><path d="M16 34l4 18h24l4-18z" fill="var(--surface)"/><path d="M26 26v.1M34 22v.1M40 28v.1" stroke-width="5" stroke="var(--accent)"/></svg>',
S+'<circle cx="32" cy="32" r="22" fill="var(--hot)"/><path d="M24 24v.1M40 26v.1M30 38v.1M42 40v.1M22 38v.1" stroke-width="5"/></svg>',
S+'<path d="M10 34c0-14 44-14 44 0z" fill="#f5d98a"/><path d="M18 31c4-6 9-6 13 0s9 6 14 0M21 25c3-4 7-4 10 0s6 4 9 0"/><path d="M26 22v.1M38 21v.1M33 28v.1" stroke="var(--accent)" stroke-width="5"/><path d="M8 34h48a24 18 0 0 1-48 0z" fill="var(--surface)"/><path d="M50 8v12M45 8v8a5 5 0 0 0 10 0V8"/></svg>',
S+'<path d="M20 18h24l-3 34H23z" fill="#f7e07a"/><path d="M22 28h20"/><circle cx="46" cy="20" r="9" fill="#f7e07a"/><path d="M46 11v18M37 20h18"/><path d="M30 18l5-10"/></svg>',
S+'<path d="M14 24h30v20a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8z" fill="#7a4a2b"/><path d="M44 28h4a5 5 0 0 1 0 12h-4"/><circle cx="24" cy="22" r="5" fill="var(--surface)"/><circle cx="35" cy="21" r="5" fill="var(--surface)"/></svg>',
S+'<path d="M20 18h24l-3 34H23z" fill="#ffc94d"/><path d="M22 28h20"/><path d="M36 18l5-12h5"/><path d="M28 38c3-4 6-4 8 0" /></svg>',
S+'<path d="M10 40a22 22 0 0 1 44 0z" fill="var(--hot)"/><path d="M12 40h40v6a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6z" fill="var(--surface)"/><rect x="26" y="26" width="12" height="9" rx="2" fill="#ffe27a"/><path d="M26 30h12"/></svg>',
S+'<path d="M12 48L40 12l10 8-28 36z" fill="var(--surface)"/><path d="M16 46L42 14l8 6-26 33z" fill="var(--t1)"/><path d="M30 28l6 5" stroke="var(--accent)" stroke-width="4"/><path d="M12 48l10 8"/></svg>',
S+'<path d="M18 34h28l-4 20H22z" fill="#e0583f"/><path d="M22 34V16M28 34V12M34 34V18M40 34V14" stroke="#e0a82e" stroke-width="5"/><path d="M18 34h28"/></svg>',
S+'<path d="M20 18h24l-3 34H23z" fill="#f4a9b8"/><path d="M22 28h20"/><path d="M32 18l6-8"/><circle cx="32" cy="14" r="7" fill="#e0583f"/><path d="M32 14m0 0a2 2 0 0 1 4 0a4 4 0 0 1-8 0"/></svg>',
S+'<rect x="18" y="16" width="28" height="38" rx="5" fill="#5b3a24"/><rect x="21" y="8" width="22" height="8" rx="2" fill="var(--hot)"/><rect x="24" y="26" width="9" height="9" rx="2" fill="var(--surface)"/><rect x="33" y="38" width="9" height="9" rx="2" fill="var(--surface)"/></svg>',
S+'<path d="M8 46V30l48-10v26z" fill="var(--surface)"/><path d="M8 36l48-10M8 41l48-10" stroke="var(--hot)"/><path d="M8 30l48-10"/><circle cx="46" cy="14" r="5" fill="#e0583f"/><path d="M8 46h48"/></svg>',
S+'<circle cx="32" cy="32" r="22" fill="var(--hot)"/><path d="M32 32a3 3 0 0 1 6 0a6 6 0 0 1-12 0a9 9 0 0 1 18 0a12 12 0 0 1-24 0" /><path d="M12 22c4-6 10-10 18-11" stroke="var(--surface)"/></svg>'];
var T=["","t2","t3","t4"];
function toast(m){var t=document.getElementById("toast");if(!t){t=document.createElement("div");t.id="toast";t.setAttribute("role","status");document.body.appendChild(t)}t.textContent=m;t.classList.add("on");clearTimeout(t.h);t.h=setTimeout(function(){t.classList.remove("on")},1800)}
function badge(){var n=0;for(var k in cart)n+=cart[k];var c=document.getElementById("cc");if(c){c.textContent=n;c.parentNode.setAttribute("aria-label","Your order, "+n+" items");c.parentNode.classList.remove("bump");void c.parentNode.offsetWidth;c.parentNode.classList.add("bump")}}
function drawMenu(){
 document.querySelectorAll("[data-cat]").forEach(function(box){
  box.innerHTML=MENU.map(function(x,i){return x[0]!==box.dataset.cat?"":
   '<div class="item '+T[i%4]+'">'+(x[0]==="specials"?'<span class="tag">House special</span>':"")+'<div class="ph">'+ICONS[i]+'</div><div class="body"><div class="top"><h3>'+esc(x[1])+'</h3><span class="price">₹'+x[2]+'</span></div><p>'+esc(x[3])+'</p><button class="add" data-i="'+i+'" aria-label="Add '+esc(x[1])+' to order">Add</button></div></div>'}).join("");
 });
}
function drawCart(){var c0=document.getElementById("cc");if(c0){var n0=0;for(var k0 in cart)n0+=cart[k0];c0.textContent=n0;c0.parentNode.setAttribute("aria-label","Your order, "+n0+" items")}
 var k=Object.keys(cart),b=document.getElementById("cartbody");if(!b)return;
 if(!k.length){b.innerHTML='Nothing added yet. Pick items on the <a href="menu.html">menu</a>.';return}
 var tot=0;
 b.innerHTML="<ul>"+k.map(function(i){var x=MENU[i],q=cart[i];tot+=x[2]*q;return"<li>"+esc(x[1])+" × "+q+" (₹"+x[2]*q+')</li>'}).join("")+"</ul><strong>Total: ₹"+tot+"</strong>";
}
document.addEventListener("click",function(e){
 var b=e.target.closest&&e.target.closest(".add");if(!b)return;var i=b.dataset.i;
 cart[i]=(cart[i]||0)+1;save();b.textContent="Added ("+cart[i]+")";drawCart();badge();toast(MENU[i][1]+" added to your order")
});
var form=document.getElementById("f");
if(form)form.addEventListener("submit",function(e){
 e.preventDefault();
 var n=document.getElementById("n").value.trim(),p=document.getElementById("p").value.replace(/\s/g,"");
 document.getElementById("en").textContent=n?"":"Enter your name.";
 document.getElementById("ep").textContent=/^\d{10}$/.test(p)?"":"Enter a 10-digit phone number.";
 var okN=!!n,okP=/^\d{10}$/.test(p);document.getElementById("n").setAttribute("aria-invalid",!okN);document.getElementById("p").setAttribute("aria-invalid",!okP);if(!okN){document.getElementById("n").focus();return}if(!okP){document.getElementById("p").focus();return}
 var d=document.getElementById("done");d.hidden=false;
 d.textContent="Thanks, "+n+". Your request is noted for "+document.getElementById("t").value.toLowerCase()+". (Prototype: nothing was actually sent.)";
 cart={};save();drawCart();drawMenu();e.target.reset();
});
drawMenu();drawCart();
