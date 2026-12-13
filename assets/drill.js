/*
  Reusable drill component: a run of short cases, each answered by one of a fixed set of labels.
  Immediate feedback, then the next case. Cases are shuffled so order gives no clue.
  Markup:
    <div class="drill" data-labels="Included|Develop|Procure">
      <p class="q">Classify each case.</p>
      <script type="application/json">[{"case":"...","answer":"Develop","why":"..."}]</script>
    </div>
*/
{
  for (const d of document.querySelectorAll('.drill')) {
    const labels = d.dataset.labels.split('|');
    const cases = JSON.parse(d.querySelector('script[type="application/json"]').textContent);
    for (let i = cases.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [cases[i], cases[j]] = [cases[j], cases[i]]; }
    const item = document.createElement('div'); item.className = 'item';
    const row = document.createElement('div'); row.className = 'row';
    const fb = document.createElement('div'); fb.className = 'fb'; fb.setAttribute('aria-live', 'polite');
    const foot = document.createElement('div'); foot.className = 'score';
    const next = document.createElement('button'); next.className = 'opt noprint'; next.textContent = 'Next case'; next.style.display = 'none';
    d.append(item, row, fb, next, foot);
    let n = 0, right = 0;
    const btns = labels.map((l) => { const b = document.createElement('button'); b.className = 'opt'; b.textContent = l; row.append(b); return b; });
    const show = () => {
      const c = cases[n];
      item.textContent = `Case ${n + 1} of ${cases.length}: ${c.case}`;
      fb.textContent = ''; next.style.display = 'none';
      btns.forEach((b) => { b.disabled = false; b.classList.remove('right', 'wrong'); });
    };
    btns.forEach((b) => b.addEventListener('click', () => {
      const c = cases[n], ok = b.textContent === c.answer;
      if (ok) right++;
      btns.forEach((x) => { x.disabled = true; if (x.textContent === c.answer) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      fb.textContent = (ok ? 'Right. ' : `Not quite: it's ${c.answer}. `) + c.why;
      foot.textContent = `${right} of ${n + 1} right`;
      if (n < cases.length - 1) { next.style.display = 'block'; next.focus(); }
      else { foot.textContent = `Done: ${right} of ${cases.length} right.` + (right < cases.length ? ' Reload the page later to try again in a new order.' : ''); }
    }));
    next.addEventListener('click', () => { n++; show(); btns[0].focus(); });
    show();
  }
}
