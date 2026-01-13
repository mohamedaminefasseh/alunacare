// ===================== DATA =====================
const PRODUCTS = [
  {
    id: "soin-nuit",
    name: "Soin de Nuit",
    price: 149,
    img: "soin%20de%20nuit.jpeg",
    desc: `
Crème de nuit nourrissante et réparatrice, formulée pour aider la peau à se régénérer pendant le sommeil.
Sa texture fondante apaise, hydrate intensément et redonne éclat et confort au réveil.
Convient à tous les types de peau, même sensibles.
    `,
    usage: `
Appliquer chaque soir sur peau propre et sèche.
Masser délicatement le visage et le cou jusqu’à absorption complète.
Utiliser comme dernière étape de la routine du soir.
    `
  },

  {
    id: "creme-hydra",
    name: "Crème Hydratante",
    price: 129,
    img: "Creme%20hydra.jpeg",
    desc: `
Crème hydratante quotidienne à la texture légère, idéale pour maintenir l’hydratation naturelle de la peau.
Aide à renforcer la barrière cutanée et laisse la peau douce, souple et lumineuse.
Parfaite comme base avant maquillage.
    `,
    usage: `
Appliquer matin et/ou soir sur peau propre.
Masser doucement jusqu’à absorption complète.
Peut être utilisée après un sérum.
    `
  },

  {
    id: "gel-nettoyant",
    name: "Gel Nettoyant Doux",
    price: 99,
    img: "gel.jpeg",
    desc: `
Gel nettoyant doux qui élimine efficacement les impuretés et l’excès de sébum sans assécher la peau.
Respecte l’équilibre naturel de la peau et apporte une sensation de fraîcheur immédiate.
Idéal pour une utilisation quotidienne.
    `,
    usage: `
Appliquer une petite quantité sur peau humide.
Masser délicatement en mouvements circulaires.
Rincer à l’eau tiède, matin et soir.
    `
  },

  {
    id: "niacinamide",
    name: "Niacinamide 10% + Zinc 1%",
    price: 139,
    img: "naici.jpeg",
    desc: `
Sérum concentré qui aide à réduire l’apparence des imperfections et des pores.
Régule l’excès de sébum et améliore la texture globale de la peau.
Idéal pour les peaux mixtes à grasses.
    `,
    usage: `
Appliquer 2 à 3 gouttes sur peau propre.
Masser doucement avant la crème hydratante.
Utiliser matin ou soir.
    `
  },

  {
    id: "ecran-spf",
    name: "Écran Solaire SPF",
    price: 119,
    img: "ecran.jpeg",
    desc: `
Protection solaire quotidienne qui aide à protéger la peau contre les rayons UVA et UVB.
Texture légère, non grasse et sans effet blanc.
Essentiel pour prévenir le vieillissement prématuré de la peau.
    `,
    usage: `
Appliquer généreusement le matin en dernière étape de la routine.
Renouveler l’application en cas d’exposition prolongée au soleil.
    `
  },

  {
    id: "masque-exfoliant",
    name: "Masque Exfoliant",
    price: 119,
    img: "masque.jpeg",
    desc: `
Masque exfoliant doux qui élimine les cellules mortes et affine le grain de peau.
Laisse la peau lisse, éclatante et revitalisée.
Idéal pour raviver l’éclat du teint.
    `,
    usage: `
Appliquer une à deux fois par semaine sur peau propre.
Laisser poser 5 à 10 minutes puis rincer.
    `
  },

  {
    id: "gommage-doux",
    name: "Gommage Doux",
    price: 109,
    img: "gommage.jpeg",
    desc: `
Gommage délicat qui exfolie en douceur sans agresser la peau.
Aide à purifier et adoucir la peau tout en respectant sa sensibilité.
Convient aux peaux sensibles.
    `,
    usage: `
Appliquer une fois par semaine sur peau humide.
Masser délicatement puis rincer abondamment.
    `
  }
];


const PACKS = [
  {
    id: "pack-rituel",
    name: "Pack Rituel Détox Douceur",
    price: 210,
    img: "rituel.png",
    desc: `
Ce pack associe deux soins complémentaires pour purifier et lisser la peau en douceur.
Idéal pour éliminer les cellules mortes, affiner le grain de peau et raviver l’éclat du teint.
Le prix du pack est réduit par rapport à l’achat des produits séparément.
    `,
    usage: `
Étape 1 : Appliquer le Gommage Doux sur peau humide, masser délicatement puis rincer.
Étape 2 : Appliquer le Masque Exfoliant sur peau propre, laisser poser 5 à 10 minutes puis rincer.
À utiliser 1 à 2 fois par semaine.
    `,
    saving: "Économie par rapport à l’achat séparé"
  },

  {
    id: "pack-trio",
    name: "Pack Trio Hydratation & Protection",
    price: 350,
    img: "trio.png",
    desc: `
Une routine complète pour hydrater, protéger et équilibrer la peau au quotidien.
Ce trio combine soin, protection solaire et sérum ciblé pour une peau saine et lumineuse.
Pack proposé à un prix réduit par rapport à l’achat des 3 produits individuellement.
    `,
    usage: `
Matin :
1. Appliquer le Sérum Niacinamide sur peau propre.
2. Appliquer l’Écran Solaire SPF en dernière étape.

Soir :
3. Appliquer le Soin de Nuit sur peau propre.
À utiliser quotidiennement.
    `,
    saving: "Pack économique – meilleure valeur"
  },

  {
    id: "pack-essentiel",
    name: "Pack Routine Essentielle",
    price: 205,
    img: "essentienl.png",
    desc: `
Un duo indispensable pour une routine simple et efficace au quotidien.
Nettoie la peau en douceur et assure une hydratation durable tout au long de la journée.
Le pack permet de bénéficier d’un prix avantageux par rapport à l’achat séparé.
    `,
    usage: `
Étape 1 : Nettoyer le visage avec le Gel Nettoyant Doux matin et soir.
Étape 2 : Appliquer la Crème Hydratante sur peau propre.
Convient à tous les types de peau.
    `,
    saving: "Prix réduit en pack"
  }
];


// ===================== CART HELPERS =====================
function getCart(){
  return JSON.parse(localStorage.getItem("aluna_cart") || "[]");
}
function setCart(cart){
  localStorage.setItem("aluna_cart", JSON.stringify(cart));
  updateCartCount();
}
function updateCartCount(){
  const cart = getCart();
  const count = cart.reduce((a, it) => a + it.qty, 0);
  const el = document.querySelector("[data-cart-count]");
  if(el) el.textContent = count;
}

function addToCart(item){
  const cart = getCart();
  const found = cart.find(x => x.id === item.id);
  if(found){
    found.qty += 1;
  }else{
    cart.push({ ...item, qty: 1 });
  }
  setCart(cart);
  toast("Ajouté au panier ✅");
}

function removeFromCart(id){
  const cart = getCart().filter(x => x.id !== id);
  setCart(cart);
}

function setQty(id, qty){
  const cart = getCart();
  const it = cart.find(x => x.id === id);
  if(!it) return;
  it.qty = Math.max(1, Number(qty || 1));
  setCart(cart);
}

function cartTotal(){
  return getCart().reduce((sum, it) => sum + (it.price * it.qty), 0);
}

function formatMAD(n){
  return `${Number(n).toFixed(0)} MAD`;
}

// ===================== UI HELPERS =====================
function toast(message){
  const wrap = document.querySelector("#toastWrap");
  if(!wrap) return alert(message);

  const t = document.createElement("div");
  t.className = "toast align-items-center text-bg-dark border-0 show";
  t.role = "alert";
  t.style.minWidth = "220px";
  t.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">${message}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" aria-label="Close"></button>
    </div>
  `;
  wrap.appendChild(t);

  t.querySelector("button").addEventListener("click", () => t.remove());
  setTimeout(() => t.remove(), 2600);
}

// ===================== RENDER: PRODUCTS LIST =====================
function renderGrid(targetId, items){
  const grid = document.getElementById(targetId);
  if(!grid) return;

  grid.innerHTML = items.map(p => `
    <div class="col-md-4">
      <div class="card h-100 card-soft p-3">
        <img class="product-img" src="${p.img}" alt="${p.name}">
        <div class="mt-3">
          <h5 class="fw-bold mb-1">${p.name}</h5>
          <p class="small-muted mb-2">${p.desc}</p>
          <div class="d-flex justify-content-between align-items-center">
            <div class="price">${formatMAD(p.price)}</div>
            <div class="d-flex gap-2">
              <button class="btn btn-sm btn-outline-brand" data-view="${p.id}">Voir</button>
              <button class="btn btn-sm btn-brand" data-add="${p.id}">Ajouter</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `).join("");

  grid.querySelectorAll("[data-add]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-add");
      const item = items.find(x => x.id === id);
      addToCart({ id: item.id, name: item.name, price: item.price, img: item.img });
    });
  });

  grid.querySelectorAll("[data-view]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-view");
      const item = items.find(x => x.id === id);
      openProductModal(item, items === PACKS ? "pack" : "product");
    });
  });
}

function openProductModal(item, type){
  const modalEl = document.getElementById("productModal");
  if(!modalEl) return;

  modalEl.querySelector("[data-modal-title]").textContent = item.name;
  modalEl.querySelector("[data-modal-img]").src = item.img;
  modalEl.querySelector("[data-modal-desc]").textContent = item.desc;
  modalEl.querySelector("[data-modal-price]").textContent = formatMAD(item.price);

  const addBtn = modalEl.querySelector("[data-modal-add]");
  addBtn.onclick = () => {
    addToCart({ id: item.id, name: item.name, price: item.price, img: item.img });
  };

  const bsModal = new bootstrap.Modal(modalEl);
  bsModal.show();
}

// ===================== RENDER: CART =====================
function renderCart(){
  const table = document.getElementById("cartTableBody");
  const totalEl = document.getElementById("cartTotal");
  const emptyEl = document.getElementById("cartEmpty");

  if(!table || !totalEl) return;

  const cart = getCart();
  if(cart.length === 0){
    table.innerHTML = "";
    totalEl.textContent = formatMAD(0);
    if(emptyEl) emptyEl.classList.remove("d-none");
    return;
  }
  if(emptyEl) emptyEl.classList.add("d-none");

  table.innerHTML = cart.map(it => `
    <tr>
      <td style="width:90px;">
        <img src="${it.img}" alt="" style="width:76px;height:76px;object-fit:cover;border-radius:14px;border:1px solid rgba(226,232,240,.9)">
      </td>
      <td>
        <div class="fw-bold">${it.name}</div>
        <div class="small-muted">${formatMAD(it.price)} / unité</div>
      </td>
      <td style="width:140px;">
        <input type="number" min="1" class="form-control" value="${it.qty}" data-qty="${it.id}">
      </td>
      <td class="fw-bold" style="width:140px;">${formatMAD(it.price * it.qty)}</td>
      <td style="width:120px;">
        <button class="btn btn-sm btn-outline-danger" data-remove="${it.id}">Supprimer</button>
      </td>
    </tr>
  `).join("");

  table.querySelectorAll("[data-remove]").forEach(btn => {
    btn.addEventListener("click", () => {
      removeFromCart(btn.getAttribute("data-remove"));
      renderCart();
    });
  });

  table.querySelectorAll("[data-qty]").forEach(inp => {
    inp.addEventListener("change", () => {
      setQty(inp.getAttribute("data-qty"), inp.value);
      renderCart();
    });
  });

  totalEl.textContent = formatMAD(cartTotal());
}

// ===================== CHECKOUT =====================
function getShippingInfo(city){
  const c = (city || "").trim().toLowerCase();
  const isAgadir = c.includes("agadir");
  return {
    isAgadir,
    shippingPrice: isAgadir ? 0 : 0, // tu as dit livraison partout au Maroc + gratuite sur Agadir.
    eta: isAgadir ? "24h sur Agadir" : "48h dehors Agadir"
  };
}

function handleCheckout(){
  const form = document.getElementById("checkoutForm");
  if(!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const cart = getCart();
    if(cart.length === 0){
      alert("Votre panier est vide.");
      return;
    }

    const data = {
      firstName: form.firstName.value.trim(),
      lastName: form.lastName.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      city: form.city.value.trim(),
      address: form.address.value.trim(),
      payment: form.payment.value,
    };

    const ship = getShippingInfo(data.city);
    const orderId = "ALUNA-" + Date.now().toString().slice(-8);

    const order = {
      orderId,
      createdAt: new Date().toISOString(),
      customer: data,
      shipping: ship,
      items: cart,
      total: cartTotal() + ship.shippingPrice
    };

    localStorage.setItem("aluna_last_order", JSON.stringify(order));
    localStorage.removeItem("aluna_cart"); // clear cart
    window.location.href = "confirmation.html";
  });
}

function renderConfirmation(){
  const box = document.getElementById("orderBox");
  if(!box) return;

  const raw = localStorage.getItem("aluna_last_order");
  if(!raw){
    box.innerHTML = `<div class="alert alert-warning">Aucune commande trouvée.</div>`;
    return;
  }
  const order = JSON.parse(raw);

  const itemsHtml = order.items.map(it => `
    <li class="d-flex justify-content-between">
      <span>${it.name} × ${it.qty}</span>
      <strong>${formatMAD(it.price * it.qty)}</strong>
    </li>
  `).join("");

  box.innerHTML = `
    <div class="card card-soft p-4">
      <div class="d-flex justify-content-between flex-wrap gap-2 align-items-center">
        <div>
          <div class="badge-soft">Commande confirmée ✅</div>
          <h2 class="mt-3 mb-1 fw-bold">Merci pour votre confiance ✨</h2>
          <div class="small-muted">Numéro de commande : <strong>${order.orderId}</strong></div>
          <div class="small-muted mt-1">Livraison : <strong>${order.shipping.eta}</strong></div>
        </div>
        <div class="text-end">
          <div class="small-muted">Total</div>
          <div class="fs-3 price">${formatMAD(order.total)}</div>
        </div>
      </div>

      <div class="soft-divider"></div>

      <div class="row g-3">
        <div class="col-md-6">
          <h5 class="fw-bold mb-2">Informations client</h5>
          <div class="small-muted">
            <div><strong>${order.customer.firstName} ${order.customer.lastName}</strong></div>
            <div>${order.customer.email}</div>
            <div>${order.customer.phone}</div>
            <div>${order.customer.city}</div>
            <div>${order.customer.address}</div>
          </div>
        </div>
        <div class="col-md-6">
          <h5 class="fw-bold mb-2">Paiement</h5>
          <div class="small-muted">
            <strong>${order.customer.payment === "cod" ? "Paiement à la livraison" : "Carte sur site"}</strong>
            <div class="mt-2">Livraison partout au Maroc. <strong>Gratuite sur Agadir</strong>.</div>
          </div>
        </div>
      </div>

      <div class="soft-divider"></div>

      <h5 class="fw-bold mb-2">Détails de la commande</h5>
      <ul class="list-unstyled m-0" style="display:grid;gap:8px;">
        ${itemsHtml}
      </ul>

      <div class="mt-4 d-flex flex-wrap gap-2">
        <a href="index.html" class="btn btn-brand">Retour à l’accueil</a>
        <a href="produits.html" class="btn btn-outline-brand">Continuer shopping</a>
      </div>
    </div>
  `;
}

// ===================== INIT =====================
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();

  // render lists
  renderGrid("productsGrid", PRODUCTS);
  renderGrid("packsGrid", PACKS);

  // cart render
  renderCart();

  // checkout
  handleCheckout();

  // confirmation
  renderConfirmation();
});
// ===================== IMAGE ANIMATION AUTO =====================
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll("img");

  images.forEach((img, index) => {
    img.classList.add("animate-img");
    img.style.animationDelay = `${index * 0.08}s`;
  });
});