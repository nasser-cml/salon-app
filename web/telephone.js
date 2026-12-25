// Mêmes règles que Telephone.kt dans l'application Android.
export function normaliser(saisie) {
  const texte = saisie.trim();
  if (/[^\d\s+\-.()]/.test(texte)) return null;
  const chiffres = texte.replace(/\D/g, '');
  const international = texte.startsWith('+') || chiffres.startsWith('00');
  const numero = chiffres.replace(/^00/, '');
  if (international) {
    return numero.length >= 9 && numero.length <= 15 && (!numero.startsWith('227') || numero.length === 11) ? numero : null;
  }
  if (chiffres.length === 8) return '227' + chiffres;
  return chiffres.length === 11 && chiffres.startsWith('227') ? chiffres : null;
}
export function afficher(numero) {
  return /^227\d{8}$/.test(numero) ? '+227 ' + numero.slice(3).match(/../g).join(' ') : '+' + numero;
}
