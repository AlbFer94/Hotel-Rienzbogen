// Testi scritti per l'interfaccia: li legge solo il sito, non l'assistente.
// Regole: le tre lingue hanno esattamente le stesse chiavi; i segnaposto
// tra graffe ({prezzo}) li sostituisce traduci; una voce che dipende da un
// numero è un oggetto { one, other } (vedi la Guida, «Plurali»): la forma la
// sceglie sempre il segnaposto {numero}, che traduci legge da valori.numero.
// Inglese: grafia britannica (kilometres, cosy), come nel concept.
export const dizionario = {
  it: {
    nav: {
      home: 'Home',
      camere: 'Camere',
      servizi: 'Servizi',
      contatti: 'Contatti',
      about: 'La nostra storia',
    },
    header: {
      apriMenu: 'Apri menu',
      chiudiMenu: 'Chiudi menu',
      cambiaLingua: 'Cambia lingua',
    },
    home: {
      titolo: 'Hotel Rienzbogen  Valdaora, Val Pusteria',
      sottotitolo: 'Legno di cirmolo, colazione dei masi e Plan de Corones a due chilometri.',
      heroAlt:
        "Vista esterna dell'Hotel Rienzbogen a Valdaora, circondato dalle montagne della Val Pusteria",
      famiglia: {
        titolo: 'Un hotel di famiglia',
        testo:
          'Il Rienzbogen ha {camere} camere ed è guidato da {titolari}, la seconda generazione della famiglia.',
      },
    },
    cta: {
      richiediDisponibilita: 'Richiedi disponibilità',
      scopriCamere: 'Scopri le camere',
      dettagli: 'Dettagli',
      tuttiServizi: 'Tutti i servizi',
    },
    camere: {
      titolo: 'Le nostre camere',
      selezionaOspiti: 'Seleziona il numero di ospiti',
      tutte: 'Tutte',
      mostra: 'Mostra {nome}', // pallini del carosello: {nome} = nome della camera
      tipologie: { one: '{numero} tipologia', other: '{numero} tipologie' },
      daPrezzo: 'da {prezzo} a persona', // {prezzo} arriva già formattato, con €
      ospitiMetri: {
        one: '{numero} ospite · {mq} m²',
        other: '{numero} ospiti · {mq} m²',
      },
      nessunRisultato: 'Nessuna camera per {ospiti} ospiti. Scriveteci: troviamo una soluzione.',
      nonTrovata: 'Camera non trovata',
      fotoDi: 'Foto {numero} di {totale}', // nome dei pulsanti delle miniature nella scheda camera
      inCamera: 'In camera', // titolo della sezione dotazioni nella scheda camera
      prezzi: 'Prezzi', // titolo della tabella prezzi nella scheda camera
      stagioni: { bassa: 'Bassa stagione', alta: 'Alta stagione' }, // stesse chiavi di camera.prezzi
      stagioneInCorso: 'In corso', // etichetta della colonna della stagione attuale
      prezziInfo:
        'Prezzi a persona a notte, colazione dei masi inclusa. Mezza pensione: +{prezzo}.', // {prezzo} da regole.mezzaPensione, già formattato
      cancellazione: {
        // {numero} = giorni della fascia gratuita in regole.cancellazione
        one: "Cancellazione gratuita fino a {numero} giorno prima dell'arrivo.",
        other: "Cancellazione gratuita fino a {numero} giorni prima dell'arrivo.",
      },
    },
    servizi: {
      titolo: 'Servizi curati nei dettagli, per il vostro relax',
      intro:
        'Di giorno sulle piste o sui sentieri, la sera sauna e cucina sudtirolese. Skibus a {skibus} m, impianti a {impianti} km.', // valori da hotel.distanze
      orario: 'Orario', // etichetta dell'orario nella pagina Servizi
      costo: 'Costo',
      altri: 'Altri servizi', // titolo della lista sotto i servizi in evidenza
    },
    about: {
      intro:
        "Da piccola pensione sull'ansa della Rienza all'hotel di oggi, sempre guidato dalla stessa famiglia.",
    },
    contatti: {
      intro: 'Per domande, richieste particolari o una prenotazione, scriveteci o chiamateci.',
      indirizzo: 'Indirizzo', // etichette del riquadro contatti
      telefono: 'Telefono',
      email: 'Email',
      comeArrivare: 'Come arrivare',
      mappa: 'Mappa di {comune}', // title dell'iframe: {comune} da hotel.indirizzo.comune
      faq: 'Domande frequenti',
    },
    richiesta: {
      // form di richiesta disponibilità (AvailabilityForm); il titolo è cta.richiediDisponibilita
      intro:
        'Scegliete date e camera: vi rispondiamo via email con disponibilità e prezzo. La richiesta non è una prenotazione.',
      nome: 'Nome e cognome',
      email: 'Email',
      arrivo: 'Arrivo',
      partenza: 'Partenza',
      ospiti: 'Ospiti',
      camera: 'Camera',
      scegliCamera: 'Scegliete una camera', // prima opzione vuota, quando la camera non è preselezionata
      soggiornoMinimo: 'Soggiorno minimo: {bassa} notti, {alta} in alta stagione.', // valori da regole.soggiornoMinimo
      invia: 'Invia la richiesta',
      errori: {
        obbligatorio: 'Campo obbligatorio.',
        email: 'Inserite un indirizzo email valido.',
        arrivoPassato: 'La data di arrivo non può essere nel passato.',
        partenzaPrimaArrivo: "La partenza deve essere dopo l'arrivo.",
        chiuso:
          "In queste date l'hotel è chiuso: le stagioni di apertura sono in fondo alla pagina.",
        soggiornoMinimo: {
          one: 'In questo periodo il soggiorno minimo è di {numero} notte.',
          other: 'In questo periodo il soggiorno minimo è di {numero} notti.',
        },
        troppiOspiti: {
          one: 'Questa camera ospita al massimo {numero} persona.',
          other: 'Questa camera ospita al massimo {numero} persone.',
        },
      },
      esito: {
        titolo: 'Grazie, {nome}!',
        notti: { one: '{numero} notte', other: '{numero} notti' },
        // {prezzo} già formattato: prezzo della stagione d'arrivo × ospiti × notti
        preventivo: 'Preventivo indicativo: {prezzo}, colazione inclusa.',
        demo: 'Sito dimostrativo: la richiesta non viene inviata davvero.',
      },
      placeholders: {
        nome: 'Es. Mario Rossi',
        email: 'nome@esempio.it',
      },
    },
    notFound: {
      titolo: 'Pagina non trovata',
      testo: "L'indirizzo che hai cercato non esiste o è stato spostato.",
      cta: 'Torna alla home',
    },
    regole: {
      checkIn: 'Check-in',
      checkOut: 'Check-out',
      reception: 'Reception',
    },
    footer: {
      orari: 'Stagioni e orari',
      contatti: 'Contatti',
      stagioneInvernale: 'Stagione invernale',
      stagioneEstiva: 'Stagione estiva',
      notaDemo:
        "Progetto dimostrativo: l'Hotel Rienzbogen, i prezzi e le persone sono inventati. Le immagini sono generate con AI.",
      sviluppatoDa: 'Sito sviluppato da',
      codiceGithub: 'codice su GitHub',
    },
    chat: {
      apri: "Chatta con l'assistente",
      titolo: 'Assistente Rienzbogen',
      sottotitolo: "Risposte generate dall'AI",
      chiudi: 'Chiudi la chat',
      segnaposto: 'Scrivi una domanda…',
      invia: 'Invia',
      benvenuto:
        "Buongiorno, sono l'assistente dell'Hotel Rienzbogen. Posso rispondere a domande su camere, prezzi, servizi, orari e su come arrivare. Cosa desidera sapere?",
      errore:
        'Mi scusi, non ho capito la domanda. Provi a riformularla, per esempio: «Quanto costa una camera?» o «A che ora è il check-in?». Per richieste particolari scriva alla reception.',
      errori: {
        temporaneo: 'Al momento non riesco a rispondere. Riprovi tra qualche istante.',
        permanente:
          "L'assistente non è disponibile in questo momento. Per informazioni scriva alla reception o usi il modulo di richiesta nella pagina Contatti.",
        moderazione:
          "Non posso rispondere a questo messaggio. Provi a riformulare la domanda sull'hotel.",
        limite:
          'Ha fatto molte domande in poco tempo. Riprovi tra qualche minuto oppure usi il modulo di richiesta nella pagina Contatti.',
      },
    },
  },

  de: {
    nav: {
      home: 'Startseite',
      camere: 'Zimmer',
      servizi: 'Leistungen',
      contatti: 'Kontakt',
      about: 'Unsere Geschichte',
    },
    header: {
      apriMenu: 'Menü öffnen',
      chiudiMenu: 'Menü schließen',
      cambiaLingua: 'Sprache wechseln',
    },
    home: {
      titolo: 'Hotel Rienzbogen  Olang, Pustertal',
      sottotitolo:
        'Zirbenholz, Frühstück vom Bauernhof und der Kronplatz nur zwei Kilometer entfernt.',
      heroAlt: 'Außenansicht des Hotel Rienzbogen in Olang, umgeben von den Bergen des Pustertals',
      famiglia: {
        titolo: 'Ein Familienbetrieb',
        testo:
          'Das Rienzbogen hat {camere} Zimmer und wird von {titolari} geführt, der zweiten Generation der Familie.',
      },
    },
    cta: {
      richiediDisponibilita: 'Verfügbarkeit anfragen',
      scopriCamere: 'Zimmer entdecken',
      dettagli: 'Details',
      tuttiServizi: 'Alle Leistungen',
    },
    camere: {
      titolo: 'Unsere Zimmer',
      selezionaOspiti: 'Anzahl der Gäste auswählen',
      tutte: 'Alle',
      mostra: '{nome} anzeigen',
      tipologie: { one: '{numero} Zimmertyp', other: '{numero} Zimmertypen' },
      daPrezzo: 'ab {prezzo} pro Person',
      ospitiMetri: {
        one: '{numero} Gast · {mq} m²',
        other: '{numero} Gäste · {mq} m²',
      },
      nessunRisultato: 'Kein Zimmer für {ospiti} Gäste. Schreiben Sie uns: Wir finden eine Lösung.',
      nonTrovata: 'Zimmer nicht gefunden',
      fotoDi: 'Foto {numero} von {totale}',
      inCamera: 'Ausstattung',
      prezzi: 'Preise',
      stagioni: { bassa: 'Nebensaison', alta: 'Hochsaison' },
      stagioneInCorso: 'Aktuell',
      prezziInfo:
        'Preise pro Person und Nacht, Frühstück mit Produkten von den Höfen inklusive. Halbpension: +{prezzo}.',
      cancellazione: {
        one: 'Kostenlose Stornierung bis {numero} Tag vor der Anreise.',
        other: 'Kostenlose Stornierung bis {numero} Tage vor der Anreise.',
      },
    },
    servizi: {
      titolo: 'Sorgfältige Leistungen für Ihre Erholung',
      intro:
        'Tagsüber auf der Piste oder auf dem Wanderweg, abends Sauna und Südtiroler Küche. Skibushaltestelle in {skibus} m, Lifte in {impianti} km.',
      orario: 'Öffnungszeiten',
      costo: 'Preis',
      altri: 'Weitere Leistungen',
    },
    about: {
      intro:
        'Von der kleinen Pension am Rienzbogen zum Hotel von heute, immer in den Händen derselben Familie.',
    },
    contatti: {
      intro:
        'Für Fragen, besondere Wünsche oder eine Buchung schreiben Sie uns oder rufen Sie uns an.',
      indirizzo: 'Adresse',
      telefono: 'Telefon',
      email: 'E-Mail',
      comeArrivare: 'Anreise',
      mappa: 'Karte von {comune}',
      faq: 'Häufige Fragen',
    },
    richiesta: {
      intro:
        'Wählen Sie Reisedaten und Zimmer: Wir antworten Ihnen per E-Mail mit Verfügbarkeit und Preis. Die Anfrage ist keine Buchung.',
      nome: 'Vor- und Nachname',
      email: 'E-Mail',
      arrivo: 'Anreise',
      partenza: 'Abreise',
      ospiti: 'Gäste',
      camera: 'Zimmer',
      scegliCamera: 'Bitte wählen Sie ein Zimmer',
      soggiornoMinimo: 'Mindestaufenthalt: {bassa} Nächte, in der Hochsaison {alta}.',
      invia: 'Anfrage senden',
      errori: {
        obbligatorio: 'Pflichtfeld.',
        email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
        arrivoPassato: 'Das Anreisedatum darf nicht in der Vergangenheit liegen.',
        partenzaPrimaArrivo: 'Die Abreise muss nach der Anreise liegen.',
        chiuso:
          'In diesem Zeitraum ist das Hotel geschlossen: Die Saisonzeiten finden Sie unten auf der Seite.',
        soggiornoMinimo: {
          one: 'In diesem Zeitraum beträgt der Mindestaufenthalt {numero} Nacht.',
          other: 'In diesem Zeitraum beträgt der Mindestaufenthalt {numero} Nächte.',
        },
        troppiOspiti: {
          one: 'Dieses Zimmer ist für höchstens {numero} Person.',
          other: 'Dieses Zimmer ist für höchstens {numero} Personen.',
        },
      },
      esito: {
        titolo: 'Danke, {nome}!',
        notti: { one: '{numero} Nacht', other: '{numero} Nächte' },
        preventivo: 'Unverbindlicher Richtpreis: {prezzo}, Frühstück inklusive.',
        demo: 'Demo-Website: Die Anfrage wird nicht wirklich gesendet.',
      },
      placeholders: {
        nome: 'z. B. Max Mustermann',
        email: 'name@beispiel.de',
      },
    },
    notFound: {
      titolo: 'Seite nicht gefunden',
      testo: 'Die gesuchte Adresse existiert nicht oder wurde verschoben.',
      cta: 'Zurück zur Startseite',
    },
    regole: {
      checkIn: 'Check-in',
      checkOut: 'Check-out',
      reception: 'Rezeption',
    },
    footer: {
      orari: 'Saisonen und Zeiten',
      contatti: 'Kontakt',
      stagioneInvernale: 'Wintersaison',
      stagioneEstiva: 'Sommersaison',
      notaDemo:
        'Demo-Projekt: Das Hotel Rienzbogen, die Preise und die Personen sind frei erfunden. Die Bilder wurden mit KI erstellt.',
      sviluppatoDa: 'Website entwickelt von',
      codiceGithub: 'Code auf GitHub',
    },
    chat: {
      apri: 'Mit dem Assistenten chatten',
      titolo: 'Assistent Rienzbogen',
      sottotitolo: 'KI-generierte Antworten',
      chiudi: 'Chat schließen',
      segnaposto: 'Ihre Frage…',
      invia: 'Senden',
      benvenuto:
        'Grüß Gott, ich bin der digitale Assistent des Hotel Rienzbogen. Ich beantworte gerne Ihre Fragen zu Zimmern, Preisen, Leistungen, Zeiten und Anreise. Was möchten Sie wissen?',
      errore:
        'Entschuldigung, das habe ich leider nicht verstanden. Formulieren Sie Ihre Frage bitte anders, zum Beispiel: „Was kostet ein Zimmer?“ oder „Wann ist Check-in?“. Für besondere Anliegen schreiben Sie bitte der Rezeption.',
      errori: {
        temporaneo:
          'Im Moment kann ich leider nicht antworten. Bitte versuchen Sie es gleich noch einmal.',
        permanente:
          'Der Assistent ist derzeit nicht verfügbar. Für Auskünfte schreiben Sie bitte der Rezeption oder nutzen Sie das Anfrageformular auf der Kontaktseite.',
        moderazione:
          'Auf diese Nachricht kann ich leider nicht antworten. Bitte formulieren Sie Ihre Frage zum Hotel anders.',
        limite:
          'Sie haben in kurzer Zeit viele Fragen gestellt. Bitte versuchen Sie es in einigen Minuten erneut oder nutzen Sie das Anfrageformular auf der Kontaktseite.',
      },
    },
  },

  en: {
    nav: {
      home: 'Home',
      camere: 'Rooms',
      servizi: 'Services',
      contatti: 'Contact',
      about: 'Our story',
    },
    header: {
      apriMenu: 'Open menu',
      chiudiMenu: 'Close menu',
      cambiaLingua: 'Change language',
    },
    home: {
      titolo: 'Hotel Rienzbogen  Olang, Puster Valley',
      sottotitolo: 'Swiss stone pine, farmhouse breakfasts and Kronplatz just two kilometres away.',
      heroAlt:
        'Exterior view of Hotel Rienzbogen in Olang, surrounded by the mountains of the Puster Valley',
      famiglia: {
        titolo: 'A family-run hotel',
        testo:
          'Rienzbogen has {camere} rooms and is run by {titolari}, the second generation of the family.',
      },
    },
    cta: {
      richiediDisponibilita: 'Request availability',
      scopriCamere: 'Discover the rooms',
      dettagli: 'Details',
      tuttiServizi: 'All services',
    },
    camere: {
      titolo: 'Our rooms',
      selezionaOspiti: 'Select number of guests',
      tutte: 'All',
      mostra: 'Show {nome}',
      tipologie: { one: '{numero} room type', other: '{numero} room types' },
      daPrezzo: 'from {prezzo} per person',
      ospitiMetri: {
        one: '{numero} guest · {mq} m²',
        other: '{numero} guests · {mq} m²',
      },
      nessunRisultato: 'No room for {ospiti} guests. Write to us and we will find a solution.',
      nonTrovata: 'Room not found',
      fotoDi: 'Photo {numero} of {totale}',
      inCamera: 'In the room',
      prezzi: 'Prices',
      stagioni: { bassa: 'Low season', alta: 'High season' },
      stagioneInCorso: 'Current',
      prezziInfo:
        'Prices per person per night, farmhouse breakfast included. Half board: +{prezzo}.',
      cancellazione: {
        one: 'Free cancellation up to {numero} day before arrival.',
        other: 'Free cancellation up to {numero} days before arrival.',
      },
    },
    servizi: {
      titolo: 'Quality services, crafted for you to unwind',
      intro:
        'Slopes or trails by day, sauna and South Tyrolean cooking in the evening. Ski bus stop {skibus} m away, lifts {impianti} km away.',
      orario: 'Opening hours',
      costo: 'Price',
      altri: 'More services',
    },
    about: {
      intro:
        'From a small guesthouse on the bend of the River Rienz to the hotel of today, always run by the same family.',
    },
    contatti: {
      intro: 'For questions, special requests or a booking, write to us or give us a call.',
      indirizzo: 'Address',
      telefono: 'Phone',
      email: 'Email',
      comeArrivare: 'Getting here',
      mappa: 'Map of {comune}',
      faq: 'Frequently asked questions',
    },
    richiesta: {
      intro:
        'Choose your dates and room: we will reply by email with availability and price. A request is not a booking.',
      nome: 'Full name',
      email: 'Email',
      arrivo: 'Arrival',
      partenza: 'Departure',
      ospiti: 'Guests',
      camera: 'Room',
      scegliCamera: 'Choose a room',
      soggiornoMinimo: 'Minimum stay: {bassa} nights, {alta} in high season.',
      invia: 'Send request',
      errori: {
        obbligatorio: 'This field is required.',
        email: 'Please enter a valid email address.',
        arrivoPassato: 'The arrival date cannot be in the past.',
        partenzaPrimaArrivo: 'Departure must be after arrival.',
        chiuso: 'The hotel is closed on these dates: see our seasons at the bottom of the page.',
        soggiornoMinimo: {
          one: 'The minimum stay for these dates is {numero} night.',
          other: 'The minimum stay for these dates is {numero} nights.',
        },
        troppiOspiti: {
          one: 'This room sleeps up to {numero} guest.',
          other: 'This room sleeps up to {numero} guests.',
        },
      },
      esito: {
        titolo: 'Thank you, {nome}!',
        notti: { one: '{numero} night', other: '{numero} nights' },
        preventivo: 'Estimated price: {prezzo}, breakfast included.',
        demo: 'Demo website: your request is not actually sent.',
      },
      placeholders: {
        nome: 'e.g. Jane Doe',
        email: 'name@example.com',
      },
    },
    notFound: {
      titolo: 'Page not found',
      testo: "The address you were looking for doesn't exist or has moved.",
      cta: 'Back to home',
    },
    regole: {
      checkIn: 'Check-in',
      checkOut: 'Check-out',
      reception: 'Reception',
    },
    footer: {
      orari: 'Seasons and times',
      contatti: 'Contact',
      stagioneInvernale: 'Winter season',
      stagioneEstiva: 'Summer season',
      notaDemo:
        'Demo project: Hotel Rienzbogen, its prices and the people mentioned are fictional. Images are AI-generated.',
      sviluppatoDa: 'Website developed by',
      codiceGithub: 'code on GitHub',
    },
    chat: {
      apri: 'Chat with the assistant',
      titolo: 'Rienzbogen Assistant',
      sottotitolo: 'AI-generated answers',
      chiudi: 'Close the chat',
      segnaposto: 'Type a question…',
      invia: 'Send',
      benvenuto:
        "Hello, I'm the Hotel Rienzbogen assistant. I can answer questions about rooms, prices, services, opening times and how to get here. What would you like to know?",
      errore:
        'Sorry, I didn\'t understand the question. Try rephrasing it, for example: "How much is a room?" or "What time is check-in?". For special requests, please write to reception.',
      errori: {
        temporaneo: "I can't answer right now. Please try again in a moment.",
        permanente:
          'The assistant is currently unavailable. For information, please write to reception or use the request form on the Contacts page.',
        moderazione:
          "I can't reply to that message. Please try rephrasing your question about the hotel.",
        limite:
          "You've asked a lot of questions in a short time. Please try again in a few minutes or use the request form on the Contacts page.",
      },
    },
  },
};
