export function formattaOra(lingua, orario) {
  const [ore, minuti] = orario.split(':').map(Number);
  const data = new Date(2000, 0, 1, ore, minuti);
  const opzioni = { hour: 'numeric', minute: '2-digit' };

  return new Intl.DateTimeFormat(lingua, opzioni).format(data);
}

export function formattaData(lingua, giornoMese) {
  const [mese, giorno] = giornoMese.split('-').map(Number);
  const data = new Date(2000, mese - 1, giorno, 1, 0);
  const opzioni = { month: 'long', day: 'numeric' };

  return new Intl.DateTimeFormat(lingua, opzioni).format(data);
}

export function formattaPrezzo(lingua, valore) {
  const opzioni = {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  };

  return new Intl.NumberFormat(lingua, opzioni).format(valore);
}

export function normalizeEmail(email) {
  if (!email || typeof email !== 'string') {
    return '';
  }

  /* rimuove gli spazi vuoti */
  email = email.trim();

  /* converte l'intero indirizzo in minuscolo */
  email = email.toLowerCase();

  return email;
}

export function formattaEmail(email) {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const isValid = emailRegex.test(email.trim());

  return isValid;
}
