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
try{cart=JSON.parse(sessionStorage.getItem("cafeCart2")||"{}")}catch(e){cart={}}
function save(){try{sessionStorage.setItem("cafeCart2",JSON.stringify(cart))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function count(){var n=0;for(var k in cart)n+=cart[k].q;return n}
function itemCount(i){var n=0;for(var k in cart)if(cart[k].i==i)n+=cart[k].q;return n}
function groups(i){var g=[];
 if(MENU[i][0]==="drinks"||i===14||i===15){g.push(["Size",[["Regular",0],["Large",30]]]);
  if([1,2,9,14].indexOf(i)>-1)g.push(["Milk",[["Whole milk",0],["Oat milk",30],["Soy milk",20]]]);
  g.push(["Sugar",[["Normal sugar",0],["Less sugar",0],["No sugar",0]]])}
 else if([4,7,12,13].indexOf(i)>-1){g.push(["Spice",[["Mild",0],["Medium",0],["Spicy",0]]]);
  if(i!==13)g.push(["Cheese",[["Regular",0],["Extra cheese",25]]])}
 return g}
function lineP(l){var p=MENU[l.i][2],g=groups(l.i);l.o.forEach(function(c,j){p+=g[j][1][c][1]});return p}
function descOf(l){var g=groups(l.i),d=[];l.o.forEach(function(c,j){if(c)d.push(g[j][1][c][0])});return d.join(", ")||"Standard"}
function addLine(i,o){var k=i+"|"+o.join(".");if(!cart[k])cart[k]={i:i,o:o,q:0};cart[k].q++;save();drawCart();badge()}
/* icons: flat shapes, no outlines */
var G={
cup:function(a,b){return'<path d="M14 26h32v9a16 16 0 0 1-32 0z" fill="'+a+'"/><path d="M46 30h4a5 5 0 0 1 0 10h-5" fill="none" stroke="'+a+'" stroke-width="4"/><ellipse cx="30" cy="26" rx="16" ry="4" fill="'+b+'"/><path d="M20 33v4" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>'},
glass:function(a,b,c){return'<path d="M19 14h26l-3.5 36a4 4 0 0 1-4 4h-11a4 4 0 0 1-4-4z" fill="'+a+'"/><path d="M19 14h26l-.8 8H19.8z" fill="'+b+'"/><path d="M38 6l-3 20" stroke="'+b+'" stroke-width="3.5" stroke-linecap="round"/><path d="M24 28l1.5 18" stroke="#fff" stroke-opacity=".4" stroke-width="3" stroke-linecap="round"/>'+(c?'<circle cx="27" cy="18" r="1.7" fill="'+c+'"/><circle cx="34" cy="19" r="1.7" fill="'+c+'"/><circle cx="31" cy="16" r="1.7" fill="'+c+'"/>':'')},
kulhad:function(a,b){return'<path d="M18 22h28l-5 28a4 4 0 0 1-4 3.5H27a4 4 0 0 1-4-3.5z" fill="'+a+'"/><path d="M18 22h28l-.8 5H18.8z" fill="'+b+'"/><path d="M25 32l2 14" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/><path d="M26 8c-3 3 3 5 0 9M34 8c-3 3 3 5 0 9" fill="none" stroke="'+a+'" stroke-width="2.5" stroke-linecap="round"/>'},
mug:function(a,b){return'<path d="M16 24h28v20a8 8 0 0 1-8 8H24a8 8 0 0 1-8-8z" fill="'+a+'"/><path d="M44 29h3a5 5 0 0 1 0 11h-3" fill="none" stroke="'+a+'" stroke-width="4"/><ellipse cx="30" cy="24" rx="14" ry="3.5" fill="'+b+'"/><circle cx="25" cy="21" r="4" fill="#fff"/><circle cx="34" cy="20" r="4" fill="#fff"/>'},
sandwich:function(a,b,c){return'<rect x="10" y="40" width="44" height="10" rx="5" fill="'+a+'"/><rect x="8" y="34" width="48" height="6" rx="3" fill="'+b+'"/><rect x="10" y="28" width="44" height="6" rx="3" fill="'+c+'"/><path d="M10 28a22 10 0 0 1 44 0z" fill="'+a+'"/><circle cx="26" cy="22" r="1.4" fill="#fff"/><circle cx="34" cy="20" r="1.4" fill="#fff"/><circle cx="40" cy="23" r="1.4" fill="#fff"/>'},
muffin:function(a,b){return'<path d="M14 36a18 15 0 0 1 36 0z" fill="'+a+'"/><path d="M16 36h32l-3.5 17h-25z" fill="'+b+'"/><path d="M24 38l1.5 13M32 38v13M40 38l-1.5 13" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><circle cx="26" cy="28" r="2" fill="#fff" fill-opacity=".6"/><circle cx="38" cy="26" r="2" fill="#fff" fill-opacity=".6"/>'},
cookie:function(a,b){return'<circle cx="32" cy="34" r="20" fill="'+a+'"/><circle cx="25" cy="28" r="3.2" fill="'+b+'"/><circle cx="38" cy="30" r="3.2" fill="'+b+'"/><circle cx="30" cy="40" r="3.2" fill="'+b+'"/><circle cx="41" cy="41" r="2.4" fill="'+b+'"/><circle cx="22" cy="40" r="2.4" fill="'+b+'"/>'},
pasta:function(a,b){return'<path d="M8 32h48a24 20 0 0 1-48 0z" fill="'+a+'"/><path d="M14 32c2-10 10-14 18-14s16 4 18 14z" fill="'+b+'"/><path d="M20 28c4-5 8 3 12-2s8 3 12-2" fill="none" stroke="#e0a82e" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="38" cy="22" rx="4" ry="2.2" fill="#6bbf6a" transform="rotate(-25 38 22)"/>'},
bun:function(a,b){return'<ellipse cx="32" cy="40" rx="24" ry="14" fill="'+a+'"/><path d="M12 38c6-6 34-6 40 0" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/><rect x="26" y="24" width="14" height="8" rx="2" fill="'+b+'" transform="rotate(-8 32 28)"/>'},
wrap:function(a,b){return'<g transform="rotate(-18 32 32)"><rect x="8" y="22" width="48" height="20" rx="10" fill="'+a+'"/><ellipse cx="50" cy="32" rx="6" ry="10" fill="'+b+'"/><rect x="8" y="22" width="22" height="20" rx="10" fill="#fff" fill-opacity=".35"/></g>'},
fries:function(a){return'<g fill="#ffcf4a"><rect x="20" y="12" width="6" height="28" rx="2" transform="rotate(-8 23 26)"/><rect x="28" y="8" width="6" height="32" rx="2"/><rect x="36" y="12" width="6" height="28" rx="2" transform="rotate(8 39 26)"/></g><path d="M16 34h32l-4 20H20z" fill="'+a+'"/><circle cx="32" cy="44" r="4" fill="#ffb81c"/>'},
slice:function(a,b){return'<path d="M12 36l40-10v18L12 52z" fill="'+a+'"/><path d="M12 36l40-10-6-8L10 28z" fill="'+b+'"/><circle cx="30" cy="26" r="2" fill="'+a+'"/><circle cx="38" cy="24" r="2" fill="'+a+'"/>'},
roll:function(a,b){return'<circle cx="32" cy="34" r="21" fill="'+a+'"/><path d="M32 34a3 3 0 0 1 6 0a7 7 0 0 1-14 0a11 11 0 0 1 22 0a15 15 0 0 1-30 0" fill="none" stroke="'+b+'" stroke-width="3" stroke-linecap="round"/>'}};
var DEF=[["cup","#0A5C63","#5a3a26"],["cup","#13A7B2","#efe3cf"],["glass","#8a5a3c","#f3e6d4"],["kulhad","#c7794a","#e0b27a"],["sandwich","#e4b872","#9bc84a","#e0583f"],["muffin","#0A5C63","#E6FF55"],["cookie","#c98d4f","#4a2c1a"],["pasta","#13A7B2","#f3dfa0"],["glass","#f2b632","#E6FF55"],["mug","#13A7B2","#5a3220"],["glass","#f2b632","#fff1c4"],["bun","#e4b872","#fff1a8"],["wrap","#e4b872","#9bc84a"],["fries","#0A5C63"],["glass","#f2a4b4","#f6e0e5","#8fcf6a"],["glass","#7a4a2b","#c58a4a"],["slice","#f2b632","#fff1c4"],["roll","#d9a066","#fff1c4"]];
function icon(i){var d=DEF[i];return'<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="55" rx="21" ry="3" fill="#0A5C63" opacity=".16"/>'+G[d[0]].apply(null,d.slice(1))+'</svg>'}
var T=["","t2","t3","t4"];
function toast(m){var t=document.getElementById("toast");if(!t){t=document.createElement("div");t.id="toast";t.setAttribute("role","status");document.body.appendChild(t)}t.textContent=m;t.classList.add("on");clearTimeout(t.h);t.h=setTimeout(function(){t.classList.remove("on")},1800)}
function subtotal(){var s=0;for(var k in cart)s+=lineP(cart[k])*cart[k].q;return s}
function bar(){if(!document.querySelector("[data-cat]"))return;var n=count(),b=document.getElementById("obar");
 if(!b){b=document.createElement("a");b.id="obar";b.href="contact.html";document.body.appendChild(b)}
 b.hidden=!n;document.body.classList.toggle("hasbar",!!n);
 b.innerHTML="<span>"+n+" item"+(n>1?"s":"")+" in your order</span><strong>View order ₹"+subtotal()+"</strong>"}
function badge(){bar();var n=count(),c=document.getElementById("cc");if(c){c.textContent=n;c.parentNode.setAttribute("aria-label","Your order, "+n+" items");c.parentNode.classList.remove("bump");void c.parentNode.offsetWidth;c.parentNode.classList.add("bump")}}
function drawMenu(){
 document.querySelectorAll("[data-cat]").forEach(function(box){
  box.innerHTML=MENU.map(function(x,i){return x[0]!==box.dataset.cat?"":
   '<div class="item '+T[i%4]+'"><div class="ph">'+icon(i)+'</div><div class="body">'+(x[0]==="specials"?'<span class="tag">House special</span>':"")+'<div class="top"><h3>'+esc(x[1])+'</h3><i class="dots" aria-hidden="true"></i><span class="price">₹'+x[2]+'</span></div><p>'+esc(x[3])+'</p><button class="add" data-i="'+i+'" aria-label="'+(groups(i).length?"Customise and add ":"Add ")+esc(x[1])+' to order">'+(groups(i).length?"Customise":"Add")+'</button></div></div>'}).join("");
 });
}
function drawCart(){bar();var c0=document.getElementById("cc");if(c0){var n0=count();c0.textContent=n0;c0.parentNode.setAttribute("aria-label","Your order, "+n0+" items")}
 var k=Object.keys(cart),b=document.getElementById("cartbody");if(!b)return;
 if(!k.length){b.innerHTML='Nothing added yet. Pick items on the <a href="menu.html">menu</a>.';return}
 var sub=0,li=k.map(function(key){var l=cart[key],x=MENU[l.i],p=lineP(l)*l.q;sub+=p;
  return'<li><span>'+esc(x[1])+' × '+l.q+'<span class="cdesc">'+esc(descOf(l))+'</span></span><b>₹'+p+'</b><span class="qty"><button type="button" data-k="'+esc(key)+'" data-d="-1" aria-label="Remove one '+esc(x[1])+'">−</button><button type="button" data-k="'+esc(key)+'" data-d="1" aria-label="Add one '+esc(x[1])+'">+</button></span></li>'}).join("");
 var g=Math.round(sub*.05);
 b.innerHTML='<ul>'+li+'</ul><div class="tot"><span>Subtotal</span><span>₹'+sub+'</span></div><div class="tot"><span>GST (5%)</span><span>₹'+g+'</span></div><div class="tot big"><span>Total</span><span>₹'+(sub+g)+'</span></div><button type="button" class="link" id="clr">Clear order</button>';
}
var lastBtn=null;
function openOpt(i){var g=groups(i),x=MENU[i],d=document.getElementById("od");
 if(!d){d=document.createElement("dialog");d.id="od";d.setAttribute("aria-labelledby","odh");document.body.appendChild(d);d.addEventListener("click",function(e){if(e.target===d)d.close()})}
 d.innerHTML='<form method="dialog" class="od"><h2 id="odh">'+esc(x[1])+'</h2><p class="odp">'+esc(x[3])+'</p>'+g.map(function(gr,j){return'<fieldset><legend>'+gr[0]+'</legend>'+gr[1].map(function(c,k){return'<label class="chip"><input type="radio" name="g'+j+'" value="'+k+'"'+(k?'':' checked')+'><span>'+c[0]+(c[1]?' +₹'+c[1]:'')+'</span></label>'}).join("")+'</fieldset>'}).join("")+'<div class="odf"><strong id="odt"></strong><button type="button" class="btn alt" id="odc">Cancel</button><button type="button" class="btn" id="oda">Add to order</button></div></form>';
 function read(){return g.map(function(_,j){return Number(d.querySelector('input[name="g'+j+'"]:checked').value)})}
 function upd(){document.getElementById("odt").textContent="₹"+lineP({i:i,o:read()})}
 d.onchange=upd;upd();
 document.getElementById("odc").onclick=function(){d.close()};
 document.getElementById("oda").onclick=function(){addLine(i,read());d.close();if(lastBtn)lastBtn.textContent="Added ("+itemCount(i)+")";toast(x[1]+" added to your order")};
 d.showModal()}
document.addEventListener("click",function(e){
 var t=e.target,q=t.closest&&t.closest("[data-k]");
 if(q){var l=cart[q.dataset.k];l.q+=Number(q.dataset.d);if(l.q<1)delete cart[q.dataset.k];save();drawCart();badge();return}
 if(t.id==="clr"){cart={};save();drawCart();badge();return}
 var f=t.closest&&t.closest(".fc");
 if(f){document.querySelectorAll(".fc").forEach(function(c){var on=c===f;c.classList.toggle("on",on);c.setAttribute("aria-pressed",on)});document.querySelectorAll("[data-sec]").forEach(function(s){s.hidden=f.dataset.f!=="all"&&s.dataset.sec!==f.dataset.f});return}
 var b=t.closest&&t.closest(".add");if(!b)return;var i=Number(b.dataset.i);lastBtn=b;
 if(groups(i).length){openOpt(i);return}
 addLine(i,[]);b.textContent="Added ("+itemCount(i)+")";toast(MENU[i][1]+" added to your order")
});
var form=document.getElementById("f");
function modeUI(){var dine=document.getElementById("md").checked;document.getElementById("tw").hidden=!dine;document.getElementById("pw").hidden=dine}
if(form){modeUI();form.addEventListener("change",modeUI);
form.addEventListener("submit",function(e){
 e.preventDefault();var d=document.getElementById("done");
 if(!count()){d.hidden=false;d.textContent="Your order is empty. Add something from the menu first.";return}
 var n=document.getElementById("n").value.trim(),p=document.getElementById("p").value.replace(/\s/g,""),dine=document.getElementById("md").checked,tb=document.getElementById("tb").value.trim();
 var okN=!!n,okP=/^\d{10}$/.test(p),okT=!dine||(/^\d+$/.test(tb)&&tb>=1&&tb<=20);
 document.getElementById("en").textContent=okN?"":"Enter your name.";
 document.getElementById("ep").textContent=okP?"":"Enter a 10-digit phone number.";
 document.getElementById("etb").textContent=okT?"":"Enter your table number, 1 to 20.";
 ["n","p","tb"].forEach(function(id,j){document.getElementById(id).setAttribute("aria-invalid",![okN,okP,okT][j])});
 if(!okN){document.getElementById("n").focus();return}if(!okP){document.getElementById("p").focus();return}if(!okT){document.getElementById("tb").focus();return}
 var eta=Math.min(25,8+2*count()),id="CF-"+(100+Math.floor(Math.random()*900));
 d.hidden=false;
 d.textContent="Thanks, "+n+". Order "+id+" is noted. "+(dine?"We will bring it to table "+tb+" in about "+eta+" minutes.":"Pickup: "+document.getElementById("t").value.toLowerCase()+".")+" (Prototype: nothing was actually sent.)";
 cart={};save();drawCart();drawMenu();e.target.reset();modeUI();
});}
drawMenu();drawCart();
