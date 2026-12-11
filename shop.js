/* ==========================================================================
   PART — ordering
   Cart, checkout and the WhatsApp order. This file is loaded by index.html
   and builds its own panel, so nothing else on the page has to change.
   ========================================================================== */
(function () {
  "use strict";

  var DATA = window.PART || { watches: [], site: {} };
  var SITE = DATA.site || {};
  var WATCHES = DATA.watches || [];
  var KEY = "part-cart-v1";
  var WA_BASE = (SITE.whatsapp || "https://wa.me/201092102116").split("?")[0];

  var GOVS = ["Cairo", "Giza", "Alexandria", "Dakahlia", "Red Sea", "Beheira", "Fayoum",
    "Gharbia", "Ismailia", "Monufia", "Minya", "Qalyubia", "New Valley", "Suez", "Aswan",
    "Assiut", "Beni Suef", "Port Said", "Damietta", "Sharqia", "South Sinai",
    "Kafr El Sheikh", "Matrouh", "Luxor", "Qena", "North Sinai", "Sohag"];

  /* ---------- money ---------- */
  function priceOf(w) {
    var n = parseFloat(String((w && w.price) || "").replace(/[^0-9.]/g, ""));
    return isFinite(n) ? n : 0;
  }
  function money(n) {
    return Number(n).toLocaleString("en-US") + " \u062C.\u0645";
  }

  /* ---------- cart state ---------- */
  var cart = [];
  try {
    var raw = JSON.parse(localStorage.getItem(KEY) || "[]");
    if (Object.prototype.toString.call(raw) === "[object Array]") {
      cart = raw.filter(function (l) {
        return l && WATCHES[l.i] && l.q > 0;
      }).map(function (l) { return { i: l.i | 0, q: Math.min(20, l.q | 0) }; });
    }
  } catch (e) { cart = []; }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {}
  }
  function count() {
    var n = 0;
    for (var k = 0; k < cart.length; k++) n += cart[k].q;
    return n;
  }
  function subtotal() {
    var n = 0;
    for (var k = 0; k < cart.length; k++) n += priceOf(WATCHES[cart[k].i]) * cart[k].q;
    return n;
  }
  function addTo(i, q) {
    q = q || 1;
    for (var k = 0; k < cart.length; k++) {
      if (cart[k].i === i) { cart[k].q = Math.min(20, cart[k].q + q); save(); paint(); return; }
    }
    cart.push({ i: i, q: Math.min(20, q) });
    save();
    paint();
  }
  function setQty(i, q) {
    for (var k = 0; k < cart.length; k++) {
      if (cart[k].i === i) {
        cart[k].q = Math.max(0, Math.min(20, q));
        if (!cart[k].q) cart.splice(k, 1);
        save();
        paint();
        return;
      }
    }
  }

  /* ---------- styles ---------- */
  var css = ""
    + ".pc-btn{display:inline-block;padding:15px 30px;border:1px solid var(--gold-dim);background:transparent;"
    + "color:var(--gold-light);font-family:var(--sans);font-size:10px;font-weight:400;letter-spacing:.3em;"
    + "text-transform:uppercase;cursor:pointer;transition:background .35s ease,color .35s ease,border-color .35s ease}"
    + ".pc-btn:hover{background:var(--gold);border-color:var(--gold);color:#2A0710}"
    + ".pc-btn.solid{background:var(--gold);border-color:var(--gold);color:#2A0710}"
    + ".pc-btn.solid:hover{background:var(--gold-light);border-color:var(--gold-light)}"
    + ".pc-btn.ghost{border-color:rgba(246,239,228,.2);color:rgba(246,239,228,.85)}"
    + ".pc-btn[disabled]{opacity:.45;cursor:default}"
    + ".pc-cart-btn{display:inline-flex;align-items:center;gap:8px;background:transparent;border:0;cursor:pointer;"
    + "font-family:var(--sans);font-size:10px;letter-spacing:.3em;text-transform:uppercase;color:var(--muted);"
    + "padding:6px 0;transition:color .3s ease}"
    + ".pc-cart-btn:hover{color:var(--gold-light)}"
    + ".pc-count{min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:var(--gold);color:#2A0710;"
    + "font-size:10px;letter-spacing:0;display:inline-flex;align-items:center;justify-content:center}"
    + ".pc-count.zero{display:none}"
    + ".pc-scrim{position:fixed;inset:0;z-index:130;background:rgba(9,2,5,.72);"
    + "backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}"
    + ".pc-scrim[hidden],.pc-drawer[hidden],.pc-panel[hidden]{display:none}"
    + ".pc-drawer{position:fixed;z-index:140;top:0;right:0;bottom:0;width:min(430px,100%);display:flex;"
    + "flex-direction:column;background:linear-gradient(180deg,#22060E,#150307 80%);"
    + "border-left:1px solid rgba(201,162,75,.22);box-shadow:-30px 0 80px -40px #000;"
    + "transform:translateX(100%);transition:transform .38s cubic-bezier(.2,.7,.2,1)}"
    + ".pc-drawer.in{transform:translateX(0)}"
    + ".pc-head{display:flex;align-items:center;justify-content:space-between;padding:22px 22px 16px;"
    + "border-bottom:1px solid var(--gold-line)}"
    + ".pc-head h2{font-family:var(--serif);font-weight:400;font-size:24px;letter-spacing:.04em;color:var(--cream);margin:0}"
    + ".pc-x{background:transparent;border:1px solid var(--gold-dim);color:var(--gold-light);width:34px;height:34px;"
    + "font-size:16px;line-height:1;cursor:pointer}"
    + ".pc-lines{flex:1;overflow:auto;padding:8px 22px}"
    + ".pc-line{display:grid;grid-template-columns:56px 1fr auto;gap:12px;align-items:center;"
    + "padding:16px 0;border-bottom:1px solid var(--gold-line)}"
    + ".pc-line img{width:56px;height:70px;object-fit:contain;background:rgba(246,239,228,.04)}"
    + ".pc-line .pc-nm{font-family:var(--serif);font-size:17px;color:var(--cream);margin:0 0 4px}"
    + ".pc-line .pc-pr{font-size:11px;letter-spacing:.06em;color:var(--muted);margin:0}"
    + ".pc-qty{display:inline-flex;align-items:center;border:1px solid var(--gold-line);margin-top:8px}"
    + ".pc-qty button{width:28px;height:28px;background:transparent;border:0;color:var(--gold-light);"
    + "font-size:14px;cursor:pointer;line-height:1}"
    + ".pc-qty span{min-width:26px;text-align:center;font-size:12px;color:var(--cream)}"
    + ".pc-rm{background:transparent;border:0;color:rgba(246,239,228,.42);font-size:10px;letter-spacing:.16em;"
    + "text-transform:uppercase;cursor:pointer;padding:4px 0}"
    + ".pc-rm:hover{color:var(--gold-light)}"
    + ".pc-empty{padding:40px 22px;color:var(--muted);font-size:13px;line-height:1.8;text-align:center}"
    + ".pc-foot{padding:18px 22px 24px;border-top:1px solid var(--gold-line);background:rgba(0,0,0,.25)}"
    + ".pc-row{display:flex;justify-content:space-between;gap:12px;font-size:12px;color:var(--muted);padding:5px 0}"
    + ".pc-row.pc-total{font-size:15px;color:var(--cream);padding-top:10px;margin-top:6px;"
    + "border-top:1px solid var(--gold-line)}"
    + ".pc-ship{color:var(--gold-light);direction:rtl}"
    + ".pc-foot .pc-btn{width:100%;margin-top:14px}"
    + ".pc-note{font-size:10.5px;color:rgba(246,239,228,.42);text-align:center;margin:10px 0 0;line-height:1.7}"
    + ".pc-panel{position:fixed;z-index:150;inset:0;overflow:auto;background:linear-gradient(180deg,#1C0509,#120306);"
    + "padding:26px 18px 40px}"
    + ".pc-sheet{max-width:520px;margin:0 auto}"
    + ".pc-sheet h2{font-family:var(--serif);font-weight:400;font-size:28px;color:var(--cream);margin:6px 0 4px}"
    + ".pc-kicker{font-size:9.5px;letter-spacing:.34em;text-transform:uppercase;color:var(--gold);margin:0}"
    + ".pc-sub{font-size:12.5px;line-height:1.8;color:var(--muted);margin:10px 0 22px}"
    + ".pc-field{margin-bottom:14px}"
    + ".pc-field label{display:block;font-size:9.5px;letter-spacing:.24em;text-transform:uppercase;"
    + "color:var(--gold-light);margin-bottom:7px}"
    + ".pc-field input,.pc-field select,.pc-field textarea{width:100%;box-sizing:border-box;background:rgba(246,239,228,.04);"
    + "border:1px solid var(--gold-line);color:var(--cream);font-family:var(--sans);font-size:15px;padding:13px 12px;"
    + "border-radius:0;outline:none}"
    + ".pc-field input:focus,.pc-field select:focus,.pc-field textarea:focus{border-color:var(--gold)}"
    + ".pc-field textarea{min-height:74px;resize:vertical}"
    + ".pc-field .pc-err{display:none;font-size:11px;color:#E88C8C;margin-top:6px;letter-spacing:.02em}"
    + ".pc-field.bad input,.pc-field.bad select,.pc-field.bad textarea{border-color:#B4525A}"
    + ".pc-field.bad .pc-err{display:block}"
    + ".pc-two{display:grid;grid-template-columns:1fr 1fr;gap:12px}"
    + ".pc-sum{background:rgba(246,239,228,.04);border:1px solid var(--gold-line);padding:14px 16px;margin:4px 0 18px}"
    + ".pc-sum .pc-row{font-size:12px}"
    + ".pc-sum .pc-row.pc-total{border-top:1px solid var(--gold-line)}"
    + ".pc-done{text-align:center;padding:18px 4px}"
    + ".pc-tick{width:62px;height:62px;margin:0 auto 18px;border:1px solid var(--gold);border-radius:50%;"
    + "display:flex;align-items:center;justify-content:center;color:var(--gold);font-size:26px}"
    + ".pc-done h2{font-size:26px;margin:0 0 10px}"
    + ".pc-ord{font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:var(--gold-light);margin:0 0 16px}"
    + ".pc-done p{font-size:13px;line-height:1.9;color:var(--muted);margin:0 0 8px}"
    + ".pc-done .pc-ar{direction:rtl;font-size:13.5px;color:var(--cream);margin-top:14px}"
    + ".pc-done .pc-btn{margin-top:22px;width:100%}"
    + "@media(max-width:520px){.pc-drawer{width:100%}.pc-two{grid-template-columns:1fr}}"
    + ".pc-head-cart{display:inline-flex;align-items:center;gap:8px;background:transparent;cursor:pointer;"
    + "font-family:var(--sans);font-size:9.5px;letter-spacing:.24em;text-transform:uppercase;color:var(--gold-light);"
    + "border:1px solid var(--gold-dim);padding:9px 12px;margin-left:16px;transition:border-color .3s ease,color .3s ease}"
    + ".pc-head-cart:hover{border-color:var(--gold);color:var(--gold)}"
    + "@media(max-width:560px){.pc-head-cart{font-size:9px;letter-spacing:.16em;padding:8px 10px;margin-left:10px}}"
    + ".pc-fab{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:160;display:none;"
    + "align-items:center;gap:9px;background:linear-gradient(180deg,#2B0812,#1B0409);border:1px solid var(--gold-dim);"
    + "box-shadow:0 16px 38px -18px #000;color:var(--gold-light);font-family:var(--sans);font-size:9.5px;"
    + "letter-spacing:.2em;text-transform:uppercase;padding:11px 15px;cursor:pointer;"
    + "transition:border-color .3s ease,color .3s ease}"
    + ".pc-fab.on{display:inline-flex}"
    + ".pc-fab:hover{border-color:var(--gold);color:var(--gold)}"
    + ".pc-acts{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:14px}"
    + ".pc-hand{display:flex;flex-direction:column;gap:10px;margin-top:20px}"
    + ".pc-hand .pc-btn{width:100%;margin:0}"
    + ".pc-done strong{color:var(--cream);font-weight:400}"
    + ".pc-done .pc-tick.pc-tick-hand{font-size:22px}";

  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  /* ---------- markup ---------- */
  var scrim = document.createElement("div");
  scrim.className = "pc-scrim";
  scrim.hidden = true;

  var drawer = document.createElement("aside");
  drawer.className = "pc-drawer";
  drawer.hidden = true;
  drawer.setAttribute("aria-label", "Cart");
  drawer.innerHTML =
    '<div class="pc-head"><h2>Your cart</h2><button class="pc-x" type="button" aria-label="Close cart">&times;</button></div>' +
    '<div class="pc-lines"><div class="pc-empty">Your cart is empty.<br>Add a watch from the collection.</div><div class="pc-list"></div></div>' +
    '<div class="pc-foot">' +
      '<div class="pc-row"><span>Subtotal</span><span class="pc-sub">0</span></div>' +
      '<div class="pc-row"><span>Shipping</span><span class="pc-ship">\u064A\u062A\u062D\u062F\u062F \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628</span></div>' +
      '<div class="pc-row pc-total"><span>Total</span><span class="pc-tot">0</span></div>' +
      '<button class="pc-btn solid pc-go" type="button">Checkout</button>' +
      '<p class="pc-note">Cash on delivery. PART confirms every order on WhatsApp.</p>' +
    '</div>';

  var checkout = document.createElement("section");
  checkout.className = "pc-panel";
  checkout.hidden = true;
  checkout.innerHTML =
    '<div class="pc-sheet">' +
      '<p class="pc-kicker">PART &middot; Checkout</p>' +
      '<h2>Your details</h2>' +
      '<p class="pc-sub">We send the order to PART on WhatsApp. He confirms it with you there before anything ships. Payment is cash on delivery.</p>' +
      '<form class="pc-form" novalidate>' +
        '<div class="pc-field" data-f="name"><label for="pc-name">Full name</label>' +
          '<input id="pc-name" name="name" type="text" autocomplete="name" placeholder="Your full name"><span class="pc-err">Please write your full name.</span></div>' +
        '<div class="pc-field" data-f="phone"><label for="pc-phone">Phone number</label>' +
          '<input id="pc-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx"><span class="pc-err">Write an Egyptian mobile number, 11 digits starting 010, 011, 012 or 015.</span></div>' +
        '<div class="pc-field" data-f="gov"><label for="pc-gov">Governorate</label>' +
          '<select id="pc-gov" name="gov"><option value="">Choose governorate</option>' +
          GOVS.map(function (g) { return '<option value="' + g + '">' + g + "</option>"; }).join("") +
          '</select><span class="pc-err">Choose your governorate.</span></div>' +
        '<div class="pc-field" data-f="city"><label for="pc-city">City or area</label>' +
          '<input id="pc-city" name="city" type="text" placeholder="City or area"><span class="pc-err">Write your city or area.</span></div>' +
        '<div class="pc-field" data-f="street"><label for="pc-street">Street address</label>' +
          '<input id="pc-street" name="street" type="text" autocomplete="street-address" placeholder="Street, building, floor"><span class="pc-err">Write the street and building.</span></div>' +
        '<div class="pc-field" data-f="note"><label for="pc-note">Note (optional)</label>' +
          '<textarea id="pc-note" name="note" placeholder="Anything he should know"></textarea><span class="pc-err"></span></div>' +
        '<div class="pc-sum">' +
          '<div class="pc-row"><span class="pc-cnt">0 items</span><span class="pc-sub">0</span></div>' +
          '<div class="pc-row"><span>Shipping</span><span class="pc-ship">\u064A\u062A\u062D\u062F\u062F \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628</span></div>' +
          '<div class="pc-row pc-total"><span>Total</span><span class="pc-tot">0</span></div>' +
        '</div>' +
        '<button class="pc-btn solid" type="submit" style="width:100%">Send order on WhatsApp</button>' +
        '<button class="pc-btn ghost" type="button" style="width:100%;margin-top:10px" data-pc="back">Back to cart</button>' +
      '</form>' +
    '</div>';

  var done = document.createElement("section");
  done.className = "pc-panel";
  done.hidden = true;
  done.innerHTML =
    '<div class="pc-sheet"><div class="pc-done">' +
      '<div class="pc-tick pc-tick-hand">&#8594;</div>' +
      '<h2>One more tap</h2>' +
      '<p class="pc-ord"></p>' +
      '<p><strong>Your order is not sent yet.</strong> It is ready in a WhatsApp chat with PART. Open it and tap <strong>Send</strong> there, and he will have it.</p>' +
      '<p>If WhatsApp did not open, or you closed it, use the button below.</p>' +
      '<p class="pc-ar">\u0637\u0644\u0628\u0643 \u062C\u0627\u0647\u0632 \u0641\u064A \u0648\u0627\u062A\u0633\u0627\u0628 \u0628\u0633 \u0644\u0633\u0647 \u0645\u0627 \u0627\u062A\u0628\u0639\u062A\u0634. \u0627\u0636\u063A\u0637 \u0625\u0631\u0633\u0627\u0644 (Send) \u062C\u0648\u0647 \u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629 \u0639\u0634\u0627\u0646 \u064A\u0648\u0635\u0644\u0647.</p>' +
      '<div class="pc-hand">' +
        '<button class="pc-btn solid" type="button" data-pc="retry">Open WhatsApp again</button>' +
        '<button class="pc-btn ghost" type="button" data-pc="checkout">Back to checkout</button>' +
      '</div>' +
      '<button class="pc-btn ghost" type="button" data-pc="clear" style="width:100%;margin-top:10px">Clear cart and finish</button>' +
      '<p class="pc-note">Your cart and your details stay here until you clear them. Payment is cash on delivery.</p>' +
    '</div></div>';

  document.body.appendChild(scrim);
  document.body.appendChild(drawer);
  document.body.appendChild(checkout);
  document.body.appendChild(done);

  /* ---------- header cart (never hidden, even when .nav is) ---------- */
  var head = document.querySelector(".site-header .header-inner") || document.querySelector(".site-header");
  var cartBtn = null;
  if (head) {
    cartBtn = document.createElement("button");
    cartBtn.type = "button";
    cartBtn.className = "pc-head-cart";
    cartBtn.setAttribute("aria-label", "Cart");
    cartBtn.innerHTML = 'Cart <span class="pc-count zero">0</span>';
    head.appendChild(cartBtn);
    cartBtn.addEventListener("click", function (e) { e.preventDefault(); openCart(); });
  }

  /* ---------- floating "go to cart": one tap from every layer ---------- */
  var fab = document.createElement("button");
  fab.type = "button";
  fab.className = "pc-fab";
  fab.setAttribute("aria-label", "Go to cart");
  fab.innerHTML = 'Go to cart <span class="pc-count zero">0</span>';
  document.body.appendChild(fab);
  fab.addEventListener("click", function (e) { e.preventDefault(); openCart(); });

  /* ---------- paint ---------- */
  var list = drawer.querySelector(".pc-list");
  var empty = drawer.querySelector(".pc-empty");

  function paint() {
    var n = count(), sub = subtotal();
    var badges = document.querySelectorAll(".pc-count");
    for (var bi = 0; bi < badges.length; bi++) {
      badges[bi].textContent = n;
      badges[bi].className = "pc-count" + (n ? "" : " zero");
    }
    drawer.querySelector(".pc-sub").textContent = money(sub);
    drawer.querySelector(".pc-tot").textContent = money(sub);
    var csub = checkout.querySelector(".pc-sum .pc-sub"), ctot = checkout.querySelector(".pc-sum .pc-tot"),
        ccnt = checkout.querySelector(".pc-sum .pc-cnt");
    if (csub) csub.textContent = money(sub);
    if (ctot) ctot.textContent = money(sub);
    if (ccnt) ccnt.textContent = n + (n === 1 ? " item" : " items");

    var html = "";
    for (var k = 0; k < cart.length; k++) {
      var w = WATCHES[cart[k].i], p = priceOf(w);
      var img = (w.images && w.images[0]) || "";
      html += '<div class="pc-line" data-i="' + cart[k].i + '">' +
        '<img src="' + img + '" alt="" loading="lazy">' +
        '<div><p class="pc-nm">' + (w.name || "PART watch") + "</p>" +
        '<p class="pc-pr">' + money(p) + " each</p>" +
        '<div class="pc-qty"><button type="button" data-q="-1" aria-label="One less">&minus;</button>' +
        "<span>" + cart[k].q + "</span>" +
        '<button type="button" data-q="1" aria-label="One more">+</button></div></div>' +
        '<div style="text-align:right"><p class="pc-pr" style="color:var(--cream)">' + money(p * cart[k].q) + "</p>" +
        '<button class="pc-rm" type="button">Remove</button></div>' +
        "</div>";
    }
    list.innerHTML = html;
    empty.style.display = cart.length ? "none" : "block";
    list.style.display = cart.length ? "block" : "none";
    var go = drawer.querySelector(".pc-go");
    if (go) go.disabled = !cart.length;

    var hh = hash();
    var panelOpen = (hh === "cart" || hh === "checkout" || hh === "order");
    fab.className = "pc-fab" + (panelOpen ? "" : " on");
    fab.setAttribute("aria-hidden", panelOpen ? "true" : "false");
  }

  list.addEventListener("click", function (e) {
    var line = e.target.closest ? e.target.closest(".pc-line") : null;
    if (!line) return;
    var i = parseInt(line.getAttribute("data-i"), 10);
    var qb = e.target.closest ? e.target.closest("[data-q]") : null;
    if (qb) {
      var d = parseInt(qb.getAttribute("data-q"), 10);
      var cur = 0;
      for (var k = 0; k < cart.length; k++) if (cart[k].i === i) cur = cart[k].q;
      setQty(i, cur + d);
      return;
    }
    if (e.target.classList.contains("pc-rm")) setQty(i, 0);
  });

  /* ---------- routing: cart, checkout, confirmation ---------- */
  function hash() { return (location.hash || "").replace(/^#/, ""); }
  function owns() { return !!(history.state && history.state.shop); }
  function push(state, h) {
    try { history.pushState(state, "", "#" + h); } catch (e) { location.hash = h; }
    route();   /* pushState fires no hashchange, so repaint here */
  }
  function replace(state, h) {
    try { history.replaceState(state, "", h ? "#" + h : location.pathname + location.search); } catch (e) {}
    route();
  }

  function showCart(on) {
    drawer.hidden = !on;
    scrim.hidden = !on;
    if (on) { requestAnimationFrame(function () { drawer.classList.add("in"); }); }
    else { drawer.classList.remove("in"); }
    document.body.style.overflow = on ? "hidden" : "";
  }
  function showCheckout(on) { checkout.hidden = !on; if (on) document.body.style.overflow = "hidden"; }
  function showDone(on) { done.hidden = !on; if (on) document.body.style.overflow = "hidden"; }

  function route() {
    var h = hash();
    showCart(h === "cart");
    showCheckout(h === "checkout");
    showDone(h === "order");
    if (h !== "cart" && h !== "checkout" && h !== "order") document.body.style.overflow = "";
    if (h === "checkout" && !cart.length) { openCart(); return; }
    paint();
  }

  var lastOrder = null;

  function openWhatsApp(url) {
    var a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); }, 0);
  }

  function buyNow(i, q) {
    addTo(i, q);
    var m = document.getElementById("watch-modal");
    var c = document.getElementById("wm-close");
    if (m && m.classList.contains("open") && c) {
      c.click();
      setTimeout(function () { push({ shop: "checkout" }, "checkout"); paint(); }, 140);
      return;
    }
    push({ shop: "checkout" }, "checkout");
    paint();
  }

  function openCart() {
    var m = document.getElementById("watch-modal");
    var closeBtn = document.getElementById("wm-close");
    if (m && m.classList.contains("open") && closeBtn) {
      closeBtn.click();
      setTimeout(function () { push({ shop: "cart" }, "cart"); }, 120);
      return;
    }
    if (hash() === "cart") { paint(); return; }
    push({ shop: "cart" }, "cart");
    paint();
  }
  function closeCart() {
    if (owns()) { history.back(); return; }
    showCart(false);
    replace(null, "");
  }
  function goCheckout() {
    if (!cart.length) return;
    if (checkout.querySelector) clearErrors();
    push({ shop: "checkout" }, "checkout");
    paint();
    var first = checkout.querySelector("input");
    if (first) setTimeout(function () { first.focus(); }, 240);
  }

  scrim.addEventListener("click", closeCart);
  drawer.querySelector(".pc-x").addEventListener("click", closeCart);
  drawer.querySelector(".pc-go").addEventListener("click", goCheckout);
  checkout.addEventListener("click", function (e) {
    if (e.target.getAttribute && e.target.getAttribute("data-pc") === "back") closeCheckout();
  });
  done.addEventListener("click", function (e) {
    var act = e.target.getAttribute && e.target.getAttribute("data-pc");
    if (!act) return;
    if (act === "retry") {
      if (lastOrder) openWhatsApp(lastOrder.url);
      return;
    }
    if (act === "checkout") {
      if (history.state && history.state.shop === "order") history.back();
      else push({ shop: "checkout" }, "checkout");
      return;
    }
    if (act === "clear") {
      cart = [];
      save();
      paint();
      form.reset();
      clearErrors();
      lastOrder = null;
      done.querySelector(".pc-ord").textContent = "";
      replace(null, "");
    }
  });
  function closeCheckout() {
    if (history.state && history.state.shop === "checkout") { history.back(); return; }
    showCheckout(false);
    openCart();
  }
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (hash() === "checkout") { closeCheckout(); return; }
    if (hash() === "cart") closeCart();
  });
  window.addEventListener("popstate", route);
  window.addEventListener("hashchange", route);

  /* ---------- submit: validate, order on WhatsApp, confirm ---------- */
  var form = checkout.querySelector(".pc-form");

  function mark(name, bad) {
    var f = checkout.querySelector('[data-f="' + name + '"]');
    if (f) f.classList.toggle("bad", !!bad);
    return !bad;
  }
  function cleanPhone(v) {
    var d = String(v || "").replace(/[^0-9]/g, "");
    if (d.indexOf("0020") === 0) d = d.slice(4);
    else if (d.indexOf("20") === 0 && d.length === 12) d = d.slice(2);
    if (d.charAt(0) === "0") d = d.slice(1);
    return d;
  }
  function orderNumber() {
    var d = new Date();
    var p = function (n) { return (n < 10 ? "0" : "") + n; };
    var ymd = String(d.getFullYear()).slice(2) + p(d.getMonth() + 1) + p(d.getDate());
    var rnd = String(Math.floor(1000 + Math.random() * 9000));
    return "PART-" + ymd + "-" + rnd;
  }
  function clearErrors() {
    checkout.querySelectorAll(".pc-field").forEach(function (f) { f.classList.remove("bad"); });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!cart.length) { openCart(); return; }

    var v = function (n) { return (form.elements[n] && form.elements[n].value || "").trim(); };
    var phone = cleanPhone(v("phone"));
    var ok = true;
    ok = mark("name", v("name").length < 2) && ok;
    ok = mark("phone", !/^1[0125][0-9]{8}$/.test(phone)) && ok;
    ok = mark("gov", !v("gov")) && ok;
    ok = mark("city", v("city").length < 2) && ok;
    ok = mark("street", v("street").length < 4) && ok;
    if (!ok) {
      var firstBad = checkout.querySelector(".pc-field.bad input, .pc-field.bad select");
      if (firstBad) firstBad.focus();
      return;
    }

    var ord = orderNumber();
    var sub = subtotal();
    var lines = cart.map(function (l) {
      var w = WATCHES[l.i];
      return l.q + " \u00D7 " + (w.name || "PART watch") + " \u2014 " + money(priceOf(w)) + " = " + money(priceOf(w) * l.q);
    }).join("\n");

    var msg = "\u0637\u0644\u0628 \u062C\u062F\u064A\u062F \u0645\u0646 \u0645\u0648\u0642\u0639 PART\n"
      + "\u0631\u0642\u0645 \u0627\u0644\u0637\u0644\u0628: " + ord + "\n\n"
      + lines + "\n\n"
      + "\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A: " + money(sub) + "\n"
      + "\u0627\u0644\u0634\u062D\u0646: \u064A\u062A\u062D\u062F\u062F \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628\n"
      + "\u0627\u0644\u062F\u0641\u0639: \u0643\u0627\u0634 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645\n\n"
      + "\u0627\u0644\u0627\u0633\u0645: " + v("name") + "\n"
      + "\u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644: " + v("phone") + "\n"
      + "\u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629: " + v("gov") + "\n"
      + "\u0627\u0644\u0645\u062F\u064A\u0646\u0629 / \u0627\u0644\u0645\u0646\u0637\u0642\u0629: " + v("city") + "\n"
      + "\u0627\u0644\u0639\u0646\u0648\u0627\u0646: " + v("street")
      + (v("note") ? "\n\u0645\u0644\u0627\u062D\u0638\u0627\u062A: " + v("note") : "");

    var url = WA_BASE + "?text=" + encodeURIComponent(msg);
    lastOrder = { ord: ord, url: url };

    /* nothing is cleared here: the cart and what they typed stay until they
       say the order is done, because the WhatsApp draft may never be sent */
    openWhatsApp(url);
    done.querySelector(".pc-ord").textContent = "Order " + ord;
    push({ shop: "order" }, "order");
    showCheckout(false);
    showCart(false);
    window.scrollTo(0, 0);
  });

  /* ---------- add to cart: cards and detail view ---------- */
  function flash(btn, txt) {
    var old = btn.getAttribute("data-label") || btn.textContent;
    btn.setAttribute("data-label", old);
    btn.textContent = txt;
    btn.disabled = true;
    setTimeout(function () { btn.textContent = old; btn.disabled = false; }, 1300);
  }

  function decorateCards() {
    var cards = document.querySelectorAll(".card");
    for (var k = 0; k < cards.length; k++) {
      var card = cards[k];
      if (card.querySelector(".pc-add")) continue;
      var i = parseInt(card.getAttribute("data-index"), 10);
      var b = document.createElement("button");
      b.type = "button";
      b.className = "pc-btn ghost pc-add";
      b.textContent = "Add to cart";
      b.style.cssText = "padding:12px 16px;font-size:9px;letter-spacing:.2em";
      b.setAttribute("data-i", i);
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        e.preventDefault();
        addTo(parseInt(this.getAttribute("data-i"), 10), 1);
        flash(this, "Added \u2713");
      });
      var buy = document.createElement("button");
      buy.type = "button";
      buy.className = "pc-btn solid pc-buy";
      buy.textContent = "Buy it now";
      buy.style.cssText = "padding:12px 16px;font-size:9px;letter-spacing:.2em";
      buy.setAttribute("data-i", i);
      buy.addEventListener("click", function (e) {
        e.stopPropagation();
        e.preventDefault();
        buyNow(parseInt(this.getAttribute("data-i"), 10), 1);
      });
      var acts = document.createElement("div");
      acts.className = "pc-acts";
      acts.appendChild(b);
      acts.appendChild(buy);
      var host = card.querySelector(".card-enquire");
      if (host && host.parentNode) host.parentNode.insertBefore(acts, host.nextSibling);
      else card.appendChild(acts);
    }
  }

  function decorateModal() {
    var acts = document.getElementById("wm-actions");
    if (!acts || acts.querySelector(".pc-madd")) return;
    var idx = -1;
    var cards = document.querySelectorAll(".card");
    // the modal shows the same watch the open card pointed at
    var name = (document.getElementById("wm-name") || {}).textContent || "";
    for (var k = 0; k < WATCHES.length; k++) if ((WATCHES[k].name || "") === name) idx = k;
    if (idx < 0) return;

    var wrap = document.createElement("div");
    wrap.style.cssText = "display:flex;gap:10px;align-items:stretch;flex-wrap:wrap;margin-top:4px";
    wrap.innerHTML =
      '<div class="pc-qty" style="margin:0"><button type="button" data-d="-1" aria-label="One less">&minus;</button>' +
      '<span class="pc-mq">1</span><button type="button" data-d="1" aria-label="One more">+</button></div>';
    var add = document.createElement("button");
    add.type = "button";
    add.className = "pc-btn ghost pc-madd";
    add.textContent = "Add to cart";
    add.style.cssText = "padding:12px 22px;font-size:9.5px";
    wrap.appendChild(add);
    var buy = document.createElement("button");
    buy.type = "button";
    buy.className = "pc-btn solid pc-mbuy";
    buy.textContent = "Buy it now";
    buy.style.cssText = "padding:12px 22px;font-size:9.5px";
    wrap.appendChild(buy);

    var q = 1;
    wrap.querySelectorAll("[data-d]").forEach(function (b) {
      b.addEventListener("click", function () {
        q = Math.max(1, Math.min(20, q + parseInt(b.getAttribute("data-d"), 10)));
        wrap.querySelector(".pc-mq").textContent = q;
      });
    });
    add.addEventListener("click", function () {
      addTo(idx, q);
      flash(add, "Added \u2713");
    });
    buy.addEventListener("click", function () { buyNow(idx, q); });
    acts.appendChild(wrap);
  }

  var mo = new MutationObserver(function () {
    var m = document.getElementById("watch-modal");
    if (m && m.classList.contains("open")) decorateModal();
    paint();
  });

  function init() {
    decorateCards();
    var m = document.getElementById("watch-modal");
    if (m) mo.observe(m, { attributes: true, attributeFilter: ["class"] });
    paint();
    route();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
