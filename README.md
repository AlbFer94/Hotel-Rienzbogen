# Hotel Rienzbogen

Sito trilingue (italiano, tedesco, inglese) di un hotel a conduzione familiare a Valdaora, in Val Pusteria, costruito in React.

> **Progetto da portfolio.** L'hotel, i titolari, i prezzi e i contatti sono inventati. Le richieste di disponibilità non vengono inviate a nessuno.

**[Apri il sito](https://hotel-rienzbogen.netlify.app/)**

![Home page di Hotel Rienzbogen vista da computer e da telefono](public/og-preview.jpg)

## Cosa si può fare sul sito

- **Cambiare lingua** in ogni pagina: testi, date, orari e prezzi si adattano a italiano, tedesco e inglese.
- **Sfogliare le camere** in Home con un carosello, e nella pagina Camere **filtrarle per numero di ospiti**.
- **Aprire la scheda di ogni camera** (`/rooms/:id`): galleria di foto, dotazioni, prezzi per stagione con la stagione in corso evidenziata.
- **Richiedere disponibilità** con un form validato (date, soggiorno minimo per stagione, ospiti massimi della camera) e ricevere un preventivo indicativo.
- **Scoprire i servizi**, la **storia della famiglia** e la pagina **Contatti** con mappa OpenStreetMap e FAQ.
- **Chiedere all'assistente** da ogni pagina: una chat risponde in italiano, tedesco o inglese su camere, prezzi, servizi e regole dell'hotel. Non prenota: per quello rimanda al form.

## Stack

| Cosa                       | Strumento                                   |
| -------------------------- | ------------------------------------------- |
| Interfaccia                | React 19                                    |
| Rotte                      | React Router 8                              |
| Build e server di sviluppo | Vite 8                                      |
| Lint                       | oxlint                                      |
| Formattazione              | Prettier 3.10                               |
| Stile                      | CSS con token (variabili CSS), mobile first |
| Backend                    | Express 5 su Netlify Functions              |
| Modelli AI                 | OpenRouter                                  |

Nessuna libreria per le traduzioni o per i form: lingua, testi e validazione sono scritti a mano per imparare come funzionano.

## Come è fatto

- **Lingua con Context.** Un `LanguageProvider` tiene la lingua scelta; ogni componente la legge con l'hook `useLanguage()`, che restituisce anche il dizionario della lingua corrente.
- **Testi e dati separati dai componenti.** I testi stanno in `src/data/dizionario.js`, una voce per lingua; camere, servizi, regole, stagioni e FAQ stanno negli altri file di `src/data/`. Nei componenti non c'è testo scritto a mano.
- **Funzioni pure in `src/utils/`.** `traduci` gestisce segnaposto e plurali con `Intl.PluralRules`; `formati.js` formatta prezzi, date e orari con `Intl` nella lingua scelta; `camere.js` calcola stagione e prezzo di partenza.
- **Rotte in inglese** dentro un `Layout` comune con `<Outlet />`: `/`, `/rooms`, `/rooms/:id`, `/services`, `/about`, `/contacts` e una pagina 404 tradotta.
- **Accessibilità di base:** HTML semantico, testi alternativi tradotti, `aria-pressed` e `aria-expanded` sui pulsanti, contrasto verificato sulla Hero, `lang` della pagina aggiornato al cambio lingua.
- **Backend in `server/`.** `POST /api/chat` controlla la richiesta, aggiunge le istruzioni e i dati dell'hotel e chiama un modello AI tramite OpenRouter. La chiave resta sul server, le richieste sono limitate per visitatore e, se un modello non risponde, si passa al successivo. La stessa app Express gira in locale e su Netlify.
- **Chat senza librerie.** `ChatWidget` tiene la conversazione nello stato e la conserva da una pagina all'altra; al server vanno solo gli ultimi 19 messaggi. Gli errori arrivano come codici e il testo si legge dal dizionario, nella lingua scelta.

## Struttura

```
src/
├── components/   componenti divisi per area (layout, home, rooms, services, contact, forms, ui)
├── context/      LanguageContext (provider e hook useLanguage)
├── data/         dati dell'hotel e dizionario dei testi
├── pages/        una pagina per rotta, con il suo CSS quando serve
├── styles/       token e stili di base
└── utils/        funzioni pure (traduzioni, formati, camere)

server/
├── functions/    la Netlify Function che pubblica l'app Express su /api/*
├── middlewares/  limiti di richieste per visitatore
├── app.js        rotte, controlli ed errori
├── index.js      avvio in locale
└── prompt.js     istruzioni per il modello, costruite dai dati di src/data
```

## Avviarlo in locale

Serve Node.js 20.19+ o 22.12+.

```bash
git clone https://github.com/AlbFer94/Hotel-Rienzbogen.git
cd Hotel-Rienzbogen
npm install
npm run dev
```

Il sito funziona anche senza backend. Per avviare anche l'API serve una chiave di [OpenRouter](https://openrouter.ai/): copia `server/.env.example` in `server/.env`, scrivi la chiave e, in un secondo terminale:

```bash
cd server
npm install
npm run dev
```

Il server risponde su `http://localhost:3001` e Vite gli inoltra le chiamate a `/api`.

| Comando                           | Cosa fa                                     |
| --------------------------------- | ------------------------------------------- |
| `npm run dev`                     | server di sviluppo                          |
| `npm run build`                   | build di produzione in `dist/`              |
| `npm run preview`                 | anteprima della build                       |
| `npm run lint`                    | controllo con oxlint                        |
| `npm run format` / `format:check` | formatta o controlla il codice con Prettier |

## Tappe

| Tappa                    | Contenuto                                                              | Stato |
| ------------------------ | ---------------------------------------------------------------------- | ----- |
| 1. Fondamenta            | Layout, rotte, dizionario e dati, Home, cambio lingua con Context      | fatta |
| 2. Pagine                | Camere con filtro, scheda camera, Servizi, About, Contatti, 404        | fatta |
| 3. Form di disponibilità | Form controllato, validazione, preventivo                              | fatta |
| 4. Mini backend          | Express con `POST /api/chat`, limiti per visitatore, Netlify Functions | fatta |
| 5. Assistente AI         | Chat che risponde solo con i dati dell'hotel                           | fatta |
| 6. Pubblicazione         | Sito online                                                            | fatta |

## Crediti

- Foto generate con AI (Nano Banana Pro) per un hotel che non esiste.
- Mappa © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.
- Font DM Sans e Playfair Display e icone Material Symbols da Google Fonts.

<!-- TODO Alberto: nota sincera sull'uso dell'AI nello sviluppo, con le tue parole -->
