// Copiar e-mail
document.getElementById('copy').addEventListener('click', async (e) => {
  const btn = e.currentTarget, txt = document.getElementById('email').textContent;
  try { await navigator.clipboard.writeText(txt); btn.textContent = 'Copiado!'; }
  catch { const r = document.createRange(); r.selectNodeContents(document.getElementById('email'));
          const s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = 'Selecionado'; }
  setTimeout(() => btn.textContent = 'Copiar e-mail', 1800);
});
