/* schreiben: Schreiben Teil 1 forms and Teil 2 messages. */
(function (A1DATA) {
  /* Accepted spellings. The first entry is the answer the app shows. */
  const MON = ['januar', 'februar', 'märz', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'dezember'];
  const dt = s => {
    const [d, m, y] = s.split('.');
    const di = String(+d), mi = String(+m), mon = MON[+m - 1];
    const out = y
      ? [d + '.' + m + '.' + y, di + '.' + mi + '.' + y, d + '.' + m + '.' + y.slice(2), di + '.' + mi + '.' + y.slice(2),
        di + '. ' + mon + ' ' + y, d + '. ' + mon + ' ' + y, di + ' ' + mon + ' ' + y, d + '/' + m + '/' + y]
      : [d + '.' + m + '.', d + '.' + m, di + '.' + mi + '.', di + '.' + mi, di + '. ' + mon, d + '. ' + mon, di + ' ' + mon];
    return [...new Set(out)];
  };
  const tel = s => [...new Set([s, s.replace(/ /g, ''), s.replace(/ /g, '/'), s.replace(/ /g, '-'), s.replace(/ /g, ' / ')])];
  const zeit = s => {
    const [h, m] = s.split(':');
    const out = [s, s + ' uhr', h + '.' + m, h + '.' + m + ' uhr', h + ' uhr ' + m];
    if (m === '00') out.push(h + ' uhr', h);
    return out.concat(out.map(x => 'um ' + x));
  };
  const str = s => {
    const l = s.toLowerCase();
    return [...new Set([l, l.replace('ß', 'ss'), l.replace('straße', 'str.'), l.replace('straße', 'str')])];
  };

  A1DATA.schreiben.forms.push(
    {
      id: 's1-01', title: 'Anmeldung Deutschkurs',
      situation: 'Olga Petrova kommt aus der Ukraine. Sie ist am 14.06.1991 in Kiew geboren. Sie wohnt jetzt in der Lindenstraße 8 in 04109 Leipzig. Sie lernt seit sechs Monaten Deutsch. Sie arbeitet am Tag und möchte einen Kurs am Abend machen.',
      situationEn: 'Olga Petrova comes from Ukraine. She was born on 14.06.1991 in Kyiv. She now lives at Lindenstraße 8 in 04109 Leipzig. She has been learning German for six months. She works during the day and wants to take a course in the evening.',
      fields: [
        { label: 'Familienname', given: 'Petrova' },
        { label: 'Vorname', given: 'Olga' },
        { label: 'Geburtsdatum', ok: dt('14.06.1991'), en: 'Date of birth' },
        { label: 'Geburtsort', ok: ['kiew', 'kyjiw', 'kiev', 'kyiv'], en: 'Place of birth' },
        { label: 'Straße, Hausnummer', given: 'Lindenstraße 8' },
        { label: 'PLZ', ok: ['04109'], en: 'Postcode' },
        { label: 'Wohnort', given: 'Leipzig' },
        { label: 'Deutsch gelernt: wie lange?', ok: ['6 monaten', 'sechs monaten', '6 monate', 'sechs monate', 'seit 6 monaten', 'seit sechs monaten', 'einem halben jahr', 'ein halbes jahr'], en: 'Learning German for (how long)' },
        { label: 'Kurszeit', choice: ['Vormittag', 'Nachmittag', 'Abend'], ok: ['abend'], en: 'Course time' }
      ]
    },
    {
      id: 's1-02', title: 'Reisebüro Sonnenschein: Buchung',
      situation: 'Fatima Benali möchte im Sommer mit ihrer Familie nach Spanien fliegen. Sie fliegt mit ihrem Mann und ihren zwei Kindern. Der Hinflug ist am 02.08. und der Rückflug am 16.08. Frau Benali bezahlt mit Kreditkarte. Ihre Telefonnummer ist 06221 384512.',
      situationEn: 'Fatima Benali wants to fly to Spain with her family in the summer. She flies with her husband and her two children. The outward flight is on 02.08. and the return flight on 16.08. Ms Benali pays by credit card. Her phone number is 06221 384512.',
      fields: [
        { label: 'Familienname', given: 'Benali' },
        { label: 'Vorname', given: 'Fatima' },
        { label: 'Adresse', given: 'Bergstraße 21, 69117 Heidelberg' },
        { label: 'Anzahl der Personen', ok: ['4', 'vier'], en: 'Number of persons' },
        { label: 'davon Kinder', ok: ['2', 'zwei'], en: 'of which children' },
        { label: 'Hinflug (Datum)', ok: dt('02.08.'), en: 'Outward flight (date)' },
        { label: 'Rückflug (Datum)', given: '16.08.' },
        { label: 'Telefon', ok: tel('06221 384512'), en: 'Phone' },
        { label: 'Zahlungsweise', choice: ['bar', 'Überweisung', 'Kreditkarte'], ok: ['kreditkarte'], en: 'Method of payment' }
      ]
    },
    {
      id: 's1-03', title: 'Praxis Dr. Weber: Patientenanmeldung',
      situation: 'Kofi Mensah wohnt seit Januar in Köln. Er geht heute zum ersten Mal zu Dr. Weber. Er ist am 03.11.1990 geboren und bei der AOK versichert. Seit drei Tagen hat er starke Kopfschmerzen. Seine Handynummer ist 0176 52309184.',
      situationEn: 'Kofi Mensah has lived in Cologne since January. Today he goes to Dr Weber for the first time. He was born on 03.11.1990 and is insured with the AOK. He has had a bad headache for three days. His mobile number is 0176 52309184.',
      fields: [
        { label: 'Familienname', given: 'Mensah' },
        { label: 'Vorname', given: 'Kofi' },
        { label: 'Geburtsdatum', ok: dt('03.11.1990'), en: 'Date of birth' },
        { label: 'Telefon', ok: tel('0176 52309184'), en: 'Phone' },
        { label: 'Krankenkasse', choice: ['AOK', 'TK', 'Barmer'], ok: ['aok'], en: 'Health insurance' },
        { label: 'Zum ersten Mal in der Praxis?', choice: ['ja', 'nein'], ok: ['ja'], en: 'First time at the practice?' },
        { label: 'Beschwerden', ok: ['kopfschmerzen', 'starke kopfschmerzen', 'kopfweh'], en: 'What is wrong (symptoms)' }
      ]
    },
    {
      id: 's1-04', title: 'SV Altona: Anmeldung Kinderfußball',
      situation: 'Ayşe Demir möchte ihre Tochter Elif im Fußballverein anmelden. Elif ist am 21.09.2016 geboren. Die Familie wohnt in der Schulstraße 12 in 22767 Hamburg. Elif hat nur am Dienstag Zeit. Die Telefonnummer von Frau Demir ist 040 3891276.',
      situationEn: 'Ayşe Demir wants to sign up her daughter Elif at the football club. Elif was born on 21.09.2016. The family lives at Schulstraße 12 in 22767 Hamburg. Elif only has time on Tuesday. Ms Demir\'s phone number is 040 3891276.',
      fields: [
        { label: 'Name des Kindes', given: 'Elif Demir' },
        { label: 'Geburtsdatum', ok: dt('21.09.2016'), en: 'Date of birth' },
        { label: 'Geschlecht', choice: ['männlich', 'weiblich'], ok: ['weiblich'], en: 'Sex' },
        { label: 'Straße, Hausnummer', given: 'Schulstraße 12' },
        { label: 'PLZ', ok: ['22767'], en: 'Postcode' },
        { label: 'Wohnort', given: 'Hamburg' },
        { label: 'Trainingstag', choice: ['Dienstag', 'Donnerstag'], ok: ['dienstag'], en: 'Training day' },
        { label: 'Telefon (Mutter oder Vater)', ok: tel('040 3891276'), en: 'Phone (mother or father)' }
      ]
    },
    {
      id: 's1-05', title: 'Hotel am Marienplatz: Anmeldung',
      situation: 'Wei Zhang ist Ingenieur und wohnt in Shanghai. Er fährt für seine Firma nach München. Er kommt am 10.03. an und bleibt drei Nächte im Hotel. Er reist allein und möchte ein Einzelzimmer.',
      situationEn: 'Wei Zhang is an engineer and lives in Shanghai. He travels to Munich for his company. He arrives on 10.03. and stays three nights in the hotel. He travels alone and wants a single room.',
      fields: [
        { label: 'Familienname', given: 'Zhang' },
        { label: 'Vorname', given: 'Wei' },
        { label: 'Beruf', ok: ['ingenieur'], en: 'Job' },
        { label: 'Wohnort', ok: ['shanghai', 'schanghai'], en: 'Place of residence' },
        { label: 'Anreise (Datum)', ok: dt('10.03.'), en: 'Arrival (date)' },
        { label: 'Anzahl der Nächte', ok: ['3', 'drei', '3 nächte', 'drei nächte'], en: 'Number of nights' },
        { label: 'Zimmer', choice: ['Einzelzimmer', 'Doppelzimmer'], ok: ['einzelzimmer'], en: 'Room' }
      ]
    },
    {
      id: 's1-06', title: 'Stadtbibliothek Bremen: Bibliotheksausweis',
      situation: 'Murat Aksoy studiert in Bremen. Er möchte in der Stadtbibliothek Bücher lesen und braucht einen Ausweis. Er ist am 27.01.2002 in Izmir geboren. Er wohnt in der Hafenstraße 45 in 28195 Bremen. Seine E-Mail-Adresse ist murat.aksoy@example.com.',
      situationEn: 'Murat Aksoy studies in Bremen. He wants to read books at the city library and needs a card. He was born on 27.01.2002 in Izmir. He lives at Hafenstraße 45 in 28195 Bremen. His email address is murat.aksoy@example.com.',
      fields: [
        { label: 'Familienname', given: 'Aksoy' },
        { label: 'Vorname', given: 'Murat' },
        { label: 'Geburtsdatum', ok: dt('27.01.2002'), en: 'Date of birth' },
        { label: 'Geburtsort', ok: ['izmir'], en: 'Place of birth' },
        { label: 'Straße', given: 'Hafenstraße' },
        { label: 'Hausnummer', ok: ['45'], en: 'House number' },
        { label: 'PLZ', ok: ['28195'], en: 'Postcode' },
        { label: 'Wohnort', given: 'Bremen' },
        { label: 'E-Mail', ok: ['murat.aksoy@example.com'], en: 'Email' }
      ]
    },
    {
      id: 's1-07', title: 'Fitnessstudio FitPlus: Mitglied werden',
      situation: 'Anna Schmidt ist 29 Jahre alt und arbeitet als Krankenschwester. Sie möchte ab dem 01.05. ins Fitnessstudio gehen. Sie hat nur am Abend Zeit. Sie bezahlt jeden Monat per Überweisung.',
      situationEn: 'Anna Schmidt is 29 years old and works as a nurse. She wants to go to the gym from 01.05. She only has time in the evening. She pays every month by bank transfer.',
      fields: [
        { label: 'Name', given: 'Anna Schmidt' },
        { label: 'Adresse', given: 'Goethestraße 7, 60311 Frankfurt' },
        { label: 'Alter', ok: ['29', 'neunundzwanzig', '29 jahre', '29 jahre alt'], en: 'Age' },
        { label: 'Beruf', ok: ['krankenschwester', 'pflegerin', 'krankenpflegerin'], en: 'Job' },
        { label: 'Beginn', ok: dt('01.05.').concat(['ab 1. mai', 'ab dem 1. mai', 'ab 01.05.', 'ab dem 01.05.']), en: 'Start date' },
        { label: 'Trainingszeit', choice: ['morgens', 'mittags', 'abends'], ok: ['abends'], en: 'Training time' },
        { label: 'Zahlungsweise', choice: ['bar', 'Überweisung'], ok: ['überweisung'], en: 'Method of payment' }
      ]
    },
    {
      id: 's1-08', title: 'Volkshochschule Nürnberg: Kursanmeldung',
      situation: 'Mehmet Kaya möchte an der Volkshochschule einen Computerkurs machen. Der Kurs beginnt am 15.09. und kostet 85 Euro. Herr Kaya wohnt in der Bahnhofstraße 19 in 90402 Nürnberg. Seine Telefonnummer ist 0911 2275340. Er bezahlt den Kurs bar.',
      situationEn: 'Mehmet Kaya wants to take a computer course at the adult education centre. The course starts on 15.09. and costs 85 euros. Mr Kaya lives at Bahnhofstraße 19 in 90402 Nuremberg. His phone number is 0911 2275340. He pays for the course in cash.',
      fields: [
        { label: 'Familienname', given: 'Kaya' },
        { label: 'Vorname', given: 'Mehmet' },
        { label: 'Kurs', given: 'Computer für Anfänger' },
        { label: 'Kursbeginn', ok: dt('15.09.'), en: 'Course start' },
        { label: 'Preis', ok: ['85 euro', '85', '85 €', '85€', '85,00 euro', '85,00 €'], en: 'Price' },
        { label: 'Straße, Hausnummer', ok: str('Bahnhofstraße 19'), en: 'Street, house number' },
        { label: 'PLZ, Wohnort', given: '90402 Nürnberg' },
        { label: 'Telefon', ok: tel('0911 2275340'), en: 'Phone' },
        { label: 'Zahlungsweise', choice: ['bar', 'Überweisung'], ok: ['bar'], en: 'Method of payment' }
      ]
    },
    {
      id: 's1-09', title: 'Wohnungsbesichtigung: Anmeldung',
      situation: 'Lena Fischer sucht mit ihrem Freund eine Wohnung in Dresden. Sie möchten zusammen in der Wohnung leben. Sie möchten die Wohnung am Samstag um 11 Uhr ansehen. Sie haben keine Kinder, aber eine Katze. Lenas Telefonnummer ist 0351 4418265.',
      situationEn: 'Lena Fischer is looking for a flat in Dresden with her boyfriend. They want to live in the flat together. They want to see the flat on Saturday at 11 o\'clock. They have no children, but a cat. Lena\'s phone number is 0351 4418265.',
      fields: [
        { label: 'Name', given: 'Lena Fischer' },
        { label: 'Telefon', ok: tel('0351 4418265'), en: 'Phone' },
        { label: 'Tag', given: 'Samstag' },
        { label: 'Uhrzeit', ok: zeit('11:00'), en: 'Time' },
        { label: 'Anzahl der Personen', ok: ['2', 'zwei'], en: 'Number of persons' },
        { label: 'davon Kinder', ok: ['0', 'keine', 'null', 'kein', 'keine kinder'], en: 'of which children' },
        { label: 'Haustiere', choice: ['ja', 'nein'], ok: ['ja'], en: 'Pets' }
      ]
    },
    {
      id: 's1-10', title: 'Fahrradverleih Freiburg',
      situation: 'Stefan Becker macht mit seiner Frau und seinem Sohn Urlaub in Freiburg. Sie möchten am Sonntag eine Fahrradtour machen. Sie brauchen drei Fahrräder für einen Tag. Sein Sohn ist neun Jahre alt und braucht ein Kinderfahrrad. Familie Becker wohnt in 30159 Hannover.',
      situationEn: 'Stefan Becker is on holiday in Freiburg with his wife and his son. They want to go on a bike tour on Sunday. They need three bikes for one day. His son is nine years old and needs a child\'s bike. The Becker family lives in 30159 Hanover.',
      fields: [
        { label: 'Name', given: 'Stefan Becker' },
        { label: 'PLZ', ok: ['30159'], en: 'Postcode' },
        { label: 'Wohnort', given: 'Hannover' },
        { label: 'Anzahl der Fahrräder', ok: ['3', 'drei'], en: 'Number of bikes' },
        { label: 'davon Kinderfahrräder', ok: ['1', 'eins', 'ein', 'eines'], en: 'of which children\'s bikes' },
        { label: 'Tag', choice: ['Samstag', 'Sonntag'], ok: ['sonntag'], en: 'Day' },
        { label: 'Wie lange?', choice: ['1 Tag', '2 Tage', '1 Woche'], ok: ['1 tag'], en: 'How long?' }
      ]
    },
    {
      id: 's1-11', title: 'Versicherung: neue Adresse',
      situation: 'Piotr Nowak ist umgezogen. Seine alte Adresse war Kastanienweg 4 in 70173 Stuttgart. Seit dem 01.10. wohnt er in der Neckarstraße 88 in 70190 Stuttgart. Seine neue Telefonnummer ist 0711 6630194.',
      situationEn: 'Piotr Nowak has moved house. His old address was Kastanienweg 4 in 70173 Stuttgart. Since 01.10. he has lived at Neckarstraße 88 in 70190 Stuttgart. His new phone number is 0711 6630194.',
      fields: [
        { label: 'Anrede', choice: ['Frau', 'Herr'], ok: ['herr'], en: 'Title (Ms or Mr)' },
        { label: 'Name', given: 'Piotr Nowak' },
        { label: 'Versicherungsnummer', given: '4471-209' },
        { label: 'Alte Adresse', given: 'Kastanienweg 4, 70173 Stuttgart' },
        { label: 'Neue Straße, Hausnummer', ok: str('Neckarstraße 88'), en: 'New street, house number' },
        { label: 'Neue PLZ', ok: ['70190'], en: 'New postcode' },
        { label: 'Neuer Wohnort', given: 'Stuttgart' },
        { label: 'Neue Adresse ab', ok: dt('01.10.'), en: 'New address from (date)' },
        { label: 'Telefon', ok: tel('0711 6630194'), en: 'Phone' }
      ]
    },
    {
      id: 's1-12', title: 'Beethoven-Schule Bonn: Klassenfahrt',
      situation: 'Die Klasse 6b von der Beethoven-Schule in Bonn macht eine Klassenfahrt an die Nordsee. Die Fahrt beginnt am 12.06. und kostet 120 Euro. Noah Okafor ist in der Klasse 6b. Er isst kein Fleisch. Seine Mutter Grace hat die Handynummer 0151 70328846.',
      situationEn: 'Class 6b of the Beethoven School in Bonn goes on a class trip to the North Sea. The trip starts on 12.06. and costs 120 euros. Noah Okafor is in class 6b. He does not eat meat. His mother Grace has the mobile number 0151 70328846.',
      fields: [
        { label: 'Name des Kindes', given: 'Noah Okafor' },
        { label: 'Klasse', ok: ['6b', '6 b', '6. b'], en: 'Class' },
        { label: 'Name der Mutter / des Vaters', given: 'Grace Okafor' },
        { label: 'Abfahrt (Datum)', ok: dt('12.06.'), en: 'Departure (date)' },
        { label: 'Preis', ok: ['120 euro', '120', '120 €', '120€', '120,00 euro'], en: 'Price' },
        { label: 'Essen', choice: ['mit Fleisch', 'ohne Fleisch'], ok: ['ohne fleisch'], en: 'Food' },
        { label: 'Telefon (Mutter / Vater)', ok: tel('0151 70328846'), en: 'Phone (mother or father)' }
      ]
    },
    {
      id: 's1-13', title: 'Konzertkarten bestellen',
      situation: 'Kemal Arslan möchte Karten für ein Konzert in der Waldbühne in Berlin bestellen. Das Konzert ist am 18.07. um 20 Uhr. Er geht mit drei Freunden. Er möchte die Karten nicht abholen. Sie sollen mit der Post kommen. Er wohnt in der Kantstraße 60 in 10627 Berlin.',
      situationEn: 'Kemal Arslan wants to order tickets for a concert at the Waldbühne in Berlin. The concert is on 18.07. at 8 pm. He goes with three friends. He does not want to pick up the tickets. They should come by post. He lives at Kantstraße 60 in 10627 Berlin.',
      fields: [
        { label: 'Name', given: 'Kemal Arslan' },
        { label: 'Datum', ok: dt('18.07.'), en: 'Date' },
        { label: 'Uhrzeit', ok: zeit('20:00'), en: 'Time' },
        { label: 'Anzahl der Karten', ok: ['4', 'vier'], en: 'Number of tickets' },
        { label: 'Straße, Hausnummer', given: 'Kantstraße 60' },
        { label: 'PLZ', ok: ['10627'], en: 'Postcode' },
        { label: 'Wohnort', given: 'Berlin' },
        { label: 'Karten', choice: ['abholen', 'mit der Post'], ok: ['mit der post'], en: 'Tickets (pick up or by post)' }
      ]
    },
    {
      id: 's1-14', title: 'Paketdienst: neuer Liefertermin',
      situation: 'Maria Rossi war heute nicht zu Hause. Der Paketdienst hat eine Karte in ihren Briefkasten gelegt. Die Paketnummer ist 3381 7204 55. Frau Rossi möchte das Paket am Donnerstag am Nachmittag bekommen. Sie wohnt im 3. Stock. Ihre Telefonnummer ist 0511 8822037.',
      situationEn: 'Maria Rossi was not at home today. The parcel service put a card in her letter box. The parcel number is 3381 7204 55. Ms Rossi wants to get the parcel on Thursday in the afternoon. She lives on the 3rd floor. Her phone number is 0511 8822037.',
      fields: [
        { label: 'Paketnummer', ok: ['3381 7204 55', '3381720455', '3381-7204-55'], en: 'Parcel number' },
        { label: 'Name', given: 'Maria Rossi' },
        { label: 'Adresse', given: 'Lister Meile 12, 30161 Hannover' },
        { label: 'Stock', ok: ['3', '3.', 'drei', '3. stock', '3 stock', 'dritter stock', 'dritter'], en: 'Floor' },
        { label: 'Telefon', ok: tel('0511 8822037'), en: 'Phone' },
        { label: 'Neuer Liefertag', choice: ['Mittwoch', 'Donnerstag', 'Freitag'], ok: ['donnerstag'], en: 'New delivery day' },
        { label: 'Lieferzeit', choice: ['vormittags', 'nachmittags'], ok: ['nachmittags'], en: 'Delivery time' }
      ]
    },
    {
      id: 's1-15', title: 'Kaufhaus Lange: Gewinnspiel',
      situation: 'Das Kaufhaus Lange in Münster macht ein Gewinnspiel. Man kann ein Fahrrad gewinnen. Sophie Wagner möchte mitmachen. Sie ist am 05.12.1998 geboren und wohnt in der Ludgeristraße 33 in 48143 Münster. Sie möchte ein rotes Fahrrad.',
      situationEn: 'The Lange department store in Münster has a prize draw. You can win a bike. Sophie Wagner wants to take part. She was born on 05.12.1998 and lives at Ludgeristraße 33 in 48143 Münster. She wants a red bike.',
      fields: [
        { label: 'Vorname', given: 'Sophie' },
        { label: 'Familienname', given: 'Wagner' },
        { label: 'Geburtsdatum', ok: dt('05.12.1998'), en: 'Date of birth' },
        { label: 'Straße, Hausnummer', ok: str('Ludgeristraße 33'), en: 'Street, house number' },
        { label: 'PLZ', ok: ['48143'], en: 'Postcode' },
        { label: 'Wohnort', ok: ['münster', 'muenster'], en: 'Town' },
        { label: 'E-Mail', given: 'sophie.wagner@example.com' },
        { label: 'Farbe', choice: ['rot', 'blau', 'schwarz'], ok: ['rot'], en: 'Colour' }
      ]
    },
    {
      id: 's1-16', title: 'Zahnarztpraxis Dr. Braun: Termin',
      situation: 'Yusuf Ahmadi hat Zahnschmerzen. Er ruft beim Zahnarzt Dr. Braun in Mainz an. Er bekommt einen Termin am 22.01. um 9:30 Uhr. Er ist 41 Jahre alt und arbeitet als Busfahrer. Seine Telefonnummer ist 06131 572640.',
      situationEn: 'Yusuf Ahmadi has toothache. He phones the dentist Dr Braun in Mainz. He gets an appointment on 22.01. at 9:30. He is 41 years old and works as a bus driver. His phone number is 06131 572640.',
      fields: [
        { label: 'Name', given: 'Yusuf Ahmadi' },
        { label: 'Alter', given: '41' },
        { label: 'Beruf', ok: ['busfahrer'], en: 'Job' },
        { label: 'Telefon', ok: tel('06131 572640'), en: 'Phone' },
        { label: 'Termin (Datum)', ok: dt('22.01.'), en: 'Appointment (date)' },
        { label: 'Uhrzeit', ok: zeit('9:30').concat(['09:30', '09:30 uhr', '09.30', 'halb zehn']), en: 'Time' },
        { label: 'Grund', ok: ['zahnschmerzen', 'zahnweh'], en: 'Reason' }
      ]
    },
    {
      id: 's1-17', title: 'Tanzschule Blau: Anmeldung Salsakurs',
      situation: 'Carlos Moreno und seine Frau Julia möchten tanzen lernen. Sie melden sich zusammen für einen Salsakurs in Düsseldorf an. Der Kurs ist immer am Donnerstag um 19:30 Uhr. Carlos ist am 30.04.1985 in Madrid geboren. Die Familie wohnt in der Graf-Adolf-Straße 14 in 40210 Düsseldorf.',
      situationEn: 'Carlos Moreno and his wife Julia want to learn to dance. They sign up together for a salsa course in Düsseldorf. The course is always on Thursday at 7:30 pm. Carlos was born on 30.04.1985 in Madrid. The family lives at Graf-Adolf-Straße 14 in 40210 Düsseldorf.',
      fields: [
        { label: 'Familienname', given: 'Moreno' },
        { label: 'Vorname', given: 'Carlos' },
        { label: 'Geburtsdatum', ok: dt('30.04.1985'), en: 'Date of birth' },
        { label: 'Geburtsort', ok: ['madrid'], en: 'Place of birth' },
        { label: 'Straße, Hausnummer', given: 'Graf-Adolf-Straße 14' },
        { label: 'PLZ', ok: ['40210'], en: 'Postcode' },
        { label: 'Anzahl der Personen', ok: ['2', 'zwei'], en: 'Number of persons' },
        { label: 'Kurstag', choice: ['Dienstag', 'Donnerstag'], ok: ['donnerstag'], en: 'Course day' },
        { label: 'Uhrzeit', given: '19:30' }
      ]
    },
    {
      id: 's1-18', title: 'Stadtführung Potsdam',
      situation: 'Familie Johnson aus London macht Urlaub in Potsdam. Sie möchte am Sonntag eine Stadtführung machen. Herr und Frau Johnson kommen mit ihren drei Kindern. Die Führung soll auf Englisch sein. Herr Johnson bezahlt mit EC-Karte.',
      situationEn: 'The Johnson family from London is on holiday in Potsdam. They want to do a city tour on Sunday. Mr and Mrs Johnson come with their three children. The tour should be in English. Mr Johnson pays by debit card.',
      fields: [
        { label: 'Familienname', given: 'Johnson' },
        { label: 'Anzahl der Personen', ok: ['5', 'fünf'], en: 'Number of persons' },
        { label: 'davon Kinder', ok: ['3', 'drei'], en: 'of which children' },
        { label: 'Tag', choice: ['Samstag', 'Sonntag'], ok: ['sonntag'], en: 'Day' },
        { label: 'Sprache', choice: ['Deutsch', 'Englisch'], ok: ['englisch'], en: 'Language' },
        { label: 'Zahlungsweise', choice: ['bar', 'EC-Karte'], ok: ['ec-karte'], en: 'Method of payment' }
      ]
    },
    {
      id: 's1-19', title: 'Volkshochschule Augsburg: Kochkurs',
      situation: 'Natalia Kowalski möchte an der Volkshochschule Augsburg einen Kochkurs machen. Der Kurs heißt "Italienisch kochen" und beginnt am 04.11. Sie wohnt in der Maximilianstraße 27 in 86150 Augsburg. Ihre Telefonnummer ist 0821 4459012. Sie isst kein Fleisch.',
      situationEn: 'Natalia Kowalski wants to take a cooking course at the adult education centre in Augsburg. The course is called "Italian cooking" and starts on 04.11. She lives at Maximilianstraße 27 in 86150 Augsburg. Her phone number is 0821 4459012. She does not eat meat.',
      fields: [
        { label: 'Familienname', given: 'Kowalski' },
        { label: 'Vorname', given: 'Natalia' },
        { label: 'Kurs', given: 'Italienisch kochen' },
        { label: 'Kursbeginn', ok: dt('04.11.'), en: 'Course start' },
        { label: 'Straße', given: 'Maximilianstraße' },
        { label: 'Hausnummer', ok: ['27'], en: 'House number' },
        { label: 'PLZ', ok: ['86150'], en: 'Postcode' },
        { label: 'Telefon', ok: tel('0821 4459012'), en: 'Phone' },
        { label: 'Essen', choice: ['mit Fleisch', 'ohne Fleisch'], ok: ['ohne fleisch'], en: 'Food' }
      ]
    },
    {
      id: 's1-20', title: 'Ferienwohnung Warnemünde: Buchung',
      situation: 'Tomasz Lewandowski wohnt in Erfurt. Er möchte eine Ferienwohnung in Warnemünde an der Ostsee buchen. Er kommt mit seiner Frau, seinen zwei Kindern und seiner Mutter. Sie bleiben vom 20.07. bis zum 27.07. Sie bringen auch ihren Hund mit.',
      situationEn: 'Tomasz Lewandowski lives in Erfurt. He wants to book a holiday flat in Warnemünde on the Baltic Sea. He comes with his wife, his two children and his mother. They stay from 20.07. to 27.07. They also bring their dog.',
      fields: [
        { label: 'Name', given: 'Tomasz Lewandowski' },
        { label: 'Wohnort', given: 'Erfurt' },
        { label: 'Anzahl der Personen', ok: ['5', 'fünf'], en: 'Number of persons' },
        { label: 'davon Kinder', ok: ['2', 'zwei'], en: 'of which children' },
        { label: 'Anreise', ok: dt('20.07.'), en: 'Arrival' },
        { label: 'Abreise', ok: dt('27.07.'), en: 'Departure' },
        { label: 'Haustier', choice: ['ja', 'nein'], ok: ['ja'], en: 'Pet' }
      ]
    },
    {
      id: 's1-21', title: 'Musikschule am Markt: Anmeldung',
      situation: 'Klaus Schneider möchte seinen Sohn Ben in der Musikschule anmelden. Ben ist zehn Jahre alt und möchte Gitarre lernen. Am Mittwoch spielt Ben Fußball. Er hat nur am Montag Zeit. Familie Schneider wohnt in der Königsstraße 40 in 34117 Kassel. Die E-Mail-Adresse von Herrn Schneider ist k.schneider@example.com.',
      situationEn: 'Klaus Schneider wants to sign up his son Ben at the music school. Ben is ten years old and wants to learn the guitar. On Wednesday Ben plays football. He only has time on Monday. The Schneider family lives at Königsstraße 40 in 34117 Kassel. Mr Schneider\'s email address is k.schneider@example.com.',
      fields: [
        { label: 'Name des Kindes', given: 'Ben Schneider' },
        { label: 'Alter', ok: ['10', 'zehn', '10 jahre', '10 jahre alt', 'zehn jahre alt'], en: 'Age' },
        { label: 'Instrument', choice: ['Klavier', 'Gitarre', 'Geige'], ok: ['gitarre'], en: 'Instrument' },
        { label: 'Unterricht am', choice: ['Montag', 'Mittwoch'], ok: ['montag'], en: 'Lessons on' },
        { label: 'Straße, Hausnummer', given: 'Königsstraße 40' },
        { label: 'PLZ', ok: ['34117'], en: 'Postcode' },
        { label: 'Wohnort', given: 'Kassel' },
        { label: 'E-Mail', ok: ['k.schneider@example.com'], en: 'Email' }
      ]
    },
    {
      id: 's1-22', title: 'Restaurant an der Krämerbrücke: Reservierung',
      situation: 'Svetlana Ivanova hat am 14.02. Geburtstag. An diesem Tag möchte sie im Restaurant an der Krämerbrücke in Erfurt feiern. Sie reserviert einen Tisch. Sie sind zusammen acht Personen, davon zwei Kinder. Sie möchten um 19 Uhr essen. Ihre Telefonnummer ist 0361 6012745.',
      situationEn: 'Svetlana Ivanova has her birthday on 14.02. On this day she wants to celebrate at the restaurant by the Krämerbrücke in Erfurt. She reserves a table. They are eight people in total, two of them children. They want to eat at 7 pm. Her phone number is 0361 6012745.',
      fields: [
        { label: 'Name', given: 'Svetlana Ivanova' },
        { label: 'Datum', ok: dt('14.02.'), en: 'Date' },
        { label: 'Uhrzeit', ok: zeit('19:00'), en: 'Time' },
        { label: 'Anzahl der Personen', ok: ['8', 'acht'], en: 'Number of persons' },
        { label: 'davon Kinder', ok: ['2', 'zwei'], en: 'of which children' },
        { label: 'Telefon', ok: tel('0361 6012745'), en: 'Phone' }
      ]
    },
    {
      id: 's1-23', title: 'Kinderarztpraxis Regensburg: Anmeldung',
      situation: 'Mia Hoffmann ist vier Jahre alt. Sie hat seit gestern hohes Fieber. Ihre Mutter, Katrin Hoffmann, geht heute mit ihr zum Kinderarzt. Mia ist bei der TK versichert. Familie Hoffmann wohnt in der Gesandtenstraße 9 in 93047 Regensburg.',
      situationEn: 'Mia Hoffmann is four years old. She has had a high fever since yesterday. Her mother, Katrin Hoffmann, goes to the children\'s doctor with her today. Mia is insured with the TK. The Hoffmann family lives at Gesandtenstraße 9 in 93047 Regensburg.',
      fields: [
        { label: 'Name des Kindes', given: 'Mia Hoffmann' },
        { label: 'Alter', ok: ['4', 'vier', '4 jahre', '4 jahre alt', 'vier jahre alt'], en: 'Age' },
        { label: 'Name der Mutter / des Vaters', ok: ['katrin hoffmann', 'hoffmann katrin'], en: 'Name of mother or father' },
        { label: 'Straße, Hausnummer', given: 'Gesandtenstraße 9' },
        { label: 'PLZ', ok: ['93047'], en: 'Postcode' },
        { label: 'Krankenkasse', choice: ['AOK', 'TK', 'DAK'], ok: ['tk'], en: 'Health insurance' },
        { label: 'Beschwerden', ok: ['fieber', 'hohes fieber'], en: 'What is wrong (symptoms)' }
      ]
    },
    {
      id: 's1-24', title: 'Erste-Hilfe-Kurs: Anmeldung',
      situation: 'Ahmad Rahimi möchte den Führerschein machen. Dafür braucht er einen Erste-Hilfe-Kurs. Er meldet sich für den Kurs am 08.03. in Kiel an. Er ist am 17.08.2004 geboren und wohnt in 24103 Kiel. Seine Handynummer ist 0152 33871460.',
      situationEn: 'Ahmad Rahimi wants to get a driving licence. For that he needs a first aid course. He signs up for the course on 08.03. in Kiel. He was born on 17.08.2004 and lives in 24103 Kiel. His mobile number is 0152 33871460.',
      fields: [
        { label: 'Familienname', given: 'Rahimi' },
        { label: 'Vorname', given: 'Ahmad' },
        { label: 'Geburtsdatum', ok: dt('17.08.2004'), en: 'Date of birth' },
        { label: 'PLZ', ok: ['24103'], en: 'Postcode' },
        { label: 'Wohnort', given: 'Kiel' },
        { label: 'Telefon', ok: tel('0152 33871460'), en: 'Phone' },
        { label: 'Kursdatum', ok: dt('08.03.'), en: 'Course date' },
        { label: 'Der Kurs ist für', choice: ['Führerschein', 'Arbeit'], ok: ['führerschein'], en: 'The course is for' }
      ]
    }
  );

  const DAYS = ['montag', 'dienstag', 'mittwoch', 'donnerstag', 'freitag', 'samstag', 'sonntag'];
  const COST = ['kostet', 'kosten', 'preis', 'euro', 'wie viel', 'wieviel'];

  A1DATA.schreiben.messages.push(
    { id: 's2-01', type: 'info', task: 'Sie möchten Deutsch lernen und suchen einen Kurs an der Sprachschule "Lingua". Schreiben Sie eine E-Mail an die Schule.',
      taskEn: 'You want to learn German and are looking for a course at the "Lingua" language school. Write an email to the school.',
      points: [
        { de: 'Welcher Kurs?', en: 'Say which course you want (for example evening, beginners)', kw: ['abend', 'abendkurs', 'anfänger', 'a1', 'kurs am', 'vormittag', 'nachmittag', 'wochenende'] },
        { de: 'Preis?', en: 'Ask what the course costs', kw: COST },
        { de: 'Anmeldung?', en: 'Ask where or how you can sign up', kw: ['anmelden', 'anmeldung', 'melde', 'formular'] }
      ],
      model: 'Sehr geehrte Damen und Herren,\nich möchte Deutsch lernen und suche einen Kurs am Abend für Anfänger. Was kostet der Kurs? Wo kann ich mich anmelden?\nMit freundlichen Grüßen\n[Ihr Name]',
      modelEn: 'Dear Sir or Madam, I want to learn German and am looking for an evening course for beginners. What does the course cost? Where can I sign up? Yours faithfully, [your name]' },
    { id: 's2-02', type: 'invite', task: 'Sie machen am Samstag ein Grillfest in Ihrem Garten. Schreiben Sie Ihrer Freundin Sarah eine Nachricht.',
      taskEn: 'You are having a barbecue in your garden on Saturday. Write a message to your friend Sarah.',
      points: [
        { de: 'Einladung', en: 'Invite her to the barbecue', kw: ['einladen', 'lade', 'einladung', 'grillfest', 'grillen', 'grillparty', 'party', 'feier'] },
        { de: 'Wann? Wo?', en: 'Say when and where', kw: ['samstag', 'uhr', 'um 1', 'um 2', 'garten', 'bei mir'] },
        { de: 'Etwas mitbringen', en: 'Ask her to bring something', kw: ['mitbringen', 'bring', 'salat', 'kuchen', 'getränke', 'brot'] }
      ],
      model: 'Liebe Sarah,\nich mache ein Grillfest und lade dich ein. Es ist am Samstag um 18 Uhr in meinem Garten. Kannst du bitte einen Salat mitbringen?\nViele Grüße\n[Ihr Name]',
      modelEn: 'Dear Sarah, I am having a barbecue and I invite you. It is on Saturday at 6 pm in my garden. Can you please bring a salad? Best wishes, [your name]' },
    { id: 's2-03', type: 'late', task: 'Ihr Zug hat Verspätung. Sie können Ihren Sohn nicht um 16 Uhr vom Kindergarten abholen. Schreiben Sie Ihrer Nachbarin, Frau Yilmaz.',
      taskEn: 'Your train is late. You cannot pick up your son from kindergarten at 4 pm. Write to your neighbour, Ms Yilmaz.',
      points: [
        { de: 'Warum?', en: 'Say why you have a problem', kw: ['zug', 'verspätung', 'spät', 'bahn', 'bus', 'stau'] },
        { de: 'Bitte: Sohn abholen', en: 'Ask her to pick up your son', kw: ['abholen', 'hole', 'holen', 'kindergarten', 'kita'] },
        { de: 'Wann sind Sie zu Hause?', en: 'Say when you will be home', kw: ['um 17', 'um 18', 'um 19', 'erst um', 'bin um', 'heute abend'] }
      ],
      model: 'Liebe Frau Yilmaz,\nmein Zug hat eine Stunde Verspätung. Können Sie bitte meinen Sohn Max um 16 Uhr vom Kindergarten abholen? Ich bin um 17 Uhr zu Hause.\nViele Grüße\n[Ihr Name]',
      modelEn: 'Dear Ms Yilmaz, my train is one hour late. Can you please pick up my son Max from kindergarten at 4 pm? I will be home at 5 pm. Best wishes, [your name]' },
    { id: 's2-04', type: 'reply', task: 'Ihre Freundin Ana heiratet im Juni und lädt Sie zur Hochzeit ein. Sie können nicht kommen. Schreiben Sie Ana eine Nachricht.',
      taskEn: 'Your friend Ana is getting married in June and invites you to the wedding. You cannot come. Write Ana a message.',
      points: [
        { de: 'Dank', en: 'Thank her for the invitation', kw: ['danke', 'dank', 'einladung'] },
        { de: 'Warum kommen Sie nicht?', en: 'Say why you cannot come', kw: ['nicht kommen', 'kann nicht', 'leider', 'urlaub', 'arbeite', 'krank', 'reise', 'bin im'] },
        { de: 'Treffen danach?', en: 'Suggest meeting afterwards', kw: ['treffen', 'besuche', 'kaffee', 'danach', 'später', 'nach der hochzeit'] }
      ],
      model: 'Liebe Ana,\nvielen Dank für die Einladung zur Hochzeit! Ich kann leider nicht kommen, denn ich bin im Juni in Japan. Können wir uns danach treffen?\nLiebe Grüße\n[Ihr Name]',
      modelEn: 'Dear Ana, thank you very much for the wedding invitation! Sadly I cannot come, because I am in Japan in June. Can we meet afterwards? Love, [your name]' },
    { id: 's2-05', type: 'cancel', task: 'Sie haben am Dienstag um 10 Uhr einen Termin bei Dr. Lang. Sie können nicht kommen. Schreiben Sie eine E-Mail an die Praxis.',
      taskEn: 'You have an appointment with Dr Lang on Tuesday at 10 am. You cannot come. Write an email to the practice.',
      points: [
        { de: 'Termin absagen', en: 'Cancel the appointment', kw: ['absagen', 'sage', 'nicht kommen', 'leider', 'kann nicht'] },
        { de: 'Warum?', en: 'Say why', kw: ['arbeit', 'arbeite', 'krank', 'kind', 'reise', 'keine zeit'] },
        { de: 'Neuer Termin?', en: 'Ask for a new appointment', kw: ['neuen termin', 'neuer termin', 'anderen termin', 'nächste woche', 'montag', 'mittwoch', 'donnerstag', 'freitag'] }
      ],
      model: 'Sehr geehrte Damen und Herren,\nich habe am Dienstag um 10 Uhr einen Termin bei Dr. Lang. Ich muss den Termin leider absagen, denn ich muss arbeiten. Haben Sie am Donnerstag einen neuen Termin für mich?\nMit freundlichen Grüßen\n[Ihr Name]',
      modelEn: 'Dear Sir or Madam, I have an appointment with Dr Lang on Tuesday at 10 am. Sadly I have to cancel the appointment, because I have to work. Do you have a new appointment for me on Thursday? Yours faithfully, [your name]' },
    { id: 's2-06', type: 'info', task: 'Sie möchten mit Ihrer Familie im Hallenbad "Aqua" schwimmen gehen. Schreiben Sie eine E-Mail an das Hallenbad.',
      taskEn: 'You want to go swimming at the "Aqua" indoor pool with your family. Write an email to the pool.',
      points: [
        { de: 'Öffnungszeiten?', en: 'Ask when the pool is open', kw: ['geöffnet', 'öffnungszeit', 'offen', 'wann', 'uhrzeit'] },
        { de: 'Preis?', en: 'Ask what a ticket costs', kw: COST },
        { de: 'Schwimmkurs?', en: 'Ask about swimming courses', kw: ['schwimmkurs', 'kurs', 'kurse', 'schwimmen lernen'] }
      ],
      model: 'Sehr geehrte Damen und Herren,\nich möchte mit meiner Familie zu Ihnen kommen. Wann ist das Hallenbad am Sonntag geöffnet? Was kostet eine Karte für Kinder? Haben Sie auch Schwimmkurse für Kinder?\nMit freundlichen Grüßen\n[Ihr Name]',
      modelEn: 'Dear Sir or Madam, I would like to come to you with my family. When is the pool open on Sunday? What does a ticket for children cost? Do you also have swimming courses for children? Yours faithfully, [your name]' },
    { id: 's2-07', type: 'invite', task: 'Sie möchten am Freitag mit Ihrem Kollegen Paul ins Kino gehen. Schreiben Sie Paul eine Nachricht.',
      taskEn: 'You want to go to the cinema with your colleague Paul on Friday. Write Paul a message.',
      points: [
        { de: 'Einladung ins Kino', en: 'Invite him to the cinema', kw: ['kino', 'film', 'lust', 'mitkommen'] },
        { de: 'Wann? Wo treffen?', en: 'Say when and where you meet', kw: ['treffen', 'uhr', 'um 1', 'um 2', 'vor dem'] },
        { de: 'Karten', en: 'Say who buys the tickets', kw: ['karte', 'ticket', 'kaufe', 'kaufen', 'bezahle'] }
      ],
      model: 'Lieber Paul,\nhast du am Freitag Lust auf Kino? Es gibt einen neuen Film mit Tom Hanks. Wir treffen uns um 19:30 Uhr vor dem Kino. Ich kaufe die Karten.\nBis bald\n[Ihr Name]',
      modelEn: 'Dear Paul, do you fancy the cinema on Friday? There is a new film with Tom Hanks. We meet at 7:30 pm in front of the cinema. I will buy the tickets. See you soon, [your name]' },
    { id: 's2-08', type: 'other', task: 'Ihre Kollegin Jana hat ein Baby bekommen. Schreiben Sie ihr eine Karte.',
      taskEn: 'Your colleague Jana has had a baby. Write her a card.',
      points: [
        { de: 'Glückwunsch', en: 'Congratulate her', kw: ['glückwunsch', 'gratuliere', 'freue'] },
        { de: 'Name des Babys?', en: 'Ask the baby\'s name', kw: ['name', 'heißt', 'wie heißt', 'vorname'] },
        { de: 'Besuch?', en: 'Ask if you can visit', kw: ['besuch', 'besuche', 'besuchen', 'vorbeikommen', 'sehen'] }
      ],
      model: 'Liebe Jana,\nherzlichen Glückwunsch zum Baby! Ich freue mich sehr für dich. Wie heißt das Baby? Kann ich dich und das Baby bald besuchen?\nLiebe Grüße\n[Ihr Name]',
      modelEn: 'Dear Jana, congratulations on the baby! I am very happy for you. What is the baby\'s name? Can I visit you and the baby soon? Love, [your name]' },
    { id: 's2-09', type: 'info', task: 'Sie lesen in der Zeitung: Die Volkshochschule macht im Mai einen Kochkurs. Schreiben Sie eine E-Mail an die Volkshochschule.',
      taskEn: 'You read in the newspaper: the adult education centre has a cooking course in May. Write an email to the adult education centre.',
      points: [
        { de: 'Wann?', en: 'Ask on which day and at what time', kw: ['wann', 'welchem tag', 'uhrzeit', 'wie viel uhr', 'beginnt'] },
        { de: 'Kosten?', en: 'Ask what it costs', kw: ['kostet', 'kosten', 'preis', 'euro'] },
        { de: 'Was mitbringen?', en: 'Ask what you must bring', kw: ['mitbringen', 'bringe', 'brauche', 'mitnehmen'] }
      ],
      model: 'Sehr geehrte Damen und Herren,\nich interessiere mich für den Kochkurs im Mai. An welchem Tag und um wie viel Uhr ist der Kurs? Was kostet er? Was muss ich mitbringen?\nMit freundlichen Grüßen\n[Ihr Name]',
      modelEn: 'Dear Sir or Madam, I am interested in the cooking course in May. On which day and at what time is the course? What does it cost? What must I bring? Yours faithfully, [your name]' },
    { id: 's2-10', type: 'late', task: 'Sie treffen heute um 15 Uhr Ihre Freundin Mia im Café Central. Ihr Bus kommt nicht. Schreiben Sie Mia eine Nachricht.',
      taskEn: 'Today at 3 pm you are meeting your friend Mia at Café Central. Your bus does not come. Write Mia a message.',
      points: [
        { de: 'Sie kommen später. Warum?', en: 'Say you are late and why', kw: ['später', 'spät', 'bus', 'verspätung', 'leid'] },
        { de: 'Wann sind Sie da?', en: 'Say when you will be there', kw: ['um 15:', 'um 16', 'halb', 'minuten', 'bin um', 'bin in', 'komme um'] },
        { de: 'Bitte: schon bestellen', en: 'Ask her to order already', kw: ['bestell', 'kaffee', 'tee', 'trink', 'warte'] }
      ],
      model: 'Liebe Mia,\nes tut mir leid, ich komme später. Mein Bus kommt nicht. Ich bin um 15:30 Uhr im Café. Bestell doch schon einen Kaffee für dich!\nBis bald\n[Ihr Name]',
      modelEn: 'Dear Mia, I am sorry, I will be late. My bus is not coming. I will be at the café at 3:30 pm. Go ahead and order a coffee for yourself! See you soon, [your name]' },
    { id: 's2-11', type: 'reply', task: 'Ihr Nachbar, Herr Becker, macht am Sonntag ein Fest im Hof und lädt Sie ein. Schreiben Sie Herrn Becker eine Antwort.',
      taskEn: 'Your neighbour, Mr Becker, is having a party in the courtyard on Sunday and invites you. Write Mr Becker a reply.',
      points: [
        { de: 'Sie kommen gern', en: 'Say you are happy to come', kw: ['komme gern', 'kommen gern', 'gern', 'ich komme', 'wir kommen'] },
        { de: 'Mit wem?', en: 'Say who comes with you', kw: ['mit meiner', 'mit meinem', 'mit meinen', 'personen', 'zu zweit', 'familie'] },
        { de: 'Was bringen Sie mit?', en: 'Say what you bring', kw: ['bringe', 'mitbringen', 'kuchen', 'salat', 'getränke', 'saft'] }
      ],
      model: 'Lieber Herr Becker,\nvielen Dank für die Einladung. Ich komme gern zum Fest. Ich komme mit meiner Frau und meinen zwei Kindern. Wir bringen einen Kuchen mit.\nViele Grüße\n[Ihr Name]',
      modelEn: 'Dear Mr Becker, thank you very much for the invitation. I am happy to come to the party. I will come with my wife and my two children. We will bring a cake. Best wishes, [your name]' },
    { id: 's2-12', type: 'invite', task: 'Sie haben eine neue Wohnung. Sie machen am Samstag eine Party. Schreiben Sie Ihrem Freund Ali eine Nachricht.',
      taskEn: 'You have a new flat. You are having a party on Saturday. Write a message to your friend Ali.',
      points: [
        { de: 'Warum schreiben Sie?', en: 'Say why you write (new flat, party)', kw: ['neue wohnung', 'party', 'feier', 'einladen', 'lade', 'umgezogen'] },
        { de: 'Wann?', en: 'Say when the party is', kw: ['samstag', 'uhr', 'um 1', 'um 2', 'abend'] },
        { de: 'Adresse', en: 'Give your address', kw: ['adresse', 'straße', 'wohne', 'hausnummer'] }
      ],
      model: 'Lieber Ali,\nich habe jetzt eine neue Wohnung! Ich mache eine Party und lade dich ein. Die Party ist am Samstag um 20 Uhr. Meine Adresse ist Rosenstraße 5.\nBis bald\n[Ihr Name]',
      modelEn: 'Dear Ali, I have a new flat now! I am having a party and I invite you. The party is on Saturday at 8 pm. My address is Rosenstraße 5. See you soon, [your name]' },
    { id: 's2-13', type: 'cancel', task: 'Sie spielen am Mittwoch mit Ihrer Freundin Lea Tennis. Jetzt haben Sie keine Zeit. Schreiben Sie Lea eine Nachricht.',
      taskEn: 'You are playing tennis with your friend Lea on Wednesday. Now you have no time. Write Lea a message.',
      points: [
        { de: 'Absage', en: 'Say you cannot play', kw: ['nicht kommen', 'kann nicht', 'leider', 'keine zeit', 'absagen', 'nicht spielen'] },
        { de: 'Warum?', en: 'Say why', kw: ['arbeit', 'arbeite', 'krank', 'besuch', 'termin', 'mutter', 'vater'] },
        { de: 'Neuer Tag?', en: 'Suggest another day', kw: DAYS.filter(d => d !== 'mittwoch').concat(['nächste woche', 'wochenende']) }
      ],
      model: 'Liebe Lea,\nes tut mir leid, ich kann am Mittwoch leider nicht Tennis spielen. Meine Mutter kommt zu Besuch. Hast du am Freitag Zeit?\nViele Grüße\n[Ihr Name]',
      modelEn: 'Dear Lea, I am sorry, sadly I cannot play tennis on Wednesday. My mother is coming to visit. Are you free on Friday? Best wishes, [your name]' },
    { id: 's2-14', type: 'info', task: 'Sie möchten im August mit Ihrer Familie eine Woche in Lübeck bleiben. Schreiben Sie eine E-Mail an das Hotel "Am Holstentor".',
      taskEn: 'You want to stay in Lübeck with your family for a week in August. Write an email to the hotel "Am Holstentor".',
      points: [
        { de: 'Wann?', en: 'Say when you come', kw: ['august', 'vom', 'woche', 'nächte', 'tage'] },
        { de: 'Zimmer für wie viele Personen?', en: 'Ask for a room and say for how many people', kw: ['zimmer', 'personen', 'erwachsene', 'kinder', 'familienzimmer'] },
        { de: 'Frühstück?', en: 'Ask about breakfast', kw: ['frühstück', 'frühstücken', 'morgens', 'am morgen'] }
      ],
      model: 'Sehr geehrte Damen und Herren,\nich möchte vom 3. bis 10. August mit meiner Familie nach Lübeck kommen. Haben Sie ein Zimmer für zwei Erwachsene und zwei Kinder frei? Gibt es auch Frühstück?\nMit freundlichen Grüßen\n[Ihr Name]',
      modelEn: 'Dear Sir or Madam, I would like to come to Lübeck with my family from 3 to 10 August. Do you have a room free for two adults and two children? Is there also breakfast? Yours faithfully, [your name]' },
    { id: 's2-15', type: 'late', task: 'Ihre Tochter ist krank. Sie können heute nicht zur Arbeit kommen. Schreiben Sie Ihrer Chefin, Frau Neumann.',
      taskEn: 'Your daughter is ill. You cannot come to work today. Write to your boss, Ms Neumann.',
      points: [
        { de: 'Warum kommen Sie nicht?', en: 'Say why you are not coming', kw: ['krank', 'fieber', 'tochter', 'kind', 'arzt'] },
        { de: 'Wann kommen Sie wieder?', en: 'Say when you come back', kw: ['morgen', 'montag', 'dienstag', 'mittwoch', 'donnerstag', 'freitag', 'wieder'] },
        { de: 'Bitte: Termin absagen', en: 'Ask her to cancel your meeting', kw: ['absagen', 'termin', 'verschieben', 'sagen'] }
      ],
      model: 'Liebe Frau Neumann,\nmeine Tochter ist krank und hat Fieber. Ich kann heute leider nicht kommen. Morgen bin ich wieder im Büro. Können Sie bitte meinen Termin um 14 Uhr absagen?\nViele Grüße\n[Ihr Name]',
      modelEn: 'Dear Ms Neumann, my daughter is ill and has a fever. Sadly I cannot come today. Tomorrow I will be back in the office. Can you please cancel my appointment at 2 pm? Best wishes, [your name]' },
    { id: 's2-16', type: 'reply', task: 'Ihr Freund Tim lädt Sie am Freitag um 19 Uhr zum Essen ein. Sie haben aber bis 19 Uhr einen Kurs. Schreiben Sie Tim eine Antwort.',
      taskEn: 'Your friend Tim invites you to dinner on Friday at 7 pm. But you have a course until 7 pm. Write Tim a reply.',
      points: [
        { de: 'Dank', en: 'Thank him for the invitation', kw: ['danke', 'dank', 'einladung'] },
        { de: 'Sie kommen später', en: 'Say you will come later', kw: ['später', 'um 20', 'um 21', 'erst um', 'halb'] },
        { de: 'Hilfe anbieten', en: 'Offer to help or bring something', kw: ['helfen', 'hilfe', 'mitbringen', 'bringe', 'kochen', 'koche'] }
      ],
      model: 'Lieber Tim,\ndanke für die Einladung! Ich komme gern, aber ich habe bis 19 Uhr einen Kurs. Ich komme also etwas später, um 20 Uhr. Soll ich etwas mitbringen?\nBis bald\n[Ihr Name]',
      modelEn: 'Dear Tim, thanks for the invitation! I am happy to come, but I have a course until 7 pm. So I will come a bit later, at 8 pm. Shall I bring something? See you soon, [your name]' },
    { id: 's2-17', type: 'invite', task: 'Sie möchten am Sonntag mit Ihrer Kollegin Nina einen Ausflug an den See machen. Schreiben Sie Nina eine Nachricht.',
      taskEn: 'You want to go on a trip to the lake with your colleague Nina on Sunday. Write Nina a message.',
      points: [
        { de: 'Einladung zum Ausflug', en: 'Invite her on the trip', kw: ['ausflug', 'see', 'mitkommen', 'lust'] },
        { de: 'Wann? Wie?', en: 'Say when you go and how you travel', kw: ['sonntag', 'uhr', 'auto', 'zug', 'fahrrad', 'bus'] },
        { de: 'Essen', en: 'Ask her to bring food', kw: ['mitbringen', 'bring', 'essen', 'picknick', 'brot'] }
      ],
      model: 'Liebe Nina,\nhast du am Sonntag Lust auf einen Ausflug an den See? Wir fahren um 10 Uhr mit dem Fahrrad. Kannst du bitte etwas zu essen mitbringen?\nLiebe Grüße\n[Ihr Name]',
      modelEn: 'Dear Nina, do you fancy a trip to the lake on Sunday? We will go by bike at 10 am. Can you please bring something to eat? Love, [your name]' },
    { id: 's2-18', type: 'info', task: 'Sie möchten in einem Sportverein Volleyball spielen. Schreiben Sie eine E-Mail an den Verein "TSV Blau-Weiß".',
      taskEn: 'You want to play volleyball in a sports club. Write an email to the club "TSV Blau-Weiß".',
      points: [
        { de: 'Anfänger', en: 'Say you are a beginner', kw: ['anfänger', 'anfängerin', 'neu', 'nicht gut', 'zum ersten'] },
        { de: 'Training: wann?', en: 'Ask when the training is', kw: ['wann', 'training', 'trainingszeit', 'uhrzeit', 'welchen tag'] },
        { de: 'Kosten?', en: 'Ask what it costs', kw: COST.concat(['beitrag']) }
      ],
      model: 'Sehr geehrte Damen und Herren,\nich möchte gern Volleyball spielen. Ich bin Anfänger. Ist das ein Problem? Wann ist das Training? Wie viel kostet das im Monat?\nMit freundlichen Grüßen\n[Ihr Name]',
      modelEn: 'Dear Sir or Madam, I would like to play volleyball. I am a beginner. Is that a problem? When is the training? How much does it cost per month? Yours faithfully, [your name]' },
    { id: 's2-19', type: 'cancel', task: 'Sie haben am Freitag um 16 Uhr einen Termin beim Friseur. Sie möchten den Termin verschieben. Schreiben Sie eine E-Mail an den Friseursalon.',
      taskEn: 'You have an appointment at the hairdresser on Friday at 4 pm. You want to move the appointment. Write an email to the hair salon.',
      points: [
        { de: 'Termin am Freitag: geht nicht', en: 'Say you cannot come on Friday', kw: ['nicht kommen', 'kann nicht', 'geht nicht', 'leider', 'verschieben', 'absagen'] },
        { de: 'Warum?', en: 'Say why', kw: ['arbeit', 'arbeite', 'krank', 'kind', 'besuch', 'reise'] },
        { de: 'Neuer Termin?', en: 'Suggest a new time', kw: ['samstag', 'montag', 'dienstag', 'mittwoch', 'donnerstag', 'nächste woche', 'neuen termin'] }
      ],
      model: 'Sehr geehrte Damen und Herren,\nich habe am Freitag um 16 Uhr einen Termin. Ich kann leider nicht kommen, denn ich muss lange arbeiten. Geht es auch am Samstag um 10 Uhr?\nMit freundlichen Grüßen\n[Ihr Name]',
      modelEn: 'Dear Sir or Madam, I have an appointment on Friday at 4 pm. Sadly I cannot come, because I have to work late. Is Saturday at 10 am also possible? Yours faithfully, [your name]' }
  );

  A1DATA.schreiben.messages.push(
    { id: 's2-20', type: 'info', task: 'Sie wohnen jetzt in Bochum. Ihr Sohn ist drei Jahre alt. Schreiben Sie eine E-Mail an den Kindergarten "Sonnenblume".',
      taskEn: 'You now live in Bochum. Your son is three years old. Write an email to the "Sonnenblume" kindergarten.',
      points: [
        { de: 'Platz frei?', en: 'Ask if there is a free place', kw: ['platz', 'frei', 'kindergartenplatz', 'aufnehmen'] },
        { de: 'Öffnungszeiten?', en: 'Ask when the kindergarten is open', kw: ['geöffnet', 'öffnungszeit', 'offen', 'wann', 'bis wann'] },
        { de: 'Besuch?', en: 'Ask if you can visit the kindergarten', kw: ['besuchen', 'besuch', 'ansehen', 'vorbeikommen', 'anschauen'] }
      ],
      model: 'Sehr geehrte Damen und Herren,\nmein Sohn ist drei Jahre alt. Haben Sie noch einen Platz frei? Wann ist der Kindergarten geöffnet? Kann ich den Kindergarten einmal besuchen?\nMit freundlichen Grüßen\n[Ihr Name]',
      modelEn: 'Dear Sir or Madam, my son is three years old. Do you still have a free place? When is the kindergarten open? Can I visit the kindergarten some time? Yours faithfully, [your name]' },
    { id: 's2-21', type: 'invite', task: 'Ihr Deutschkurs ist bald zu Ende. Sie machen am Freitag ein Picknick im Park. Schreiben Sie eine Nachricht an die Gruppe.',
      taskEn: 'Your German course ends soon. You are having a picnic in the park on Friday. Write a message to the group.',
      points: [
        { de: 'Was machen Sie?', en: 'Say what you are planning', kw: ['picknick', 'park', 'feiern', 'fest', 'party'] },
        { de: 'Wann? Wo treffen?', en: 'Say when and where you meet', kw: ['treffen', 'uhr', 'um 1', 'vor der', 'eingang'] },
        { de: 'Essen und Getränke', en: 'Ask everyone to bring food or drinks', kw: ['mitbringen', 'bringt', 'bring', 'essen', 'trinken', 'getränke'] }
      ],
      model: 'Hallo zusammen,\nunser Kurs ist bald zu Ende. Wir machen am Freitag ein Picknick im Park! Wir treffen uns um 13 Uhr vor der Schule. Bitte bringt etwas zu essen oder zu trinken mit.\nBis bald\n[Ihr Name]',
      modelEn: 'Hello everyone, our course ends soon. We are having a picnic in the park on Friday! We meet at 1 pm in front of the school. Please bring something to eat or drink. See you soon, [your name]' },
    { id: 's2-22', type: 'late', task: 'Heute kommt ein Paket für Sie. Sie sind aber bis 18 Uhr bei der Arbeit. Schreiben Sie Ihrem Nachbarn, Herrn Wolf.',
      taskEn: 'A parcel is coming for you today. But you are at work until 6 pm. Write to your neighbour, Mr Wolf.',
      points: [
        { de: 'Sie sind nicht zu Hause', en: 'Say you are not at home and why', kw: ['nicht zu hause', 'nicht da', 'arbeit', 'arbeite', 'bis 18'] },
        { de: 'Bitte: Paket nehmen', en: 'Ask him to take your parcel', kw: ['paket', 'nehmen', 'annehmen'] },
        { de: 'Wann holen Sie es?', en: 'Say when you collect it', kw: ['hole', 'abholen', 'um 19', 'um 20', 'heute abend', 'komme um'] }
      ],
      model: 'Lieber Herr Wolf,\nich bin heute bis 18 Uhr bei der Arbeit. Heute kommt ein Paket für mich. Können Sie es bitte für mich annehmen? Ich hole es um 19 Uhr bei Ihnen ab.\nViele Grüße\n[Ihr Name]',
      modelEn: 'Dear Mr Wolf, today I am at work until 6 pm. A parcel is coming for me today. Can you please accept it for me? I will collect it from you at 7 pm. Best wishes, [your name]' },
    { id: 's2-23', type: 'reply', task: 'Ihre Kollegin Sandra hat am Freitag Geburtstag und macht eine Party. Sie können nicht kommen. Schreiben Sie Sandra eine Antwort.',
      taskEn: 'Your colleague Sandra has her birthday on Friday and is having a party. You cannot come. Write Sandra a reply.',
      points: [
        { de: 'Sie können nicht kommen', en: 'Say you cannot come', kw: ['nicht kommen', 'kann nicht', 'leider', 'keine zeit'] },
        { de: 'Warum?', en: 'Say why', kw: ['arbeit', 'arbeite', 'krank', 'reise', 'fahre', 'besuch', 'eltern', 'termin'] },
        { de: 'Vorschlag', en: 'Suggest something else (for example a coffee)', kw: ['kaffee', 'treffen', 'essen', 'nächste woche', 'samstag', 'sonntag'] }
      ],
      model: 'Liebe Sandra,\ndanke für die Einladung! Ich kann leider nicht zu deiner Party kommen. Ich fahre am Freitag zu meinen Eltern nach Wien. Wollen wir nächste Woche zusammen Kaffee trinken?\nLiebe Grüße\n[Ihr Name]',
      modelEn: 'Dear Sandra, thanks for the invitation! Sadly I cannot come to your party. On Friday I am going to my parents in Vienna. Shall we have a coffee together next week? Love, [your name]' },
    { id: 's2-24', type: 'cancel', task: 'Sie haben für Samstag einen Tisch im Restaurant "Da Mario" reserviert. Jetzt können Sie nicht kommen. Schreiben Sie eine E-Mail an das Restaurant.',
      taskEn: 'You have reserved a table at the restaurant "Da Mario" for Saturday. Now you cannot come. Write an email to the restaurant.',
      points: [
        { de: 'Reservierung', en: 'Say which reservation (day, time, persons)', kw: ['reservier', 'personen', 'für samstag', 'am samstag'] },
        { de: 'Absage', en: 'Say you cannot come', kw: ['absagen', 'sage', 'nicht kommen', 'leider', 'kann nicht'] },
        { de: 'Neuer Tag?', en: 'Ask about another day', kw: ['sonntag', 'freitag', 'nächste woche', 'anderen tag', 'neuen termin', 'später'] }
      ],
      model: 'Sehr geehrte Damen und Herren,\nich habe für Samstag um 19 Uhr einen Tisch für vier Personen reserviert. Leider kann ich nicht kommen. Haben Sie am Sonntag einen Tisch frei?\nMit freundlichen Grüßen\n[Ihr Name]',
      modelEn: 'Dear Sir or Madam, I reserved a table for four people for Saturday at 7 pm. Sadly I cannot come. Do you have a table free on Sunday? Yours faithfully, [your name]' },
    { id: 's2-25', type: 'info', task: 'Sie lesen eine Anzeige: Zwei-Zimmer-Wohnung in Kiel, 650 Euro. Schreiben Sie eine E-Mail an den Vermieter.',
      taskEn: 'You read an advert: two-room flat in Kiel, 650 euros. Write an email to the landlord.',
      points: [
        { de: 'Wohnung frei?', en: 'Ask if the flat is still free', kw: ['frei', 'noch da', 'zu vermieten', 'noch zu haben'] },
        { de: 'Besichtigung', en: 'Ask when you can see the flat', kw: ['ansehen', 'besichtig', 'anschauen', 'sehen', 'besuchen', 'termin'] },
        { de: 'Haustier?', en: 'Ask if a pet is OK', kw: ['katze', 'hund', 'haustier', 'tier'] }
      ],
      model: 'Sehr geehrte Damen und Herren,\nich habe Ihre Anzeige gelesen. Ist die Wohnung noch frei? Ich möchte die Wohnung gern ansehen. Wann geht es? Ich habe eine Katze. Ist das ein Problem?\nMit freundlichen Grüßen\n[Ihr Name]',
      modelEn: 'Dear Sir or Madam, I have read your advert. Is the flat still free? I would like to see the flat. When is that possible? I have a cat. Is that a problem? Yours faithfully, [your name]' },
    { id: 's2-26', type: 'late', task: 'Sie haben heute um 11 Uhr einen Termin beim Arzt. Sie kommen später zum Deutschkurs. Schreiben Sie Ihrem Lehrer, Herrn Braun.',
      taskEn: 'You have a doctor\'s appointment today at 11 am. You will come to the German course later. Write to your teacher, Mr Braun.',
      points: [
        { de: 'Warum kommen Sie später?', en: 'Say why you come late', kw: ['arzt', 'termin', 'krank', 'zahnarzt'] },
        { de: 'Wann sind Sie da?', en: 'Say when you will be there', kw: ['um 12', 'um 13', 'um 14', 'halb', 'bin um', 'komme um'] },
        { de: 'Bitte: Kopie', en: 'Ask him for a copy of the worksheet', kw: ['kopie', 'arbeitsblatt', 'arbeitsblätter', 'blatt', 'hausaufgabe'] }
      ],
      model: 'Lieber Herr Braun,\nich habe heute um 11 Uhr einen Termin beim Arzt. Ich komme also später zum Kurs, um 12:30 Uhr. Können Sie bitte eine Kopie für mich machen?\nViele Grüße\n[Ihr Name]',
      modelEn: 'Dear Mr Braun, I have a doctor\'s appointment today at 11 am. So I will come to the course later, at 12:30. Can you please make a copy for me? Best wishes, [your name]' },
    { id: 's2-27', type: 'invite', task: 'Sie kochen am Samstag ein Essen aus Ihrem Land. Laden Sie Ihre Freundin Olga ein.',
      taskEn: 'On Saturday you are cooking a meal from your country. Invite your friend Olga.',
      points: [
        { de: 'Einladung zum Essen', en: 'Invite her to the meal', kw: ['koche', 'kochen', 'einladen', 'lade', 'einladung', 'zum essen'] },
        { de: 'Wann?', en: 'Say when', kw: ['samstag', 'uhr', 'um 1', 'um 2', 'abend'] },
        { de: 'Wer kommt noch?', en: 'Say who else is coming', kw: ['kommt auch', 'kommen auch', 'auch da', 'freund', 'schwester', 'bruder', 'kollegen'] }
      ],
      model: 'Liebe Olga,\nich koche am Samstag ein Essen aus Syrien und lade dich ein. Wir essen um 19 Uhr. Meine Schwester und ihr Mann kommen auch.\nBis bald\n[Ihr Name]',
      modelEn: 'Dear Olga, I am cooking a Syrian meal on Saturday and I invite you. We will eat at 7 pm. My sister and her husband are coming too. See you soon, [your name]' },
    { id: 's2-28', type: 'reply', task: 'Ihr Kollege Erik fragt: "Kommst du am Sonntag mit zum Fußballspiel?" Schreiben Sie Erik eine Antwort.',
      taskEn: 'Your colleague Erik asks: "Will you come with me to the football match on Sunday?" Write Erik a reply.',
      points: [
        { de: 'Ja, Sie kommen mit', en: 'Say yes, you will come', kw: ['komme gern', 'gern', 'komme mit', 'gute idee', 'super'] },
        { de: 'Wann und wo treffen?', en: 'Ask when and where you meet', kw: ['wann', 'treffen', 'wo treffen'] },
        { de: 'Karte: Preis?', en: 'Ask what the ticket costs', kw: ['kostet', 'karte', 'ticket', 'euro', 'preis', 'bezahle'] }
      ],
      model: 'Hallo Erik,\nja, ich komme gern mit! Ich war noch nie im Stadion. Wann und wo treffen wir uns? Was kostet die Karte? Ich bezahle sie natürlich selbst.\nViele Grüße\n[Ihr Name]',
      modelEn: 'Hello Erik, yes, I am happy to come along! I have never been to the stadium. When and where shall we meet? What does the ticket cost? Of course I will pay for it myself. Best wishes, [your name]' },
    { id: 's2-29', type: 'cancel', task: 'Sie haben morgen um 9 Uhr einen Termin im Bürgeramt. Ihr Auto ist kaputt. Schreiben Sie eine E-Mail an das Bürgeramt.',
      taskEn: 'You have an appointment at the citizens\' office tomorrow at 9 am. Your car is broken. Write an email to the citizens\' office.',
      points: [
        { de: 'Sie können nicht kommen', en: 'Say you cannot come', kw: ['nicht kommen', 'kann nicht', 'leider', 'absagen'] },
        { de: 'Warum?', en: 'Say why', kw: ['auto', 'kaputt', 'bus', 'krank'] },
        { de: 'Neuer Termin?', en: 'Ask for a new appointment', kw: ['neuen termin', 'neuer termin', 'anderen termin', 'nächste woche', 'montag', 'dienstag', 'mittwoch', 'freitag'] }
      ],
      model: 'Sehr geehrte Damen und Herren,\nich habe morgen um 9 Uhr einen Termin bei Ihnen. Leider kann ich nicht kommen. Mein Auto ist kaputt. Kann ich einen neuen Termin bekommen?\nMit freundlichen Grüßen\n[Ihr Name]',
      modelEn: 'Dear Sir or Madam, I have an appointment with you tomorrow at 9 am. Sadly I cannot come. My car is broken. Can I get a new appointment? Yours faithfully, [your name]' },
    { id: 's2-30', type: 'info', task: 'Sie möchten mit Ihrer Familie eine Stadtrundfahrt in Hamburg machen. Schreiben Sie eine E-Mail an die Firma "Hamburg-Tour".',
      taskEn: 'You want to do a city bus tour in Hamburg with your family. Write an email to the company "Hamburg-Tour".',
      points: [
        { de: 'Wann fährt der Bus?', en: 'Ask when the bus leaves', kw: ['wann', 'abfahrt', 'fährt', 'uhrzeit', 'beginnt'] },
        { de: 'Preis für Kinder?', en: 'Ask the price for children', kw: ['kostet', 'kosten', 'preis', 'euro'] },
        { de: 'Sprache?', en: 'Ask if the tour is also in English', kw: ['englisch', 'sprache', 'türkisch', 'spanisch', 'arabisch'] }
      ],
      model: 'Sehr geehrte Damen und Herren,\nwir möchten im Mai eine Stadtrundfahrt machen. Wann fährt der Bus am Samstag? Was kostet eine Karte für Kinder? Gibt es die Tour auch auf Englisch?\nMit freundlichen Grüßen\n[Ihr Name]',
      modelEn: 'Dear Sir or Madam, we would like to do a city tour in May. When does the bus leave on Saturday? What does a ticket for children cost? Is the tour also in English? Yours faithfully, [your name]' },
    { id: 's2-31', type: 'invite', task: 'Ihre Tochter Lina hat am Samstag Geburtstag und macht eine Party. Schreiben Sie an die Eltern von Linas Freund Tom, Familie Weber.',
      taskEn: 'Your daughter Lina has her birthday on Saturday and is having a party. Write to the parents of Lina\'s friend Tom, the Weber family.',
      points: [
        { de: 'Einladung', en: 'Invite Tom to the party', kw: ['einladen', 'lade', 'lädt', 'einladung', 'geburtstag', 'party'] },
        { de: 'Wann? Wo?', en: 'Say when and where', kw: ['samstag', 'sonntag', 'bei uns', 'park', 'von 1', 'nachmittag'] },
        { de: 'Abholen', en: 'Ask them to pick Tom up', kw: ['abholen', 'holen', 'hole', 'bringen'] }
      ],
      model: 'Liebe Familie Weber,\nunsere Tochter Lina hat Geburtstag. Sie lädt Tom zu ihrer Party ein. Die Party ist am Samstag von 15 bis 18 Uhr bei uns. Können Sie Tom um 18 Uhr abholen?\nViele Grüße\n[Ihr Name]',
      modelEn: 'Dear Weber family, our daughter Lina has her birthday. She invites Tom to her party. The party is on Saturday from 3 to 6 pm at our home. Can you pick Tom up at 6 pm? Best wishes, [your name]' },
    { id: 's2-32', type: 'late', task: 'Sie fahren nächste Woche zwei Wochen in Urlaub. Schreiben Sie Ihrer Nachbarin, Frau Schulz.',
      taskEn: 'Next week you are going on holiday for two weeks. Write to your neighbour, Ms Schulz.',
      points: [
        { de: 'Urlaub: wann, wie lange?', en: 'Say when you go away and for how long', kw: ['urlaub', 'reise', 'fahre', 'weg', 'nicht da', 'wochen'] },
        { de: 'Bitte: Blumen', en: 'Ask her to water your plants', kw: ['blumen', 'pflanzen', 'wasser', 'gießen'] },
        { de: 'Schlüssel', en: 'Say when you bring her the key', kw: ['schlüssel', 'bringe', 'gebe', 'werfe'] }
      ],
      model: 'Liebe Frau Schulz,\nich fahre am Montag für zwei Wochen in Urlaub. Können Sie bitte meinen Blumen Wasser geben? Ich bringe Ihnen am Sonntag den Schlüssel.\nVielen Dank und viele Grüße\n[Ihr Name]',
      modelEn: 'Dear Ms Schulz, on Monday I am going on holiday for two weeks. Can you please water my plants? I will bring you the key on Sunday. Many thanks and best wishes, [your name]' },
    { id: 's2-33', type: 'info', task: 'Sie möchten in der Stadtbibliothek Bücher ausleihen. Schreiben Sie eine E-Mail an die Bibliothek.',
      taskEn: 'You want to borrow books from the city library. Write an email to the library.',
      points: [
        { de: 'Ausweis?', en: 'Ask what you need for a library card', kw: ['ausweis', 'brauche', 'karte', 'anmelden', 'pass'] },
        { de: 'Öffnungszeiten am Samstag?', en: 'Ask if it is open on Saturday', kw: ['samstag', 'geöffnet', 'offen', 'öffnungszeit', 'wann'] },
        { de: 'Bücher auf Englisch?', en: 'Ask about books in English (or your language)', kw: ['englisch', 'englische', 'bücher auf', 'türkisch', 'arabisch', 'meiner sprache'] }
      ],
      model: 'Sehr geehrte Damen und Herren,\nich möchte bei Ihnen Bücher ausleihen. Was brauche ich für einen Ausweis? Ist die Bibliothek am Samstag geöffnet? Haben Sie auch Bücher auf Englisch?\nMit freundlichen Grüßen\n[Ihr Name]',
      modelEn: 'Dear Sir or Madam, I would like to borrow books from you. What do I need for a library card? Is the library open on Saturday? Do you also have books in English? Yours faithfully, [your name]' },
    { id: 's2-34', type: 'cancel', task: 'Sie haben am Donnerstag um 17 Uhr einen Termin mit der Lehrerin von Ihrem Sohn, Frau Koch. Sie müssen an dem Tag lange arbeiten. Schreiben Sie Frau Koch.',
      taskEn: 'You have an appointment with your son\'s teacher, Ms Koch, on Thursday at 5 pm. You have to work late that day. Write to Ms Koch.',
      points: [
        { de: 'Termin geht nicht', en: 'Say you cannot come to the appointment', kw: ['nicht kommen', 'kann nicht', 'geht nicht', 'leider', 'absagen', 'verschieben'] },
        { de: 'Warum?', en: 'Say why', kw: ['arbeit', 'arbeite', 'krank', 'reise'] },
        { de: 'Neuer Termin', en: 'Suggest a new time', kw: ['montag', 'dienstag', 'mittwoch', 'freitag', 'nächste woche', 'neuen termin', 'anderen tag'] }
      ],
      model: 'Liebe Frau Koch,\nam Donnerstag um 17 Uhr kann ich leider nicht kommen. Ich muss an dem Tag lange arbeiten. Geht es auch am Freitag um 16 Uhr?\nViele Grüße\n[Ihr Name]',
      modelEn: 'Dear Ms Koch, sadly I cannot come on Thursday at 5 pm. I have to work late that day. Is Friday at 4 pm also possible? Best wishes, [your name]' },
    { id: 's2-35', type: 'info', task: 'Ihr Fahrrad ist kaputt. Schreiben Sie eine E-Mail an den Fahrradladen "Radhaus".',
      taskEn: 'Your bike is broken. Write an email to the bike shop "Radhaus".',
      points: [
        { de: 'Problem', en: 'Say what is wrong with the bike', kw: ['kaputt', 'licht', 'bremse', 'reifen', 'geht nicht'] },
        { de: 'Reparatur: wann?', en: 'Ask when they can repair it', kw: ['wann', 'reparier', 'heute', 'morgen', 'fertig'] },
        { de: 'Preis?', en: 'Ask what it costs', kw: COST }
      ],
      model: 'Sehr geehrte Damen und Herren,\nmein Fahrrad ist kaputt. Das Licht geht nicht. Ich brauche das Fahrrad jeden Tag für die Arbeit. Wann können Sie es reparieren? Was kostet das?\nMit freundlichen Grüßen\n[Ihr Name]',
      modelEn: 'Dear Sir or Madam, my bike is broken. The light does not work. I need the bike every day for work. When can you repair it? What does that cost? Yours faithfully, [your name]' },
    { id: 's2-36', type: 'invite', task: 'Ihr Freund Lukas wohnt in Wien. Sie wohnen in Hamburg. Laden Sie Lukas zu sich ein.',
      taskEn: 'Your friend Lukas lives in Vienna. You live in Hamburg. Invite Lukas to stay with you.',
      points: [
        { de: 'Einladung', en: 'Invite him to visit you', kw: ['besuch', 'einladen', 'lade', 'zu mir'] },
        { de: 'Wann?', en: 'Ask or say when', kw: ['juni', 'juli', 'august', 'mai', 'wochenende', 'ferien', 'zeit'] },
        { de: 'Was machen Sie zusammen?', en: 'Say what you can do together', kw: ['zusammen', 'hafen', 'museum', 'zeige', 'stadt', 'schwimmen'] }
      ],
      model: 'Lieber Lukas,\nbesuch mich doch mal in Hamburg! Hast du im Juli Zeit? Wir können zusammen den Hafen ansehen und Fisch essen.\nViele Grüße\n[Ihr Name]',
      modelEn: 'Dear Lukas, come and visit me in Hamburg some time! Are you free in July? We can see the harbour together and eat fish. Best wishes, [your name]' },
    { id: 's2-37', type: 'reply', task: 'Ihre Deutschlehrerin, Frau Albrecht, macht am letzten Kurstag ein Fest. Alle sollen etwas zu essen mitbringen. Schreiben Sie Frau Albrecht eine Antwort.',
      taskEn: 'Your German teacher, Ms Albrecht, is having a party on the last day of the course. Everyone should bring something to eat. Write Ms Albrecht a reply.',
      points: [
        { de: 'Sie kommen', en: 'Say you will come', kw: ['komme gern', 'gern', 'ich komme', 'dabei'] },
        { de: 'Was bringen Sie mit?', en: 'Say what you will bring', kw: ['bringe', 'mitbringen', 'kuchen', 'salat', 'suppe', 'brot'] },
        { de: 'Hilfe anbieten', en: 'Offer to help', kw: ['helfen', 'hilfe', 'helfe'] }
      ],
      model: 'Liebe Frau Albrecht,\nvielen Dank für die Einladung. Ich komme sehr gern zum Fest. Ich bringe eine Suppe aus meinem Land mit. Kann ich Ihnen auch beim Aufräumen helfen?\nViele Grüße\n[Ihr Name]',
      modelEn: 'Dear Ms Albrecht, thank you very much for the invitation. I will be very happy to come to the party. I will bring a soup from my country. Can I also help you to tidy up? Best wishes, [your name]' },
    { id: 's2-38', type: 'other', task: 'Ihre Nachbarin, Frau Lehmann, hat Ihnen beim Umzug geholfen. Schreiben Sie ihr eine Karte.',
      taskEn: 'Your neighbour, Ms Lehmann, helped you with your move. Write her a card.',
      points: [
        { de: 'Dank', en: 'Thank her for her help', kw: ['danke', 'dank', 'hilfe', 'geholfen'] },
        { de: 'Einladung zum Kaffee', en: 'Invite her for coffee', kw: ['kaffee', 'einladen', 'lade', 'kuchen', 'tee'] },
        { de: 'Wann?', en: 'Suggest a time', kw: DAYS.concat(['uhr']) }
      ],
      model: 'Liebe Frau Lehmann,\nvielen Dank für Ihre Hilfe beim Umzug! Ich möchte Sie gern zu Kaffee und Kuchen einladen. Haben Sie am Sonntag um 15 Uhr Zeit?\nViele Grüße\n[Ihr Name]',
      modelEn: 'Dear Ms Lehmann, thank you very much for your help with the move! I would like to invite you for coffee and cake. Are you free on Sunday at 3 pm? Best wishes, [your name]' }
  );
})(window.A1DATA);
