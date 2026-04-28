/**
 * Persistent progress tracking via localStorage.
 * Keys: "tisip_part1_done", "tisip_part2_done", etc.
 * Each part also stores step progress: "tisip_part1_step" = number
 */

const PARTS = 4;

function markPartDone(n) {
  localStorage.setItem(`tisip_part${n}_done`, '1');
  updateOverallBar();
}

function isPartDone(n) {
  return localStorage.getItem(`tisip_part${n}_done`) === '1';
}

function saveStep(partNum, stepIndex) {
  localStorage.setItem(`tisip_part${partNum}_step`, String(stepIndex));
}

function loadStep(partNum) {
  return parseInt(localStorage.getItem(`tisip_part${partNum}_step`) || '0', 10);
}

function countDone() {
  let c = 0;
  for (let i = 1; i <= PARTS; i++) if (isPartDone(i)) c++;
  return c;
}

function updateOverallBar() {
  const fill = document.getElementById('overall-fill');
  const label = document.getElementById('overall-label');
  if (!fill) return;
  const pct = Math.round((countDone() / PARTS) * 100);
  fill.style.width = pct + '%';
  if (label) label.textContent = pct + '%';
}

document.addEventListener('DOMContentLoaded', updateOverallBar);
