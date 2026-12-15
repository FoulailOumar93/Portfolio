// Charge le fichier HTML commun, afin que le pied de page soit aussi traduit.
document.addEventListener('DOMContentLoaded', async () => {
  const container = document.getElementById('footer-container');
  if (!container) return;
  try {
    const response = await fetch(new URL('Footer.html', document.baseURI));
    if (!response.ok) throw new Error(`Footer.html non trouvé (${response.status})`);
    container.innerHTML = await response.text();
    if (typeof window.applyTranslations === 'function') window.applyTranslations();
  } catch (error) {
    console.error('Erreur footer :', error);
  }
});
