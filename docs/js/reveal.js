/**
 * Progressive reveal engine.
 *
 * Sections are marked with class "section-block" and data-section="N".
 * The first section (0) is always visible.
 * Each section has a trigger: either a "Fortsett"-button, a completed quiz,
 * or a completed click-task — declared via data-trigger="btn|quiz|task".
 *
 * A .continue-btn inside the section advances to the next section.
 * When a quiz inside the section is answered correctly, the continue-btn
 * for that section is revealed.
 */

function initReveal(partNum) {
  const sections = Array.from(document.querySelectorAll('.section-block'));
  if (!sections.length) return;

  const saved = loadStep(partNum);

  function showUpTo(idx) {
    sections.forEach((s, i) => {
      if (i <= idx) s.classList.add('visible');
    });
    saveStep(partNum, idx);
    updateDots(idx);
    if (idx === sections.length - 1) {
      enableNextPart();
    }
  }

  function updateDots(activeIdx) {
    document.querySelectorAll('.step-dot').forEach((dot, i) => {
      dot.classList.remove('done', 'active');
      if (i < activeIdx) dot.classList.add('done');
      else if (i === activeIdx) dot.classList.add('active');
    });
  }

  // Restore progress
  showUpTo(saved);

  // Wire up continue buttons
  sections.forEach((section, idx) => {
    const btn = section.querySelector('.continue-btn');
    if (!btn) return;

    const trigger = section.dataset.trigger || 'btn';

    if (trigger === 'btn') {
      btn.classList.add('visible');
    }

    // Quiz trigger: show continue only after correct answer
    if (trigger === 'quiz') {
      const quiz = section.querySelector('.quiz-block');
      if (quiz) {
        quiz.addEventListener('quiz:answered', (e) => {
          if (e.detail.correct) {
            btn.classList.add('visible');
          }
        });
        // If already answered (restored), show button
        if (quiz.dataset.answered) btn.classList.add('visible');
      }
    }

    // Task trigger: show continue after task confirmed
    if (trigger === 'task') {
      const task = section.querySelector('.click-task');
      if (task) {
        task.addEventListener('task:done', () => btn.classList.add('visible'));
      }
    }

    btn.addEventListener('click', () => {
      const next = idx + 1;
      if (next < sections.length) {
        showUpTo(next);
        sections[next].scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Wire up click-task confirm buttons
  document.querySelectorAll('.click-task').forEach(task => {
    const confirmBtn = task.querySelector('.task-confirm-btn');
    const doneMsg    = task.querySelector('.task-done-msg');
    if (!confirmBtn) return;

    confirmBtn.addEventListener('click', () => {
      confirmBtn.disabled = true;
      if (doneMsg) doneMsg.classList.add('show');
      task.dispatchEvent(new CustomEvent('task:done'));
    });
  });
}

function enableNextPart() {
  const nextBtn = document.querySelector('.nav-btn.next');
  if (nextBtn) nextBtn.classList.add('unlocked');
}
