/* Review notes for the Workflow draft pages.
   Off for ordinary visitors. Turn on by opening any Workflow page with ?edit
   (it stays on for this browser until ?edit=off). Notes save in this browser
   only (localStorage) and are never sent anywhere. "Show all notes" lists
   every note from every page in one place, ready for a screenshot. */
(function () {
  var FLAG = "workflow-edit-on", PREFIX = "workflow-note:";
  var q = new URLSearchParams(location.search);
  try {
    if (q.get("edit") === "off") localStorage.removeItem(FLAG);
    else if (q.has("edit")) localStorage.setItem(FLAG, "1");
    if (localStorage.getItem(FLAG) !== "1") return;
  } catch (e) { return; }

  var page = location.pathname.replace(/^\/workflow\/?/, "").replace(/\/$/, "") || "home";
  var css = document.createElement("style");
  css.textContent =
    ".rv{margin:.6rem 0 0;padding:.7rem .8rem;background:#fff8e6;border:2px dashed #b7791f;border-radius:6px}" +
    ".rv label{display:block;font:600 .9rem -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#7a4a0c;margin:0 0 .3rem}" +
    ".rv textarea{width:100%;min-height:3.2rem;font:1rem/1.4 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;padding:.5rem;border:1px solid #d9b26f;border-radius:4px;resize:vertical;box-sizing:border-box}" +
    ".rvbar{position:fixed;left:0;right:0;bottom:0;z-index:50;background:#7a4a0c;color:#fff;padding:.55rem 1rem;display:flex;gap:.6rem;align-items:center;flex-wrap:wrap;font:600 .95rem -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif}" +
    ".rvbar button{font:inherit;padding:.4rem .8rem;border-radius:4px;border:1px solid #fff;background:#fff;color:#7a4a0c;cursor:pointer}" +
    ".rvbar button.g{background:transparent;color:#fff}" +
    "#rvall{position:fixed;inset:0;z-index:60;background:#fff;overflow:auto;padding:1.2rem 1rem 5rem;font:1rem/1.45 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#16181d}" +
    "#rvall h3{margin:1rem 0 .2rem;font-size:1rem;color:#7a4a0c}#rvall p{margin:0 0 .6rem;white-space:pre-wrap;color:#16181d}" +
    "body{padding-bottom:3.5rem}";
  document.head.appendChild(css);

  function label(sec, i) {
    var h = sec.querySelector("h2");
    return h ? h.textContent.trim() : (i === 0 ? "Top of page" : "Section " + (i + 1));
  }
  function addBox(el, key, name) {
    var box = document.createElement("div");
    box.className = "rv";
    var id = "rv-" + key.replace(/[^a-z0-9]/gi, "-");
    box.innerHTML = '<label for="' + id + '">Note on: ' + name + '</label><textarea id="' + id + '"></textarea>';
    el.appendChild(box);
    var ta = box.querySelector("textarea");
    try { var v = JSON.parse(localStorage.getItem(PREFIX + key) || "null"); ta.value = v ? v.text : ""; } catch (e) {}
    ta.addEventListener("input", function () {
      try {
        if (ta.value.trim()) localStorage.setItem(PREFIX + key, JSON.stringify({ name: name, text: ta.value }));
        else localStorage.removeItem(PREFIX + key);
      } catch (e) {}
    });
  }

  var header = document.querySelector("header .wrap");
  if (header) addBox(header, page + "|header", "Header (name and top line)");
  document.querySelectorAll("main section").forEach(function (sec, i) {
    addBox(sec, page + "|" + (sec.id || i), label(sec, i));
  });

  function allNotes() {
    var out = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k.indexOf(PREFIX) !== 0) continue;
        var v = JSON.parse(localStorage.getItem(k));
        if (v && v.text) out.push([k.slice(PREFIX.length), v.name, v.text]);
      }
    } catch (e) {}
    return out.sort();
  }

  var bar = document.createElement("div");
  bar.className = "rvbar";
  bar.innerHTML = '<span>Review mode</span><button id="rvshow">Show all notes</button><button class="g" id="rvoff">Turn off</button>';
  document.body.appendChild(bar);

  document.getElementById("rvoff").onclick = function () {
    try { localStorage.removeItem(FLAG); } catch (e) {}
    location.href = location.pathname;
  };
  document.getElementById("rvshow").onclick = function () {
    var n = allNotes(), d = document.getElementById("rvall");
    if (d) { d.remove(); return; }
    d = document.createElement("div");
    d.id = "rvall";
    var html = "<h2 style='margin:0 0 .5rem;font-size:1.2rem'>Review notes, all pages</h2>";
    if (!n.length) html += "<p>No notes yet.</p>";
    n.forEach(function (pair) {
      var pg = pair[0].split("|")[0];
      html += "<h3>" + pg.replace(/</g, "&lt;") + " › " + pair[1].replace(/</g, "&lt;") + "</h3><p></p>";
    });
    html += "<button id='rvclose' style='font:inherit;padding:.5rem 1rem'>Close</button>";
    d.innerHTML = html;
    var ps = d.querySelectorAll("p");
    n.forEach(function (pair, i) { if (ps[i]) ps[i].textContent = pair[2]; });
    document.body.appendChild(d);
    document.getElementById("rvclose").onclick = function () { d.remove(); };
  };
})();
