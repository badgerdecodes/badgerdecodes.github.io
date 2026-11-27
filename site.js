// Copy buttons on code blocks + Kit signup without leaving the page
{
  document.querySelectorAll('pre').forEach(function (pre) {
    var b = document.createElement('button');
    b.className = 'copy'; b.type = 'button'; b.textContent = 'Copy';
    b.addEventListener('click', function () {
      var t = pre.querySelector('code').innerText;
      navigator.clipboard.writeText(t).then(function () {
        b.textContent = 'Copied!'; setTimeout(function () { b.textContent = 'Copy'; }, 1500);
      }, function () { b.textContent = 'Select + copy'; });
    });
    pre.appendChild(b);
  });

  document.querySelectorAll('.signup form').forEach(function (form) {
    var msg = form.parentNode.querySelector('.msg');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('button'); btn.disabled = true;
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          if (res.ok && res.j && res.j.status === 'success') {
            msg.textContent = 'Nearly there! Check your inbox and tap the confirm link.';
            form.reset();
          } else { throw new Error('kit'); }
        })
        .catch(function () { form.submit(); })
        .finally(function () { btn.disabled = false; });
    });
  });
}
