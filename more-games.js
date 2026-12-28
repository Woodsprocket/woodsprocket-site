// "More from Woodsprocket": shows up to three other games, picked at random on each visit.
// The games come from one shared list (games.json). Adding a game there adds it to every app page.
(function () {
    var box = document.getElementById('more-games');
    if (!box) return;
    var current = box.getAttribute('data-current');
    fetch(box.getAttribute('data-games'))
        .then(function (r) { return r.json(); })
        .then(function (games) {
            var others = games.filter(function (g) { return g.link !== current; });
            for (var i = others.length - 1; i > 0; i--) {
                var j = Math.floor(Math.random() * (i + 1));
                var t = others[i]; others[i] = others[j]; others[j] = t;
            }
            others.slice(0, 3).forEach(function (g) {
                var item = document.createElement('div');
                item.className = 'detail-item';
                var a = document.createElement('a');
                a.href = g.link;
                var img = document.createElement('img');
                img.src = g.icon; img.alt = g.name; img.width = 300; img.height = 300;
                img.loading = 'lazy';
                img.style.cssText = 'width: 100px; border-radius: 22px; box-shadow: 0 4px 12px rgba(0,0,0,0.5);';
                a.appendChild(img);
                var h2 = document.createElement('h2'); h2.textContent = g.name;
                var p = document.createElement('p'); p.textContent = g.pitch;
                item.appendChild(a); item.appendChild(h2); item.appendChild(p);
                box.appendChild(item);
            });
        })
        .catch(function () { var s = box.closest('section'); if (s) s.style.display = 'none'; });
})();
