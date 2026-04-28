/**
 * Quiz engine — initializes all .quiz-block elements on the page.
 * Expects data-* attributes on .quiz-option buttons:
 *   data-correct="true"   — marks the right answer
 *   data-feedback="..."   — explanation shown after click
 */

function initQuizzes() {
  document.querySelectorAll('.quiz-block').forEach(block => {
    const opts = block.querySelectorAll('.quiz-option');
    const feedback = block.querySelector('.quiz-feedback');

    opts.forEach(btn => {
      btn.addEventListener('click', () => {
        if (block.dataset.answered) return;
        block.dataset.answered = '1';

        const isCorrect = btn.dataset.correct === 'true';
        const msg = btn.dataset.feedback || '';

        opts.forEach(o => {
          o.disabled = true;
          if (o.dataset.correct === 'true') {
            o.classList.add('correct');
          } else if (o === btn && !isCorrect) {
            o.classList.add('wrong');
          } else {
            o.classList.add('neutral');
          }
        });

        if (feedback) {
          feedback.innerHTML = `<strong>${isCorrect ? '✅ Riktig!' : '❌ Ikke helt.'}</strong>${msg}`;
          feedback.className = 'quiz-feedback show ' + (isCorrect ? 'ok' : 'err');
        }

        block.dispatchEvent(new CustomEvent('quiz:answered', { detail: { correct: isCorrect } }));
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', initQuizzes);
