(function () {
  const data = window.CARMESIN;
  const $ = (s) => document.querySelector(s);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Índice de todos os agentes com o time de cada um
  const lider = { id: "lider", name: "Liderança" };
  const all = [{ ...data.leader, team: lider }];
  if (data.rightHand) all.push({ ...data.rightHand, team: lider });
  data.teams.forEach((t) => t.agents.forEach((a) => all.push({ ...a, team: t })));
  const byId = Object.fromEntries(all.map((a) => [a.id, a]));

  let filter = "todos";
  let query = "";

  const avatar = (a, cls = "") =>
    a.avatar
      ? `<img class="${cls}" src="${a.avatar}" alt="${esc(a.name)}" loading="lazy" width="640" height="640" />`
      : `<div class="ph ${cls}" role="img" aria-label="${esc(a.name)}">${esc(a.name[0])}</div>`;

  function renderFilters() {
    const items = [{ id: "todos", name: "Todos" }, ...data.teams];
    $("#filters").innerHTML = items
      .map((t) => `<button class="chip${t.id === filter ? " on" : ""}" data-f="${t.id}">${esc(t.name)}</button>`)
      .join("");
  }

  function matches(a) {
    if (!query) return true;
    const hay = [a.name, a.title, a.role, ...(a.tags || [])].join(" ").toLowerCase();
    return hay.normalize("NFD").replace(/[̀-ͯ]/g, "").includes(query);
  }

  function renderLeader() {
    const l = data.leader;
    const r = data.rightHand;
    const showL = filter === "todos" && matches(l);
    const showR = !!r && filter === "todos" && matches(r);
    $("#leader").innerHTML =
      (showL
        ? `<button class="leader-card" data-id="${l.id}">
           ${avatar(l)}
           <div>
             <span class="crown">Líder</span>
             <h2>${esc(l.name)}</h2>
             <p class="title">${esc(l.title)}</p>
             <p>${esc(l.role)}</p>
           </div>
         </button>`
        : "") +
      (showR
        ? `<button class="leader-card right-hand" data-id="${r.id}">
           ${avatar(r)}
           <div>
             <span class="crown">Braço direito</span>
             <h2>${esc(r.name)}</h2>
             <p class="title">${esc(r.title)}</p>
             <p>${esc(r.role)}</p>
           </div>
         </button>`
        : "");
    return (showL ? 1 : 0) + (showR ? 1 : 0);
  }

  function renderTeams() {
    let shown = 0;
    const html = data.teams
      .filter((t) => filter === "todos" || t.id === filter)
      .map((t) => {
        const list = t.agents.filter(matches);
        if (!list.length) return "";
        shown += list.length;
        return `<section class="team" id="time-${t.id}">
          ${filter === "todos" ? '<div class="connector"></div>' : ""}
          <div class="team-head">
            <h3>${esc(t.name)}</h3><p>${esc(t.desc)}</p>
            <span class="n">${list.length} ${list.length === 1 ? "agente" : "agentes"}</span>
          </div>
          <div class="grid">
            ${list
              .map(
                (a, i) => `<button class="card" data-id="${a.id}" style="animation-delay:${i * 50}ms">
                  ${a.pending ? `<span class="badge">${a.avatar ? "A confirmar" : "Sem avatar"}</span>` : ""}
                  ${avatar(a)}
                  <h4>${esc(a.name)}</h4>
                  <p class="title">${esc(a.title)}</p>
                  <p class="role">${esc(a.role)}</p>
                </button>`
              )
              .join("")}
          </div>
        </section>`;
      })
      .join("");
    $("#teams").innerHTML = html;
    return shown;
  }

  function render() {
    renderFilters();
    const n = renderLeader() + renderTeams();
    $("#empty").hidden = n > 0;
    $("#count").textContent = query || filter !== "todos" ? `${n} de ${all.length} agentes` : `${all.length} agentes`;
  }

  // Ficha do agente (abre por #agente-id para poder compartilhar o link)
  const sheet = $("#sheet");
  function openAgent(id) {
    const a = byId[id];
    if (!a) return;
    const people = [...all.filter((x) => x.team.id === a.team.id && x.id !== a.id), data.leader].filter(
      (x, i, arr) => x.id !== a.id && arr.findIndex((y) => y.id === x.id) === i
    );
    $("#sheet-body").innerHTML = `<div class="sheet">
      ${avatar(a)}
      <div class="team-tag">${esc(a.team.name)}</div>
      <h2 id="sheet-name">${esc(a.name)}</h2>
      <p class="title">${esc(a.title)}</p>
      <p class="role">${esc(a.role)}</p>
      ${a.tags ? `<div class="tags">${a.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>` : ""}
      ${a.pending ? `<p class="note">${esc(a.pending)}</p>` : ""}
      ${
        a.id === data.leader.id
          ? `<p class="mates-label">Comanda ${data.teams.length} times e ${all.length - 1} agentes${data.rightHand ? `, com ${esc(data.rightHand.name)} de braço direito` : ""}</p>`
          : `<p class="mates-label">Trabalha com</p>`
      }
      <div class="mates">${
        a.id === data.leader.id
          ? data.teams.map((t) => `<a class="mate" href="#" data-team="${t.id}">${esc(t.name)}</a>`).join("")
          : people.map((m) => `<a class="mate" href="#agente-${m.id}">${avatar(m)}${esc(m.name)}</a>`).join("")
      }</div>
    </div>`;
    if (!sheet.open) sheet.showModal();
    sheet.scrollTop = 0;
  }

  function route() {
    const m = location.hash.match(/^#agente-([\w-]+)/);
    if (m) openAgent(m[1]);
    else if (sheet.open) sheet.close();
  }

  document.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (chip) {
      filter = chip.dataset.f;
      render();
      return;
    }
    const teamLink = e.target.closest("[data-team]");
    if (teamLink) {
      e.preventDefault();
      filter = teamLink.dataset.team;
      sheet.close();
      render();
      document.getElementById(`time-${filter}`)?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    const card = e.target.closest("[data-id]");
    if (card) location.hash = `agente-${card.dataset.id}`;
  });
  $("#search").addEventListener("input", (e) => {
    query = e.target.value.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    render();
  });
  $("#close").addEventListener("click", () => sheet.close());
  sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });
  sheet.addEventListener("close", () => {
    if (location.hash.startsWith("#agente-")) {
      try { history.replaceState(null, "", location.pathname + location.search); } catch (_) { location.hash = ""; }
    }
  });
  window.addEventListener("hashchange", route);

  render();
  route();
})();
