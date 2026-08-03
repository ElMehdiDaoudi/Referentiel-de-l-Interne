/* =========================================================================
   Logique commune : recherche floue simple, rendu des listes, routage léger
   ========================================================================= */

function norm(s){
  return (s||"").toString().toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .trim();
}

// Recherche "floue" légère : tous les tokens de la requête doivent apparaître
// quelque part dans le texte cible (ordre libre, tolère les fautes de frappe partielles).
function fuzzyMatch(query, target){
  const q = norm(query);
  if(!q) return true;
  const t = norm(target);
  return q.split(/\s+/).filter(Boolean).every(tok => t.includes(tok));
}

function qs(name){
  const p = new URLSearchParams(location.search);
  return p.get(name);
}

function medById(id){
  return MEDICAMENTS.find(m => m.id === id);
}
function specById(id){
  return SPECIALITES.find(s => s.id === id);
}
function pathoById(id){
  return PATHOLOGIES.find(p => p.id === id);
}
function ordonnancesForPatho(pathoId){
  return ORDONNANCES.filter(o => o.pathologie === pathoId);
}

/* ---------------- Bottom nav active state ---------------- */
function markActiveTab(){
  const page = document.body.dataset.page;
  document.querySelectorAll(".tabbar a").forEach(a=>{
    a.classList.toggle("active", a.dataset.tab === page);
  });
}

/* ---------------- HOME : grille des spécialités ---------------- */
function renderSpecialtyGrid(targetEl, hrefBuilder){
  targetEl.innerHTML = SPECIALITES.map(s => {
    const count = PATHOLOGIES.filter(p => p.specialite === s.id).length;
    return `<a class="spec-card" style="border-color:${s.couleur}55" href="${hrefBuilder(s.id)}">
      <span class="ic">${s.icone}</span>
      <span class="nm">${s.nom}</span>
      <span class="ct">${count} pathologie${count>1?"s":""}</span>
    </a>`;
  }).join("");
}

/* ---------------- PATHOLOGIES PAGE ---------------- */
function renderPathologiesPage(){
  const listEl = document.getElementById("patho-list");
  const searchEl = document.getElementById("search-input");
  const specFilter = qs("spec");
  const title = document.getElementById("page-heading");
  const sub = document.getElementById("page-sub");

  if(specFilter){
    const s = specById(specFilter);
    if(s){ title.textContent = s.nom; sub.textContent = "Pathologies de cette spécialité"; }
  } else {
    title.textContent = "Pathologies";
    sub.textContent = "Toutes spécialités confondues";
  }

  function draw(){
    const q = searchEl ? searchEl.value : "";
    let items = PATHOLOGIES.slice();
    if(specFilter) items = items.filter(p => p.specialite === specFilter);
    if(q) items = items.filter(p => fuzzyMatch(q, p.nom + " " + (specById(p.specialite)||{}).nom));

    // group by specialty when no filter
    const bySpec = {};
    items.forEach(p=>{
      bySpec[p.specialite] = bySpec[p.specialite] || [];
      bySpec[p.specialite].push(p);
    });

    if(items.length === 0){
      listEl.innerHTML = `<div class="empty">Aucune pathologie trouvée.</div>`;
      return;
    }

    listEl.innerHTML = Object.keys(bySpec).map(specId => {
      const s = specById(specId);
      const rows = bySpec[specId].map(p => `
        <a class="row-card" href="ordonnances.html?patho=${p.id}">
          <div class="main">
            <span class="title"><span class="dot" style="background:${s.couleur}"></span>${p.nom}</span>
          </div>
          <span class="chev">›</span>
        </a>`).join("");
      return specFilter ? rows : `
        <div class="section-title">${s.icone} ${s.nom}</div>
        ${rows}`;
    }).join("");
  }

  draw();
  if(searchEl) searchEl.addEventListener("input", draw);
}

/* ---------------- ORDONNANCES PAGE ---------------- */
function renderOrdonnancesPage(){
  const listEl = document.getElementById("ordo-list");
  const searchEl = document.getElementById("search-input");
  const specFilter = qs("spec");
  const pathoFilter = qs("patho");
  const title = document.getElementById("page-heading");
  const sub = document.getElementById("page-sub");

  if(pathoFilter){
    const p = pathoById(pathoFilter);
    if(p){
      const s = specById(p.specialite);
      title.textContent = p.nom;
      sub.textContent = s ? s.nom : "";
    }
  } else if(specFilter){
    const s = specById(specFilter);
    title.textContent = s ? s.nom : "Ordonnances";
    sub.textContent = "Ordonnances types par pathologie";
  } else {
    title.textContent = "Ordonnances types";
    sub.textContent = "Organisées par spécialité puis par pathologie";
  }

  function lineHtml(l){
    if(l.note && !l.med){
      return `<div class="rx-note">${l.note}</div>`;
    }
    const m = medById(l.med);
    if(!m) return "";
    let exMarque = "";
    if (m.marocNoms && m.marocNoms.length > 0) {
      exMarque = ` <span style="font-weight:normal; font-size: 0.85em; color: var(--text-muted);">(ex: ${m.marocNoms[0].marque})</span>`;
    }
    return `<a class="rx-line" href="medicaments.html?id=${m.id}" style="display:block">
      <div class="dci">${m.dci}${exMarque}${l.alt ? ` <span class="badge">${l.alt}</span>`:""}</div>
      <div class="form">${l.presentation||""}</div>
      <div class="pos">${l.posologie||""}</div>
      ${l.duree?`<div class="qty">Durée : ${l.duree}</div>`:""}
      ${l.note?`<div class="note">${l.note}</div>`:""}
    </a>`;
  }

  function ordoBlock(patho){
    const s = specById(patho.specialite);
    const rxs = ordonnancesForPatho(patho.id);
    const body = rxs.map(o => o.lignes.map(lineHtml).join("")).join("<div style='height:6px'></div>");
    return `
    <div class="acc" data-acc>
      <div class="acc-head" data-acc-toggle>
        <div>
          <div class="title"><span class="dot" style="background:${s.couleur}"></span>${patho.nom}</div>
          <div class="sub">${s.nom}</div>
        </div>
        <span class="acc-arrow">▾</span>
      </div>
      <div class="acc-body">${body || '<p style="color:var(--text-muted);font-size:.85rem">Aucune ligne enregistrée.</p>'}</div>
    </div>`;
  }

  function draw(){
    const q = searchEl ? searchEl.value : "";
    let pathos = PATHOLOGIES.slice();
    if(pathoFilter) pathos = pathos.filter(p => p.id === pathoFilter);
    else if(specFilter) pathos = pathos.filter(p => p.specialite === specFilter);

    if(q){
      pathos = pathos.filter(p => {
        if(fuzzyMatch(q, p.nom)) return true;
        const rxs = ordonnancesForPatho(p.id);
        return rxs.some(o => o.lignes.some(l => l.med && fuzzyMatch(q, medById(l.med)?.dci || "")));
      });
    }

    if(pathos.length === 0){
      listEl.innerHTML = `<div class="empty">Aucun résultat.</div>`;
      return;
    }

    // group by specialty (unless a single pathology is targeted)
    if(pathoFilter && pathos.length === 1){
      listEl.innerHTML = ordoBlock(pathos[0]);
    } else {
      const bySpec = {};
      pathos.forEach(p=>{ bySpec[p.specialite] = bySpec[p.specialite]||[]; bySpec[p.specialite].push(p); });
      listEl.innerHTML = Object.keys(bySpec).map(specId=>{
        const s = specById(specId);
        return (specFilter ? "" : `<div class="section-title">${s.icone} ${s.nom}</div>`) +
          bySpec[specId].map(ordoBlock).join("");
      }).join("");
    }

    // open first by default if filtered to a single pathology
    document.querySelectorAll("[data-acc-toggle]").forEach(h=>{
      h.addEventListener("click", ()=> h.closest("[data-acc]").classList.toggle("open"));
    });
    if(pathoFilter){
      const first = listEl.querySelector("[data-acc]");
      if(first) first.classList.add("open");
    }
  }

  draw();
  if(searchEl) searchEl.addEventListener("input", draw);
}

/* ---------------- MEDICAMENTS PAGE ---------------- */
function renderMedicamentsPage(){
  const listEl = document.getElementById("med-list");
  const detailEl = document.getElementById("med-detail");
  const searchEl = document.getElementById("search-input");
  const idFilter = qs("id");
  const title = document.getElementById("page-heading");
  const sub = document.getElementById("page-sub");

  function formatStatus(status) {
    if (status === 'compatible') return 'Compatible';
    if (status === 'deconseille') return 'Déconseillé';
    if (status === 'contre-indique') return 'Contre-indiqué';
    return 'Non précisé';
  }

  function renderDetail(m){
    title.textContent = m.dci;
    sub.textContent = m.classe;
    detailEl.style.display = "block";
    listEl.style.display = "none";
    detailEl.innerHTML = `
      <div class="crumb"><a href="medicaments.html">← Tous les médicaments</a></div>
      <div class="tag-list" style="margin-bottom:14px">
        <span class="badge">${m.specialite}</span>
      </div>
      <div class="detail-card">
        <h3>Grossesse & Allaitement</h3>
        <div class="compat-section">
          <div class="compat-item ${m.grossesse || 'inconnu'}">
            <span class="emoji">🤰</span> Grossesse : ${formatStatus(m.grossesse)}
          </div>
          <div class="compat-item ${m.allaitement || 'inconnu'}">
            <span class="emoji">🤱</span> Allaitement : ${formatStatus(m.allaitement)}
          </div>
        </div>
      </div>
      <div class="detail-card">
        <h3>Mécanisme d'action</h3>
        <p>${m.mecanisme}</p>
      </div>
      <div class="detail-card">
        <h3>Indications</h3>
        <div class="tag-list">${m.indications.map(i=>`<span class="tag ind">${i}</span>`).join("")}</div>
      </div>
      <div class="detail-card">
        <h3>Contre-indications</h3>
        <div class="tag-list">${m.contreIndications.map(i=>`<span class="tag ci">${i}</span>`).join("")}</div>
      </div>
      ${m.remarques ? `<div class="detail-card"><h3>Remarques pratiques</h3><p>${m.remarques}</p></div>` : ""}
      <div class="detail-card">
        <h3>Noms commerciaux au Maroc (indicatif)</h3>
        <table class="brand-table">
          <thead><tr><th>Marque</th><th>Présentation</th><th>Prix</th></tr></thead>
          <tbody>
            ${m.marocNoms.map(b=>`<tr><td>${b.marque}${b.labo?`<br><span style="color:var(--text-muted);font-size:.72rem">${b.labo}</span>`:""}</td><td>${b.presentation}</td><td>${b.prix}</td></tr>`).join("")}
          </tbody>
        </table>
        <div class="disclaimer">Prix et présentations donnés à titre indicatif et peuvent avoir changé. Vérifiez auprès du Vidal Maroc / de la notice / de votre pharmacien avant toute décision.</div>
      </div>
    `;
  }

  function renderList(){
    detailEl.style.display = "none";
    listEl.style.display = "flex";
    title.textContent = "Médicaments (DCI)";
    sub.textContent = "Fiches complètes par dénomination commune internationale";

    function draw(){
      const q = searchEl ? searchEl.value : "";
      let items = MEDICAMENTS.slice().sort((a,b)=>a.dci.localeCompare(b.dci));
      if(q){
        items = items.filter(m => fuzzyMatch(q, m.dci) || fuzzyMatch(q, m.classe) ||
          m.marocNoms.some(b=>fuzzyMatch(q,b.marque)) || fuzzyMatch(q, m.indications.join(" ")));
      }
      if(items.length===0){ listEl.innerHTML = `<div class="empty">Aucun médicament trouvé.</div>`; return; }
      listEl.innerHTML = items.map(m => `
        <a class="row-card" href="medicaments.html?id=${m.id}">
          <div class="main">
            <span class="title">
              ${m.dci}
              <span class="list-icons">
                <span class="status-icon-${m.grossesse || 'inconnu'}" title="Grossesse: ${formatStatus(m.grossesse)}">🤰</span>
                <span class="status-icon-${m.allaitement || 'inconnu'}" title="Allaitement: ${formatStatus(m.allaitement)}">🤱</span>
              </span>
            </span>
            <span class="sub">${m.classe}</span>
          </div>
          <span class="chev">›</span>
        </a>`).join("");
    }
    draw();
    if(searchEl) searchEl.addEventListener("input", draw);
  }

  if(idFilter){
    const m = medById(idFilter);
    if(m) renderDetail(m); else renderList();
  } else {
    renderList();
  }
}

document.addEventListener("DOMContentLoaded", markActiveTab);
