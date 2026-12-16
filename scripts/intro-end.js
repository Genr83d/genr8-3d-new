// Ends the first-visit intro as soon as the hero is ready. It never holds the page back.
(function () {
  var root = document.documentElement, intro = document.getElementById('intro')
  if (!intro) return
  if (!root.classList.contains('intro')) { intro.remove(); return }
  var forced = /[?&]intro\b/.test(location.search), start = performance.now(), done = false
  function finish() {
    if (done) return
    done = true
    try { localStorage.setItem('g3d-intro', '1') } catch (error) {}
    // Ready before the intro would even appear: skip it.
    if (!forced && performance.now() - start < 180) { root.classList.remove('intro'); intro.remove(); return }
    intro.classList.add('is-ready')
    setTimeout(function () {
      intro.classList.add('is-done')
      root.classList.remove('intro')
      setTimeout(function () { intro.remove() }, 700)
    }, 420)
  }
  var image = document.querySelector('.hero img')
  var waits = [document.fonts ? document.fonts.ready : null, image && image.decode ? image.decode().catch(function () {}) : null]
  Promise.all(waits).then(function () {
    // ?intro shows the full trace for review; real visits end as soon as assets are ready.
    setTimeout(finish, forced ? Math.max(0, 1700 - (performance.now() - start)) : 0)
  })
  setTimeout(finish, forced ? 4000 : 2200)
  ;['keydown', 'pointerdown', 'wheel', 'touchstart'].forEach(function (type) { addEventListener(type, finish, { once: true, passive: true }) })
})()
