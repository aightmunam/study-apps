/* Base content and schema. More items come from data/*.js, which push into these arrays.
   All items are original, A1 level. Each German text has an English line (hidden by default, shown as a hint). */
window.A1DATA = {
  cards: [
    { id: 'p1', deck: 'phrases', de: 'Wo wohnen Sie?', en: 'Where do you live?', teil: 'Sprechen Teil 2' },
    { id: 'p2', deck: 'phrases', de: 'Können Sie das bitte buchstabieren?', en: 'Can you spell that, please?', teil: 'Sprechen Teil 1' },
    { id: 'p3', deck: 'phrases', de: 'Ich hätte gern ein Kilo Äpfel.', en: 'I would like a kilo of apples.', teil: 'Sprechen Teil 3' },
    { id: 'p4', deck: 'phrases', de: 'Wie viel kostet das?', en: 'How much does that cost?', teil: 'Hören Teil 1' },
    { id: 'w1', deck: 'words', de: 'der Bahnhof', pl: 'die Bahnhöfe', en: 'the train station', ex: 'Ich warte am Bahnhof.', exEn: 'I am waiting at the station.', teil: 'Hören Teil 2' },
    { id: 'w2', deck: 'words', de: 'die Rechnung', pl: 'die Rechnungen', en: 'the bill', ex: 'Die Rechnung, bitte.', exEn: 'The bill, please.', teil: 'Sprechen Teil 3' },
    { id: 'w3', deck: 'words', de: 'geöffnet', en: 'open (shop, office)', ex: 'Die Post ist bis 18 Uhr geöffnet.', exEn: 'The post office is open until 6 pm.', teil: 'Lesen Teil 3' }
  ],

  hoeren: {
    1: [
      { id: 'h1a', q: 'Wann fährt der Bus nach Potsdam?', qEn: 'When does the bus to Potsdam leave?',
        lines: [['Frau', 'Entschuldigung, wann fährt der nächste Bus nach Potsdam?'], ['Mann', 'Um Viertel nach zehn. Der Bus um zehn ist schon weg.'], ['Frau', 'Viertel nach zehn? Danke!']],
        en: 'Woman: Excuse me, when does the next bus to Potsdam leave? Man: At a quarter past ten. The ten o\'clock bus has already gone. Woman: A quarter past ten? Thanks!',
        key: 'Viertel nach zehn', o: ['10.00 Uhr', '10.15 Uhr', '10.45 Uhr'], c: 1 },
      { id: 'h1b', q: 'Was kauft der Mann?', qEn: 'What does the man buy?',
        lines: [['Frau', 'Guten Tag, was möchten Sie?'], ['Mann', 'Ich hätte gern zwei Brötchen und ein Stück Käsekuchen.'], ['Frau', 'Käsekuchen haben wir leider nicht mehr. Wir haben noch Apfelkuchen.'], ['Mann', 'Gut, dann nehme ich Apfelkuchen.']],
        en: 'Woman: Hello, what would you like? Man: I would like two bread rolls and a piece of cheesecake. Woman: Sorry, the cheesecake is sold out. We still have apple cake. Man: Fine, then I will take apple cake.',
        key: 'dann nehme ich Apfelkuchen', o: ['Brötchen und Käsekuchen', 'Brot und Apfelkuchen', 'Brötchen und Apfelkuchen'], c: 2 }
    ],
    2: [
      { id: 'h2a', s: 'Der Zug nach Hamburg fährt von Gleis fünf.', sEn: 'The train to Hamburg leaves from platform five.',
        lines: [['Ansage', 'Liebe Fahrgäste, der Zug nach Hamburg kommt heute zwanzig Minuten später. Er fährt von Gleis sieben, nicht von Gleis fünf.']],
        en: 'Dear passengers, the train to Hamburg is twenty minutes late today. It leaves from platform seven, not from platform five.',
        key: 'Gleis sieben', c: false },
      { id: 'h2b', s: 'Der Supermarkt ist heute bis 18 Uhr geöffnet.', sEn: 'The supermarket is open until 6 pm today.',
        lines: [['Ansage', 'Liebe Kundinnen und Kunden, unser Supermarkt schließt heute schon um achtzehn Uhr. Morgen sind wir wieder ab acht Uhr für Sie da.']],
        en: 'Dear customers, our supermarket closes early today, at six pm. Tomorrow we are here for you again from eight am.',
        key: 'schließt heute schon um achtzehn Uhr', c: true }
    ],
    3: [
      { id: 'h3a', q: 'Wo treffen sich Jana und Paul?', qEn: 'Where do Jana and Paul meet?',
        lines: [['Paul', 'Hallo Jana, hier ist Paul. Wir treffen uns morgen nicht im Café, sondern vor dem Kino. Um sieben Uhr. Bis morgen!']],
        en: 'Hello Jana, this is Paul. Tomorrow we are not meeting in the café, but in front of the cinema. At seven. See you tomorrow!',
        key: 'vor dem Kino', o: ['im Café', 'vor dem Kino', 'am Bahnhof'], c: 1 },
      { id: 'h3b', q: 'Wann soll Herr Demir kommen?', qEn: 'When should Mr Demir come?',
        lines: [['Praxis', 'Guten Tag, Herr Demir, hier ist die Praxis Doktor Wolf. Ihr Termin am Dienstag geht leider nicht. Können Sie am Donnerstag um neun Uhr kommen? Bitte rufen Sie uns zurück.']],
        en: 'Hello Mr Demir, this is Dr Wolf\'s practice. Sorry, your appointment on Tuesday does not work. Can you come on Thursday at nine? Please call us back.',
        key: 'am Donnerstag um neun Uhr', o: ['am Dienstag', 'am Mittwoch', 'am Donnerstag'], c: 2 }
    ]
  },

  lesen: {
    1: [
      { id: 'l1', kind: 'email', from: 'Lena', subject: 'Umzug am Samstag',
        text: 'Lieber Tom,\nich habe eine neue Wohnung! Am Samstag ziehe ich um. Kannst du mir helfen? Wir fangen um neun Uhr an. Die neue Adresse ist Bergstraße 4, im zweiten Stock. Es gibt leider keinen Aufzug. Mittags gibt es Pizza für alle.\nViele Grüße\nLena',
        en: 'Dear Tom, I have a new flat! On Saturday I am moving. Can you help me? We start at nine. The new address is Bergstraße 4, on the second floor. Sadly there is no lift. At noon there is pizza for everyone. Best wishes, Lena',
        items: [
          { id: 'l1a', s: 'Lena zieht am Samstag um.', sEn: 'Lena moves on Saturday.', key: 'Am Samstag ziehe ich um', c: true },
          { id: 'l1b', s: 'Im neuen Haus gibt es einen Aufzug.', sEn: 'The new building has a lift.', key: 'keinen Aufzug', c: false },
          { id: 'l1c', s: 'Die neue Wohnung ist im ersten Stock.', sEn: 'The new flat is on the first floor.', key: 'im zweiten Stock', c: false },
          { id: 'l1d', s: 'Die Arbeit beginnt am Nachmittag.', sEn: 'The work starts in the afternoon.', key: 'um neun Uhr', c: false },
          { id: 'l1e', s: 'Zum Mittagessen gibt es Pizza.', sEn: 'There is pizza for lunch.', key: 'Mittags gibt es Pizza', c: true }
        ] }
    ],
    2: [
      { id: 'l2a', s: 'Sie möchten am Wochenende schwimmen gehen.', sEn: 'You want to go swimming at the weekend.',
        ads: [
          { t: 'Hallenbad Mitte', b: 'Montag bis Freitag 7 bis 21 Uhr. Am Wochenende geschlossen.', en: 'Indoor pool Mitte. Monday to Friday 7 am to 9 pm. Closed at the weekend.' },
          { t: 'Freibad am See', b: 'Samstag und Sonntag 9 bis 19 Uhr geöffnet. Eintritt: 4 Euro.', en: 'Outdoor pool by the lake. Open Saturday and Sunday 9 am to 7 pm. Entry: 4 euros.' }
        ], key: 'Samstag und Sonntag', c: 1 },
      { id: 'l2b', s: 'Sie suchen ein Fahrrad. Es soll nicht viel kosten.', sEn: 'You are looking for a bike. It should not cost much.',
        ads: [
          { t: 'Flohmarkt am Sonntag', b: 'Gebrauchte Fahrräder, Kleidung und Bücher. Alles sehr billig!', en: 'Flea market on Sunday. Used bikes, clothes and books. Everything is very cheap!' },
          { t: 'Fahrradladen Meyer', b: 'Neue Fahrräder ab 450 Euro. Reparatur in 24 Stunden.', en: 'Meyer bike shop. New bikes from 450 euros. Repairs in 24 hours.' }
        ], key: 'Alles sehr billig', c: 0 }
    ],
    3: [
      { id: 'l3a', where: 'An der Tür einer Arztpraxis', whereEn: 'On the door of a doctor\'s practice',
        sign: 'Praxis Dr. Becker\nSprechstunde: Mo, Di, Do, Fr 8 bis 12 Uhr\nMittwoch geschlossen',
        signEn: 'Dr Becker\'s practice. Consultation hours: Mon, Tue, Thu, Fri 8 am to 12 noon. Closed on Wednesday.',
        s: 'Sie können am Mittwochvormittag zum Arzt gehen.', sEn: 'You can go to the doctor on Wednesday morning.', key: 'Mittwoch geschlossen', c: false },
      { id: 'l3b', where: 'Im Museum', whereEn: 'In the museum',
        sign: 'Am ersten Sonntag im Monat ist der Eintritt frei.',
        signEn: 'On the first Sunday of the month, entry is free.',
        s: 'Am ersten Sonntag im Monat müssen Sie nichts bezahlen.', sEn: 'On the first Sunday of the month you do not have to pay.', key: 'Eintritt frei', c: true }
    ]
  },

  schreiben: {
    forms: [{
      id: 's1', title: 'Anmeldung Schwimmkurs',
      situation: 'Herr Karim Haddad möchte seinen Sohn Omar für einen Schwimmkurs anmelden. Omar ist acht Jahre alt. Die Familie wohnt in der Gartenstraße 15 in 10115 Berlin. Omar hat am Samstag Zeit. Herr Haddad bezahlt bar.',
      situationEn: 'Mr Karim Haddad wants to sign up his son Omar for a swimming course. Omar is eight years old. The family lives at Gartenstraße 15 in 10115 Berlin. Omar is free on Saturday. Mr Haddad pays in cash.',
      fields: [
        { label: 'Name des Kindes', given: 'Omar Haddad' },
        { label: 'Alter', ok: ['8', 'acht', '8 jahre', 'acht jahre'], en: 'Age' },
        { label: 'Name des Vaters / der Mutter', given: 'Karim Haddad' },
        { label: 'Straße, Hausnummer', ok: ['gartenstraße 15', 'gartenstrasse 15', 'gartenstr. 15'], en: 'Street, house number' },
        { label: 'PLZ, Wohnort', ok: ['10115 berlin'], en: 'Postcode, town' },
        { label: 'Kurstag', choice: ['Mittwoch', 'Samstag'], ok: ['samstag'], en: 'Course day' },
        { label: 'Zahlungsweise', choice: ['bar', 'Überweisung'], ok: ['bar'], en: 'Payment' }
      ]
    }],
    messages: [
      { id: 's2a', type: 'late', task: 'Sie sind krank und können morgen nicht zum Deutschkurs kommen. Schreiben Sie Ihrer Lehrerin, Frau Klein.',
        taskEn: 'You are ill and cannot come to the German course tomorrow. Write to your teacher, Ms Klein.',
        points: [
          { de: 'Warum kommen Sie nicht?', en: 'Why you are not coming', kw: ['krank', 'fieber', 'kopfschmerzen', 'erkältet', 'arzt'] },
          { de: 'Hausaufgaben?', en: 'Ask about the homework', kw: ['hausaufgabe'] },
          { de: 'Wann kommen Sie wieder?', en: 'When you come back', kw: ['montag', 'dienstag', 'mittwoch', 'donnerstag', 'freitag', 'nächste woche', 'ich wieder', 'wieder da', 'wieder zum'] }
        ],
        model: 'Liebe Frau Klein,\nich bin krank und kann morgen leider nicht zum Kurs kommen. Ich habe Fieber. Was sind die Hausaufgaben? Können Sie mir bitte eine E-Mail schreiben? Am Montag komme ich wieder.\nViele Grüße\n[Ihr Name]',
        modelEn: 'Dear Ms Klein, I am ill and sadly cannot come to the course tomorrow. I have a fever. What is the homework? Can you please send me an email? I will be back on Monday. Best wishes, [your name]' },
      { id: 's2b', type: 'reply', task: 'Ihr Freund Jonas hat am Samstag Geburtstag und lädt Sie ein. Schreiben Sie ihm eine Nachricht.',
        taskEn: 'Your friend Jonas has his birthday on Saturday and invites you. Write him a message.',
        points: [
          { de: 'Danke für die Einladung', en: 'Thank him for the invitation', kw: ['danke', 'einladung'] },
          { de: 'Sie kommen später', en: 'Say you will come later', kw: ['später', 'um 18', 'um 19', 'um 20', 'erst um'] },
          { de: 'Was bringen Sie mit?', en: 'Say what you will bring', kw: ['bringe', 'mitbringen', 'kuchen', 'salat', 'wein', 'saft', 'geschenk'] }
        ],
        model: 'Lieber Jonas,\nvielen Dank für die Einladung! Ich komme gern, aber ich arbeite am Samstag bis 17 Uhr. Ich komme also später, um 18 Uhr. Ich bringe einen Kuchen mit.\nBis Samstag!\n[Ihr Name]',
        modelEn: 'Dear Jonas, thanks a lot for the invitation! I am happy to come, but I work until 5 pm on Saturday. So I will come later, at 6 pm. I will bring a cake. See you on Saturday! [your name]' }
    ]
  },

  sprechen: {
    1: [],
    2: [
      { id: 'sp2a', thema: 'Essen und Trinken', wort: 'Kaffee', q: 'Trinken Sie gern Kaffee?', a: 'Ja, ich trinke jeden Morgen Kaffee.', qEn: 'Do you like drinking coffee?', aEn: 'Yes, I drink coffee every morning.' },
      { id: 'sp2b', thema: 'Wohnen', wort: 'Küche', q: 'Wie groß ist Ihre Küche?', a: 'Meine Küche ist klein, aber hell.', qEn: 'How big is your kitchen?', aEn: 'My kitchen is small, but bright.' },
      { id: 'sp2c', thema: 'Freizeit', wort: 'Kino', q: 'Gehen Sie oft ins Kino?', a: 'Nein, ich gehe nur selten ins Kino.', qEn: 'Do you often go to the cinema?', aEn: 'No, I only rarely go to the cinema.' }
    ],
    3: [
      { id: 'sp3a', icon: '☂️', wort: 'Regenschirm', req: 'Kann ich bitte Ihren Regenschirm haben?', re: 'Ja, natürlich. Hier, bitte.', reqEn: 'Can I have your umbrella, please?', reEn: 'Yes, of course. Here you are.' },
      { id: 'sp3b', icon: '🪟', wort: 'Fenster', req: 'Machen Sie bitte das Fenster auf.', re: 'Nein, das geht leider nicht. Mir ist kalt.', reqEn: 'Please open the window.', reEn: 'No, sorry, I cannot. I am cold.' },
      { id: 'sp3c', icon: '🧂', wort: 'Salz', req: 'Geben Sie mir bitte das Salz.', re: 'Gern. Hier, bitte.', reqEn: 'Please pass me the salt.', reEn: 'Sure. Here you are.' }
    ]
  }
};
