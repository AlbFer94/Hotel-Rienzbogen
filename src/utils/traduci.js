import { dizionario } from '@/data/dizionario';

export function formattaSegnaposto(testo, valori = {}) {
    return Object.entries(valori).reduce(
        (risultato, [chiave, valore]) => risultato.replaceAll(`{${chiave}}`, valore),
        testo,
    );
}

function cercaVoce(lingua, chiave) {
    return chiave
        .split('.')
        .reduce((oggetto, parte) => oggetto?.[parte], dizionario[lingua]) ?? chiave;
}

export function traduci(lingua, chiave, valori = {}) {
    const voce = cercaVoce(lingua, chiave);

    if (typeof voce === 'object') {
        const categoria = new Intl.PluralRules(lingua).select(valori.numero);
        // 'many' (italiano, milioni) non è nel dizionario: si ripiega su other
        return formattaSegnaposto(voce[categoria] ?? voce.other ?? chiave, valori);
    }

    return formattaSegnaposto(voce, valori);
}
