// Console Commands: search, filters, copy buttons and the fold-away Overview. The rows come from the JSON data
// block (id "data") the page carries. The menu highlight and Hide menu are the house scripts the kit adds.
(function () {
  var DATA =JSON.parse(document.getElementById('data').textContent);
  var q = document.getElementById('q'), only = document.getElementById('shortonly');
  var segs = document.querySelectorAll('.seg button'), which = 'all';
  var toast = document.getElementById('toast'), timer;
  var cmds = DATA.commands;

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function hl(parent, text, terms) {
    var low = (text || '').toLowerCase(), i = 0;
    // lowercasing can change a string's length (e.g. U+0130): then match positions don't fit, so skip highlighting
    if (!terms.length || !text || low.length !== text.length) { parent.appendChild(document.createTextNode(text || '')); return; }
    while (i < text.length) {
      var best = -1, len = 0;
      terms.forEach(function (t) { var j = low.indexOf(t, i); if (j >= 0 && (best < 0 || j < best || (j === best && t.length > len))) { best = j; len = t.length; } });
      if (best < 0) { parent.appendChild(document.createTextNode(text.slice(i))); break; }
      if (best > i) parent.appendChild(document.createTextNode(text.slice(i, best)));
      parent.appendChild(el('mark', null, text.slice(best, best + len)));
      i = best + len;
    }
  }
  function pname(p) { return p.name.replace(/\s*\((optional)\)\s*$/i, ''); }
  cmds.forEach(function (c) {
    c.cmd = (c.full ? c.name : (c.short || c.name)).toLowerCase();  // full: the short form is shared with another command
    var u = c.cmd;
    c.params.forEach(function (p) { u += p.optional ? ' [' + pname(p) + ']' : ' <' + pname(p) + '>'; });
    c.use = c.params.length ? u : '';
    c.hay = [c.name, c.short, c.help, c.eg, c.params.map(pname).join(' ')].join(' ').toLowerCase();
  });

  function show(msg) {
    toast.textContent = msg; toast.hidden = false; clearTimeout(timer);
    timer = setTimeout(function () { toast.hidden = true; }, 1600);
  }
  function fallback(text) {
    // off-screen, read-only box so selecting it doesn't scroll the page or open a keyboard
    var t = el('textarea', 'offscreen'), ok = false; t.value = text; t.readOnly = true;
    document.body.appendChild(t); t.select();
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    show(ok ? 'Copied: ' + text : 'Select and copy: ' + text);
    t.remove();
  }
  function copy(text) {
    try { navigator.clipboard.writeText(text).then(function () { show('Copied: ' + text); }, function () { fallback(text); }); }
    catch (e) { fallback(text); }
  }

  function row(c, terms) {
    var tr = el('tr');
    var td = el('td', 'cmd'), box = el('div', 'cmdbox'), nm = el('div', 'name');
    var b = el('button', 'copy'); b.type = 'button'; b.title = 'Copy ' + c.cmd;
    hl(b, c.name, terms); b.addEventListener('click', function () { copy(c.cmd); });
    nm.appendChild(b);
    if (c.kind === 'script') { var s = el('span', 'tag script', 'script'); s.title = 'Script command: see the overview at the top'; nm.appendChild(s); }
    if (c.reference) { var tg = el('span', 'tag', 'target'); tg.title = 'Runs on the selected reference: click it with the console open, or put a prefix like player. in front.'; nm.appendChild(tg); }
    box.appendChild(nm);
    if (c.eg) { var eg = el('div', 'eg'); hl(eg, c.eg, terms); box.appendChild(eg); }
    td.appendChild(box);
    tr.appendChild(td);
    var ts = el('td', 'short'); hl(ts, c.short.toLowerCase(), terms); tr.appendChild(ts);
    var tu = el('td', 'usage'); hl(tu, c.use, terms); tr.appendChild(tu);
    var th = el('td'); hl(th, c.help, terms); tr.appendChild(th);
    return tr;
  }

  var tocLinks = {}; document.querySelectorAll('.toc a').forEach(function (a) { tocLinks[a.getAttribute('href').slice(1)] = a; });
  function render() {
    var terms = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    var shown = {};
    cmds.forEach(function (c) {
      c.ok = (which === 'all' || which === c.kind) && (!only.checked || c.short) &&
             terms.every(function (t) { return c.hay.indexOf(t) >= 0; });
      if (c.ok) shown[c.id] = true;
    });
    DATA.groups.forEach(function (g) {
      var sec = document.getElementById(g.id), body = sec.querySelector('tbody');
      body.textContent = '';
      var n = 0, frag = document.createDocumentFragment();
      g.ids.forEach(function (id) { var c = cmds[id]; if (c.ok) { frag.appendChild(row(c, terms)); n++; } });
      body.appendChild(frag);
      sec.hidden = n === 0;
      sec.querySelector('h2 small').textContent = (n === g.ids.length ? n : n + ' of ' + g.ids.length);
      var link = tocLinks[g.id];
      if (link) { link.querySelector('span').textContent = n; link.classList.toggle('none', n === 0); }
    });
    var total = Object.keys(shown).length;
    document.getElementById('count').textContent = total.toLocaleString('en-US') + (total === 1 ? ' command' : ' commands');
    document.getElementById('nomatch').hidden = total > 0;
  }
  q.addEventListener('input', render);
  document.getElementById('qclear').addEventListener('click', function () {   // the Clear button
    q.value = ''; q.dispatchEvent(new Event('input')); q.focus();
  });
  only.addEventListener('change', render);
  segs.forEach(function (b) {
    b.addEventListener('click', function () {
      which = b.dataset.kind;
      segs.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      render();
    });
  });
  document.addEventListener('keydown', function (e) {
    var a = document.activeElement;
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    if (a && (a === q || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable)) return;
    e.preventDefault(); q.focus();
  });
  // fold-away boxes (the menu highlight is the house kit's script, below), remembered in this browser
  document.querySelectorAll('details.fold').forEach(function (d) {
    var hint = d.querySelector('.ovhint');
    function setHint() { hint.textContent = d.open ? 'click to hide' : 'click to show ' + d.dataset.what; }
    try { if (localStorage.getItem(d.dataset.key) === 'closed') d.open = false; } catch (e) {}
    setHint();
    d.addEventListener('toggle', function () {
      setHint();
      try { localStorage.setItem(d.dataset.key, d.open ? 'open' : 'closed'); } catch (e) {}
    });
    // any link to this section (menu or text) opens it
    document.querySelectorAll('a[href="#' + d.parentNode.id + '"]').forEach(function (link) {
      link.addEventListener('click', function () { d.open = true; });
    });
  });
  render();
})();
