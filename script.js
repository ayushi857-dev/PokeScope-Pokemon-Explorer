    const API = "https://pokeapi.co/api/v2/pokemon/";
    const TYPE_COLORS = { fire:"#f97316", water:"#3b82f6", grass:"#22c55e", electric:"#facc15", psychic:"#ec4899", ghost:"#7c3aed", dragon:"#4f46e5", ice:"#67e8f9", bug:"#84cc16", normal:"#a8a29e", poison:"#a855f7", ground:"#b45309", rock:"#78716c", fighting:"#dc2626", flying:"#818cf8", fairy:"#f9a8d4", steel:"#94a3b8", dark:"#44403c" };
    let currentId = 25;

    const card = document.getElementById("card");
    const msg = document.getElementById("msg");

    async function load(query) {
      msg.textContent = "";
      card.innerHTML = `<div class="loading"></div>`;
      try {
        const res = await fetch(API + encodeURIComponent(String(query).toLowerCase()));
        if (!res.ok) throw new Error("Not found");
        const p = await res.json();
        currentId = p.id;
        render(p);
      } catch (err) {
        card.innerHTML = `<div class="dex">Could not load this Pokémon.</div>`;
        msg.textContent = "Try another name or number (1–1000).";
      }
    }

    function render(p) {
      const img = p.sprites.other?.["official-artwork"]?.front_default || p.sprites.front_default;
      const types = p.types.map(t => {
        const c = TYPE_COLORS[t.type.name] || "#64748b";
        return `<span class="type" style="background:${c}">${t.type.name}</span>`;
      }).join("");
      const stats = p.stats.map(s => `
        <div class="stat"><span>${s.stat.name.replace("-", " ")}</span>
          <div class="bar"><span data-w="${Math.min(100, s.base_stat / 2)}"></span></div>
          <b>${s.base_stat}</b></div>`).join("");
      card.innerHTML = `
        <div class="sprite-wrap"><img class="sprite" src="${img}" alt="${p.name}" /></div>
        <div class="name">${p.name}</div>
        <div class="dex">#${String(p.id).padStart(3, "0")}</div>
        <div class="types">${types}</div>
        <div class="stats">${stats}</div>`;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        card.querySelectorAll(".stat .bar span").forEach(s => s.style.width = s.dataset.w + "%");
      }));
    }

    document.getElementById("form").addEventListener("submit", e => {
      e.preventDefault();
      const v = document.getElementById("q").value.trim();
      if (v) load(v);
    });
    document.querySelectorAll(".chips button").forEach(b => b.addEventListener("click", () => {
      document.getElementById("q").value = b.dataset.q; load(b.dataset.q);
    }));
    document.getElementById("prev").addEventListener("click", () => load(Math.max(1, currentId - 1)));
    document.getElementById("next").addEventListener("click", () => load(currentId + 1));

    load(currentId);
  
