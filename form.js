/* Motor de formulário IVUS. Cada briefing é só um arquivo de configuração (window.BRIEFING). */
(function () {
  var B = window.BRIEFING, P = new URLSearchParams(location.search), MODS = window.PRESET_MODS || (P.get("servicos") || "").split(",").filter(Boolean),  $ = function (s, r) { return (r || document).querySelector(s); };
  var KEY = "ivus-briefing-" + B.id, state = {};
  try { state = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) {}
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  document.title = B.title + " | IVUS Marketing";
  var h = "";
  h += '<div class="orbit"></div><div class="bar"><div class="bar-in"><img src="' + B.base + 'assets/logo.png" alt="IVUS Marketing"><div class="track" id="track"></div><div class="pct" id="pct">0%</div></div></div>';
  h += '<main id="main"><form id="f" novalidate autocomplete="on">';
  h += '<input class="hp" type="text" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true">';
  h += '<section class="hero" id="hero"><div class="tag">' + esc(B.tag) + '</div><h1>' + B.heroTitle + '</h1><p>' + esc(B.heroText) + '</p>';
  h += '<div class="how">' + B.how.map(function (x) { return '<div><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></div>'; }).join("") + '</div>';
  h += '<div class="warn">' + esc(B.warn) + '</div><div class="warn" id="modlist" style="display:none"></div></section>';

  // identificação
  h += '<section class="sec" data-sec="0"><div class="sec-h"><h2>Identificação</h2></div><div class="sec-sub">' + esc(B.identSub || 'Para a gente saber de quem é este briefing.') + '</div><div class="card"><div class="pair">';
  B.ident.forEach(function (f) {
    h += '<div><label class="lbl" for="' + f.id + '">' + esc(f.label) + (f.req ? ' <span class="req">*</span>' : '') + '</label><input type="' + (f.type || "text") + '" id="' + f.id + '" name="' + f.id + '" data-label="' + esc(f.label) + '"' + (f.req ? ' data-req="1"' : '') + (f.ph ? ' placeholder="' + esc(f.ph) + '"' : '') + ' autocomplete="' + (f.ac || "off") + '"></div>';
  });
  h += '</div><div class="err">Preencha os campos com asterisco.</div></div></section>';

  // seções
  B.sections.forEach(function (s, i) {
    h += '<section class="sec" data-sec="' + (i + 1) + '" id="s' + (i + 1) + '"' + (s.when ? ' data-when="' + esc(s.when) + '" hidden' : '') + (s.mod ? ' data-mod="' + esc(s.mod) + '" hidden' : '') + (B.twoStep ? ' data-step2="1" hidden' : '') + '><div class="sec-h"><h2>' + esc(s.title) + '</h2><span class="sec-n">' + (s.tagn || "0" + (i + 1)) + '</span></div><div class="sec-sub">' + esc(s.sub || B.secSub) + '</div>';
    s.q.forEach(function (q) {
      var lab = typeof q.n === "number" ? (q.n < 10 ? "0" : "") + q.n : q.n, id = "q" + lab;
      h += '<div class="card" data-q="' + id + '"><div class="q"><div class="qn">' + lab + '</div><div><div class="qt">' + esc(q.t) + '</div>' + (q.h ? '<div class="qh">' + esc(q.h) + '</div>' : '') + '</div></div>';
      if (q.chips) {
        h += '<div class="chips">' + q.chips.map(function (c, k) { return '<label class="chip"><input type="' + (q.single ? "radio" : "checkbox") + '" name="' + id + '_chip" value="' + esc(c) + '" data-label="' + esc(q.t) + ' (opções)"><span>' + esc(c) + '</span></label>'; }).join("") + '</div>';
      }
      if (q.pair) {
        h += '<div class="pair">' + q.pair.map(function (p) { return '<div><label class="lbl" for="' + id + p.k + '">' + esc(p.label) + '</label><input type="' + (p.type || "text") + '" id="' + id + p.k + '" name="' + id + p.k + '" data-label="' + esc(q.t) + ': ' + esc(p.label) + '" placeholder="' + esc(p.ph || "") + '"></div>'; }).join("") + '</div>';
      } else {
        h += '<textarea id="' + id + '" name="' + id + '" data-label="' + esc(q.t) + '" placeholder="' + esc(q.ph || (q.chips ? "Quer explicar? (opcional)" : "Escreva aqui")) + '" rows="3"></textarea>';
      }
      h += '</div>';
    });
    h += '</section>';
  });

  h += '<div class="send"><h3 id="sendh">' + esc(B.sendTitle || "Pronto para enviar?") + '</h3><p id="sendp">' + esc(B.sendText) + '</p><button class="go" type="submit" id="go">' + esc(B.sendLabel || "Enviar briefing") + '</button><button type="button" class="dl" id="skip">Pular esta parte</button><p class="lgpd">Ao enviar, você concorda com o uso dos seus dados conforme a <a href="' + (B.base || "") + '../privacidade/" target="_blank" rel="noopener">Política de Privacidade</a>.</p><div class="msg" id="msg"></div><button type="button" class="dl" id="dl">Baixar minhas respostas (.txt)</button><div class="saved" id="saved">Suas respostas ficam salvas neste aparelho enquanto você preenche.</div></div>';
  h += '</form>';
  h += '<section class="thanks" id="thanks"><img src="' + B.base + 'assets/simbolo.png" alt=""><h1>Recebemos tudo.</h1><p>' + esc(B.thanksText) + '</p><div class="steps">' + B.next.map(function (x, i) { return '<div><b>' + (i + 1) + '</b><span>' + esc(x) + '</span></div>'; }).join("") + '</div>' + (B.thanksCta ? '<div class="steps" style="margin-top:20px"><div style="display:block"><span><strong style="color:var(--pl);font:700 15px Sora">' + esc(B.thanksCta.title) + '</strong><br>' + esc(B.thanksCta.text) + '<br><a id="cta" href="' + B.thanksCta.href + '" style="color:var(--pl)">' + esc(B.thanksCta.label) + '</a></span></div></div>' : '') + '<div class="contact">' + B.contacts.map(function (c) { return '<a href="' + c[1] + '" target="_blank" rel="noopener">' + esc(c[0]) + '</a>'; }).join("") + '</div></section>';
  h += '</main><footer>' + esc(B.footer) + '</footer>';
  document.body.insertAdjacentHTML("afterbegin", h);

  var f = $("#f"), track = $("#track");
  var nsec = B.sections.length + 1;
  for (var i = 0; i < nsec; i++) track.insertAdjacentHTML("beforeend", '<div class="seg"><i></i></div>');

  function grow(t) { var m = t.previousElementSibling && t.previousElementSibling.classList.contains("chips") ? 52 : 96; t.style.height = "auto"; t.style.height = Math.max(m, t.scrollHeight + 2) + "px"; }
  // restaura
  Array.prototype.forEach.call(f.elements, function (el) {
    if (!el.name || el.name === "botcheck") return;
    if (el.type === "checkbox" || el.type === "radio") { el.checked = (state[el.name] || []).indexOf(el.value) > -1; }
    else if (state[el.name] != null) el.value = state[el.name];
    if (el.tagName === "TEXTAREA") grow(el);
  });

  B.ident.forEach(function (fl) { var el = document.getElementById(fl.id), v = P.get(fl.id); if (el && v && !el.value) el.value = v; });
  function collect() {
    var o = {};
    Array.prototype.forEach.call(f.elements, function (el) {
      if (!el.name || el.name === "botcheck") return;
      if (el.closest("[hidden]")) return;
      if (el.type === "checkbox") { o[el.name] = o[el.name] || []; if (el.checked) o[el.name].push(el.value); }
      else if (el.type === "radio") { if (el.checked) o[el.name] = [el.value]; else o[el.name] = o[el.name] || []; }
      else o[el.name] = el.value;
    });
    return o;
  }
  function applyWhen() {
    var names = [];
    document.querySelectorAll("[data-mod]").forEach(function (sec) {
      var on = MODS.indexOf(sec.getAttribute("data-mod")) > -1;
      sec.hidden = !on; track.children[+sec.getAttribute("data-sec")].style.display = on ? "" : "none";
      if (on) names.push(sec.querySelector("h2").textContent);
    });
    var ml = $("#modlist"); if (ml && names.length) { ml.style.display = "block"; ml.textContent = "Serviços deste briefing: " + names.join(", ") + "."; }
    document.querySelectorAll("[data-when]").forEach(function (sec) {
      var on = !!document.querySelector('input[value="' + sec.getAttribute("data-when").replace(/"/g, '\\"') + '"]:checked');
      sec.hidden = !on;
      track.children[+sec.getAttribute("data-sec")].style.display = on ? "" : "none";
    });
  }
  function progress() {
    applyWhen();
    var segs = track.children, total = 0, done = 0;
    for (var s = 0; s < nsec; s++) {
      if (track.children[s].style.display === "none") continue;
      var els = Array.prototype.filter.call(document.querySelectorAll('[data-sec="' + s + '"] textarea, [data-sec="' + s + '"] input:not([type=checkbox]):not([type=radio])'), function (e) { return e.name; });
      var cards = {};
      els.forEach(function (e) { var k = e.closest(".card").getAttribute("data-q") || "ident"; cards[k] = cards[k] || (e.value.trim() !== ""); });
      document.querySelectorAll('[data-sec="' + s + '"] .card').forEach(function (c) { if (c.querySelector("input:checked")) cards[c.getAttribute("data-q") || "ident"] = true; });
      var keys = Object.keys(cards), d = keys.filter(function (k) { return cards[k]; }).length;
      segs[s].firstChild.style.width = (keys.length ? Math.round(d / keys.length * 100) : 0) + "%";
      total += keys.length; done += d;
    }
    $("#pct").textContent = Math.round(done / total * 100) + "%";
  }
  var timer;
  f.addEventListener("input", function (e) {
    if (e.target.tagName === "TEXTAREA") grow(e.target);
    var c = e.target.closest(".card"); if (c) c.classList.remove("bad");
    progress();
    clearTimeout(timer);
    timer = setTimeout(function () {
      try { localStorage.setItem(KEY, JSON.stringify(collect())); $("#saved").textContent = "Salvo neste aparelho às " + new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) + "."; } catch (x) {}
    }, 400);
  });
  progress();

  function toText(o) {
    var t = B.title + "\n" + new Date().toLocaleString("pt-BR") + "\n\n";
    Array.prototype.forEach.call(f.elements, function (el) {
      if (!el.name || el.name === "botcheck" || el.type === "checkbox" || el.type === "radio" || el.closest("[hidden]")) return;
      var v = o[el.name]; if (!v) return;
      t += "[" + (el.getAttribute("data-label") || el.name) + "]\n" + v + "\n\n";
    });
    Object.keys(o).forEach(function (k) {
      if (Array.isArray(o[k]) && o[k].length) { var lab = document.querySelector('input[name="' + k + '"]').getAttribute("data-label"); t += "[" + lab + "]\n" + o[k].join(", ") + "\n\n"; }
    });
    return t;
  }
  $("#dl").onclick = function () {
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([toText(collect())], { type: "text/plain;charset=utf-8" }));
    a.download = "briefing-ivus.txt"; a.click();
  };

  var stage = 1, sent1 = false;
  function sheetOn() { return B.sheetUrl && B.sheetUrl.indexOf("COLE_") !== 0; }
  function keyOn() { return B.accessKey && B.accessKey.indexOf("COLE_") !== 0; }
  function toSheet(payload) {
    if (!sheetOn()) return;
    var d = {}; Object.keys(payload).forEach(function (k) { if (k !== "access_key") d[k] = payload[k]; });
    try { fetch(B.sheetUrl, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ formulario: B.id, dados: d }) }).catch(function () {}); } catch (x) {}
  }
  function post(payload) {
    toSheet(payload);
    if (!keyOn()) return Promise.resolve({});
    return fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j.success) throw new Error(j.message || "erro"); return j; });
  }
  function buildPayload(o, etapa, onlyIdent) {
    var payload = {
      access_key: B.accessKey, subject: B.subject + (etapa ? " (" + etapa + ")" : "") + " | " + (o.empresa || o.responsavel || ""), from_name: "Site IVUS",
      replyto: o.email || undefined, botcheck: ""
    };
    payload["Origem do contato"] = P.get("origem") || "direto";
    if (document.referrer) payload["Veio de"] = document.referrer;
    if (etapa) payload["Etapa"] = etapa;
    if (MODS.length) payload["Serviços contratados"] = MODS.join(", ");
    Array.prototype.forEach.call(f.elements, function (el) {
      if (!el.name || el.name === "botcheck" || el.type === "checkbox" || el.type === "radio" || el.closest("[hidden]")) return;
      if (onlyIdent && !el.closest('[data-sec="0"]')) return;
      if (o[el.name]) payload[el.name.toUpperCase() + " " + (el.getAttribute("data-label") || "")] = o[el.name];
    });
    if (!onlyIdent) Object.keys(o).forEach(function (k) { if (Array.isArray(o[k]) && o[k].length) payload[k.toUpperCase() + " opções"] = o[k].join(", "); });
    return payload;
  }
  function finish(o) {
    try { localStorage.removeItem(KEY); } catch (x) {}
    f.style.display = "none"; document.querySelector(".bar").style.display = "none";
    var cta = $("#cta"); if (cta) { var q = new URLSearchParams(); ["empresa", "responsavel", "whatsapp", "email"].forEach(function (k) { if (o[k]) q.set(k, o[k]); }); cta.href = B.thanksCta.href + "?" + q.toString(); }
    $("#thanks").style.display = "block"; window.scrollTo({ top: 0 });
  }
  function toStage2() {
    stage = 2;
    document.querySelector('[data-sec="0"]').classList.add("done");
    document.querySelectorAll("[data-step2]").forEach(function (x) { x.hidden = false; });
    $("#go").textContent = B.sendLabel2 || "Enviar"; $("#go").disabled = false;
    $("#sendh").textContent = B.sendTitle2 || "Quase lá"; $("#sendp").textContent = B.sendText2 || "";
    $("#skip").style.display = "inline-block"; $("#hero").style.display = "none";
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (B.step2Hero) { var hp = document.getElementById("hero2"); if (hp) hp.style.display = "block"; }
  }
  var skipBtn = $("#skip"); if (skipBtn) skipBtn.onclick = function () { finish(collect()); };

  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var bad = null;
    f.querySelectorAll("[data-req]").forEach(function (el) { if (!el.value.trim()) { bad = bad || el; el.closest(".card").classList.add("bad"); } });
    if (bad) { bad.scrollIntoView({ behavior: "smooth", block: "center" }); bad.focus({ preventScroll: true }); return; }
    var o = collect(), btn = $("#go"), msg = $("#msg"); msg.style.display = "none";
    var twoStep = !!B.twoStep, last = !twoStep || stage === 2;
    var etapa = twoStep ? (stage === 1 ? "1 de 2: contato" : "2 de 2: o que precisa") : "";
    var payload = buildPayload(o, etapa, twoStep && stage === 1);
    if (!keyOn() && !sheetOn()) {
      msg.textContent = "Envio ainda não configurado (falta a chave de recebimento). Use o botão abaixo para baixar as respostas.";
      msg.style.display = "block"; $("#dl").style.display = "inline-block"; return;
    }
    btn.disabled = true; var old = btn.textContent; btn.textContent = "Enviando...";
    post(payload).then(function () {
      if (last) finish(o); else toStage2();
    }).catch(function () {
      btn.disabled = false; btn.textContent = old;
      msg.textContent = "Não conseguimos enviar agora. Suas respostas estão salvas. Tente de novo em instantes ou chame a IVUS no WhatsApp.";
      msg.style.display = "block"; $("#dl").style.display = "inline-block";
    });
  });
})();
