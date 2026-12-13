/*
  Reusable quiz component.
  Markup:
    <div class="quiz" data-answer="2">           <!-- 0-based index of the correct option -->
      <p class="q">Question?</p>
      <button class="opt">Option A</button>
      <button class="opt">Option B</button>
      <button class="opt">Option C</button>
      <div class="why">Explanation shown after answering.</div>
    </div>
    <p class="score" id="score"></p>             <!-- optional running score -->
  Options are shuffled on load so position gives no clue.
*/
(function () {
  const quizzes = Array.from(document.querySelectorAll('.quiz'));
  const scoreEl = document.getElementById('score');
  let answered = 0, correct = 0;

  function updateScore() {
    if (scoreEl) scoreEl.textContent = `Score: ${correct} / ${answered} answered (of ${quizzes.length})`;
  }

  quizzes.forEach((quiz) => {
    const opts = Array.from(quiz.querySelectorAll('button.opt'));
    const answer = Number(quiz.dataset.answer);
    opts.forEach((b, i) => { b.dataset.correct = String(i === answer); });

    // Shuffle option order (Fisher-Yates), keep explanation last.
    const why = quiz.querySelector('.why');
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }
    opts.forEach((b) => quiz.insertBefore(b, why));

    opts.forEach((b) => b.addEventListener('click', () => {
      if (quiz.classList.contains('done')) return;
      const ok = b.dataset.correct === 'true';
      quiz.classList.add('done');
      answered++; if (ok) correct++;
      opts.forEach((o) => {
        o.disabled = true;
        if (o.dataset.correct === 'true') o.classList.add('right');
      });
      if (!ok) b.classList.add('wrong');
      updateScore();
    }));
  });
  updateScore();
})();
