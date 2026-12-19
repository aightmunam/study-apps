/* lesen: Lesen Teil 1 (emails and notes), Teil 2 (situation and 2 ads), Teil 3 (signs). All items are original. */
(function (A1DATA) {

/* Lesen Teil 3, batch 1: opening hours, closed days, holidays, moved offices, changed times. */
A1DATA.lesen[3].push(
  { id: 'l3-001', where: 'An der Tür eines Fahrradladens', whereEn: 'On the door of a bicycle shop',
    sign: 'Fahrrad Weber\nMo.-Fr. 10.00-18.30 Uhr\nSa. 10.00-14.00 Uhr\nSonntag geschlossen',
    signEn: 'Weber bicycles. Mon to Fri 10 am to 6.30 pm. Sat 10 am to 2 pm. Closed on Sunday.',
    s: 'Sie können am Samstag um 16 Uhr ein Fahrrad kaufen.', sEn: 'You can buy a bicycle on Saturday at 4 pm.', key: 'Sa. 10.00-14.00 Uhr', c: false },
  { id: 'l3-002', where: 'An der Tür einer Bäckerei', whereEn: 'On the door of a bakery',
    sign: 'Bäckerei Schulz\nWir machen Urlaub!\nVom 1. bis 14. August geschlossen.\nAb 15. August sind wir wieder für Sie da.',
    signEn: 'Schulz bakery. We are on holiday! Closed from 1 to 14 August. From 15 August we are here for you again.',
    s: 'Die Bäckerei ist zwei Wochen geschlossen.', sEn: 'The bakery is closed for two weeks.', key: 'Vom 1. bis 14. August geschlossen', c: true },
  { id: 'l3-003', where: 'An der Tür eines Fitnessstudios', whereEn: 'On the door of a gym',
    sign: 'Fit & Gesund\nWir sind umgezogen!\nSie finden uns jetzt in der Lindenallee 4, neben dem Supermarkt.',
    signEn: 'Fit & Gesund. We have moved! You can now find us at Lindenallee 4, next to the supermarket.',
    s: 'Das Fitnessstudio ist jetzt in der Lindenallee.', sEn: 'The gym is now in Lindenallee.', key: 'Lindenallee 4', c: true },
  { id: 'l3-004', where: 'An der Tür einer Arztpraxis', whereEn: 'On the door of a doctor\'s practice',
    sign: 'Praxis Dr. Yilmaz\nVom 22.12. bis 6.1. Urlaub\nVertretung: Dr. Klein, Marktplatz 3',
    signEn: 'Dr Yilmaz\'s practice. On holiday from 22 December to 6 January. Covering doctor: Dr Klein, Marktplatz 3.',
    s: 'Im Urlaub von Dr. Yilmaz können Sie zu Dr. Klein gehen.', sEn: 'While Dr Yilmaz is on holiday, you can go to Dr Klein.', key: 'Vertretung: Dr. Klein', c: true },
  { id: 'l3-005', where: 'Am Eingang vom Tierpark', whereEn: 'At the entrance of the zoo',
    sign: 'Tierpark Neustadt\nÖffnungszeiten an Silvester und Neujahr:\n31.12.: 9 bis 14 Uhr\n1.1.: geschlossen',
    signEn: 'Neustadt zoo. Opening hours on New Year\'s Eve and New Year\'s Day: 31 December: 9 am to 2 pm. 1 January: closed.',
    s: 'Am 1. Januar ist der Tierpark geöffnet.', sEn: 'The zoo is open on 1 January.', key: '1.1.: geschlossen', c: false },
  { id: 'l3-006', where: 'Am Fenster eines Restaurants', whereEn: 'In the window of a restaurant',
    sign: 'Liebe Gäste,\nwir renovieren.\nDas Restaurant ist bis 15. März geschlossen.\nAb 16. März sind wir wieder da.',
    signEn: 'Dear guests, we are renovating. The restaurant is closed until 15 March. From 16 March we are back.',
    s: 'Sie können am 10. März im Restaurant essen.', sEn: 'You can eat in the restaurant on 10 March.', key: 'bis 15. März geschlossen', c: false },
  { id: 'l3-007', where: 'Am Eingang vom Supermarkt', whereEn: 'At the entrance of the supermarket',
    sign: 'Supermarkt Frisch\nÖffnungszeiten:\nMo.-Sa. 7-22 Uhr',
    signEn: 'Frisch supermarket. Opening hours: Mon to Sat 7 am to 10 pm.',
    s: 'Der Supermarkt ist am Sonntag geöffnet.', sEn: 'The supermarket is open on Sunday.', key: 'Mo.-Sa. 7-22 Uhr', c: false },
  { id: 'l3-008', where: 'An der Tür einer Apotheke', whereEn: 'On the door of a pharmacy',
    sign: 'Apotheke am Markt\nMo.-Fr. 8-18.30 Uhr\nMittagspause: 13-14.30 Uhr',
    signEn: 'Pharmacy at the market. Mon to Fri 8 am to 6.30 pm. Lunch break: 1 pm to 2.30 pm.',
    s: 'Um 13.30 Uhr ist die Apotheke geschlossen.', sEn: 'At 1.30 pm the pharmacy is closed.', key: 'Mittagspause: 13-14.30 Uhr', c: true },
  { id: 'l3-009', where: 'An der Tür einer Bank', whereEn: 'On the door of a bank',
    sign: 'Sparkasse\nMo, Di, Fr 9-16 Uhr\nDo 9-18 Uhr\nMi geschlossen',
    signEn: 'Savings bank. Mon, Tue, Fri 9 am to 4 pm. Thu 9 am to 6 pm. Wed closed.',
    s: 'Am Donnerstag ist die Bank bis 18 Uhr geöffnet.', sEn: 'On Thursday the bank is open until 6 pm.', key: 'Do 9-18 Uhr', c: true },
  { id: 'l3-010', where: 'Am alten Bürgeramt', whereEn: 'At the old citizens\' office',
    sign: 'Bürgeramt\nAb 1. Juni finden Sie uns im Rathaus, Zimmer 104.',
    signEn: 'Citizens\' office. From 1 June you will find us in the town hall, room 104.',
    s: 'Das Bürgeramt ist ab Juni im Rathaus.', sEn: 'From June the citizens\' office is in the town hall.', key: 'im Rathaus, Zimmer 104', c: true },
  { id: 'l3-011', where: 'In der Stadtbibliothek', whereEn: 'In the town library',
    sign: 'Stadtbibliothek\nIn den Sommerferien:\nDi.-Fr. 10-16 Uhr\nSa. und Mo. geschlossen',
    signEn: 'Town library. In the summer holidays: Tue to Fri 10 am to 4 pm. Sat and Mon closed.',
    s: 'In den Sommerferien ist die Bibliothek am Samstag geöffnet.', sEn: 'In the summer holidays the library is open on Saturday.', key: 'Sa. und Mo. geschlossen', c: false },
  { id: 'l3-012', where: 'An einem Blumengeschäft', whereEn: 'At a flower shop',
    sign: 'Blumen Rosa\nMo.-Sa. 8-18 Uhr\nSonntag 10-12 Uhr',
    signEn: 'Rosa flowers. Mon to Sat 8 am to 6 pm. Sunday 10 am to 12 noon.',
    s: 'Am Sonntagnachmittag können Sie hier Blumen kaufen.', sEn: 'You can buy flowers here on Sunday afternoon.', key: 'Sonntag 10-12 Uhr', c: false },
  { id: 'l3-013', where: 'An der Tür vom Sekretariat einer Schule', whereEn: 'On the door of a school office',
    sign: 'Sekretariat\nMo.-Do. 8-12 Uhr\nFreitag geschlossen',
    signEn: 'School office. Mon to Thu 8 am to 12 noon. Closed on Friday.',
    s: 'Sie können am Freitag ins Sekretariat gehen.', sEn: 'You can go to the school office on Friday.', key: 'Freitag geschlossen', c: false },
  { id: 'l3-014', where: 'Am Haupteingang vom Museum', whereEn: 'At the main entrance of the museum',
    sign: 'Der Haupteingang ist geschlossen.\nBitte benutzen Sie den Eingang in der Parkstraße.',
    signEn: 'The main entrance is closed. Please use the entrance in Parkstraße.',
    s: 'Sie müssen den Eingang in der Parkstraße nehmen.', sEn: 'You have to take the entrance in Parkstraße.', key: 'den Eingang in der Parkstraße', c: true },
  { id: 'l3-015', where: 'An der Tür einer Pizzeria', whereEn: 'On the door of a pizzeria',
    sign: 'Pizzeria Roma\nDi.-So. 11.30-23 Uhr\nMontag Ruhetag',
    signEn: 'Pizzeria Roma. Tue to Sun 11.30 am to 11 pm. Closed on Mondays.',
    s: 'Die Pizzeria ist am Montag geschlossen.', sEn: 'The pizzeria is closed on Monday.', key: 'Montag Ruhetag', c: true },
  { id: 'l3-016', where: 'An der Tür eines Schuhgeschäfts', whereEn: 'On the door of a shoe shop',
    sign: 'Heute schließen wir schon um 16 Uhr.\nMorgen wieder normal: 9-19 Uhr.',
    signEn: 'Today we already close at 4 pm. Tomorrow normal hours again: 9 am to 7 pm.',
    s: 'Das Geschäft ist heute bis 19 Uhr geöffnet.', sEn: 'The shop is open until 7 pm today.', key: 'Heute schließen wir schon um 16 Uhr', c: false },
  { id: 'l3-017', where: 'Im Bahnhof', whereEn: 'In the station',
    sign: 'Fahrkartenschalter\nMo.-So. 6-22 Uhr\nNach 22 Uhr: Fahrkarten am Automaten',
    signEn: 'Ticket office. Mon to Sun 6 am to 10 pm. After 10 pm: tickets from the machine.',
    s: 'Um 23 Uhr können Sie am Automaten eine Fahrkarte kaufen.', sEn: 'At 11 pm you can buy a ticket from the machine.', key: 'Nach 22 Uhr: Fahrkarten am Automaten', c: true },
  { id: 'l3-018', where: 'An der Tür eines Reisebüros', whereEn: 'On the door of a travel agency',
    sign: 'Reisebüro Sonne\nVom 24.12. bis 1.1. geschlossen.\nAb 2. Januar sind wir wieder da.',
    signEn: 'Sonne travel agency. Closed from 24 December to 1 January. From 2 January we are back.',
    s: 'Am 28. Dezember ist das Reisebüro geöffnet.', sEn: 'The travel agency is open on 28 December.', key: 'Vom 24.12. bis 1.1. geschlossen', c: false },
  { id: 'l3-019', where: 'Am Eingang vom Hallenbad', whereEn: 'At the entrance of the indoor pool',
    sign: 'Hallenbad\nMo.-So. 7-21 Uhr\nDienstag 18-21 Uhr: nur für Frauen',
    signEn: 'Indoor pool. Mon to Sun 7 am to 9 pm. Tuesday 6 pm to 9 pm: women only.',
    s: 'Am Dienstagabend können Männer ins Hallenbad gehen.', sEn: 'Men can go to the indoor pool on Tuesday evening.', key: 'nur für Frauen', c: false },
  { id: 'l3-020', where: 'An einem Kiosk', whereEn: 'At a kiosk',
    sign: 'Kiosk am Park\nJeden Tag 6 bis 23 Uhr, auch am Sonntag',
    signEn: 'Kiosk by the park. Every day 6 am to 11 pm, also on Sunday.',
    s: 'Der Kiosk ist auch am Sonntag geöffnet.', sEn: 'The kiosk is also open on Sunday.', key: 'auch am Sonntag', c: true },
  { id: 'l3-021', where: 'An der Tür eines Cafés', whereEn: 'On the door of a café',
    sign: 'Café Mond\nNeue Öffnungszeiten ab 1. Oktober:\nMo.-Fr. 8-18 Uhr\nSa.-So. 10-18 Uhr',
    signEn: 'Café Mond. New opening hours from 1 October: Mon to Fri 8 am to 6 pm. Sat to Sun 10 am to 6 pm.',
    s: 'Ab Oktober öffnet das Café am Samstag um 8 Uhr.', sEn: 'From October the café opens at 8 am on Saturday.', key: 'Sa.-So. 10-18 Uhr', c: false },
  { id: 'l3-022', where: 'An der Tür einer Arztpraxis', whereEn: 'On the door of a doctor\'s practice',
    sign: 'Praxis Dr. Hoffmann\nSprechstunde:\nMo.-Fr. 8-12 Uhr\nMo. und Do. auch 15-18 Uhr',
    signEn: 'Dr Hoffmann\'s practice. Consultation hours: Mon to Fri 8 am to 12 noon. Mon and Thu also 3 pm to 6 pm.',
    s: 'Am Donnerstagnachmittag hat der Arzt Sprechstunde.', sEn: 'The doctor has consultation hours on Thursday afternoon.', key: 'Mo. und Do. auch 15-18 Uhr', c: true },
  { id: 'l3-023', where: 'An der alten Post', whereEn: 'At the old post office',
    sign: 'Die Post ist umgezogen.\nSie finden uns jetzt im Supermarkt Frisch, Bahnhofstraße 7.',
    signEn: 'The post office has moved. You will now find us in the Frisch supermarket, Bahnhofstraße 7.',
    s: 'Die Post ist jetzt in einem Supermarkt.', sEn: 'The post office is now in a supermarket.', key: 'im Supermarkt Frisch', c: true },
  { id: 'l3-024', where: 'Am Fenster eines Friseurs', whereEn: 'In the window of a hairdresser',
    sign: 'Friseur Haarscharf\nDi.-Fr. 9-18 Uhr\nSa. 8-13 Uhr\nMontag geschlossen',
    signEn: 'Haarscharf hairdresser. Tue to Fri 9 am to 6 pm. Sat 8 am to 1 pm. Closed on Monday.',
    s: 'Sie können am Samstagvormittag zum Friseur gehen.', sEn: 'You can go to the hairdresser on Saturday morning.', key: 'Sa. 8-13 Uhr', c: true },
  { id: 'l3-025', where: 'An der Tür eines Büros', whereEn: 'On the door of an office',
    sign: 'Heute geschlossen.\nMorgen sind wir wieder da.\nTel. 0711 48 22 90',
    signEn: 'Closed today. Tomorrow we are back. Tel. 0711 48 22 90.',
    s: 'Das Büro ist morgen geöffnet.', sEn: 'The office is open tomorrow.', key: 'Morgen sind wir wieder da', c: true },
  { id: 'l3-026', where: 'Auf dem Marktplatz', whereEn: 'On the market square',
    sign: 'Wochenmarkt\nJeden Mittwoch und Samstag\n7-13 Uhr',
    signEn: 'Weekly market. Every Wednesday and Saturday, 7 am to 1 pm.',
    s: 'Der Markt ist jeden Donnerstag.', sEn: 'The market is every Thursday.', key: 'Jeden Mittwoch und Samstag', c: false },
  { id: 'l3-027', where: 'An der Bushaltestelle', whereEn: 'At the bus stop',
    sign: 'Am Samstag ist Stadtfest.\nDie Linie 5 fährt an diesem Tag nicht.\nBitte nehmen Sie die Linie 7.',
    signEn: 'On Saturday there is a town festival. Line 5 does not run on this day. Please take line 7.',
    s: 'Am Samstag können Sie mit der Linie 5 fahren.', sEn: 'On Saturday you can travel on line 5.', key: 'Die Linie 5 fährt an diesem Tag nicht', c: false },
  { id: 'l3-028', where: 'An der Touristeninformation', whereEn: 'At the tourist information office',
    sign: 'Touristeninformation\nApril-Oktober: jeden Tag 9-18 Uhr\nNovember-März: Mo.-Fr. 10-16 Uhr',
    signEn: 'Tourist information. April to October: every day 9 am to 6 pm. November to March: Mon to Fri 10 am to 4 pm.',
    s: 'Im Januar ist die Touristeninformation am Wochenende geschlossen.', sEn: 'In January the tourist information office is closed at the weekend.', key: 'November-März: Mo.-Fr. 10-16 Uhr', c: true },
  { id: 'l3-029', where: 'An der Tür eines Gasthauses', whereEn: 'On the door of an inn',
    sign: 'Gasthaus Linde\nSonntag: Mittagessen 12-15 Uhr\nSonntagabend geschlossen',
    signEn: 'Linde inn. Sunday: lunch 12 noon to 3 pm. Closed on Sunday evening.',
    s: 'Am Sonntagabend können Sie im Gasthaus essen.', sEn: 'You can eat at the inn on Sunday evening.', key: 'Sonntagabend geschlossen', c: false },
  { id: 'l3-030', where: 'Im Hausflur', whereEn: 'In the hallway of a block of flats',
    sign: 'Hausverwaltung Meier\nSprechzeit: Dienstag 16-18 Uhr\nim Büro, Erdgeschoss',
    signEn: 'Meier property management. Office hours: Tuesday 4 pm to 6 pm, in the office on the ground floor.',
    s: 'Sie können am Dienstagnachmittag mit der Hausverwaltung sprechen.', sEn: 'You can talk to the property management on Tuesday afternoon.', key: 'Dienstag 16-18 Uhr', c: true },
  { id: 'l3-031', where: 'Am Eingang vom Fitnessstudio', whereEn: 'At the entrance of the gym',
    sign: 'Fitnessstudio Aktiv\nMo.-Fr. 6-23 Uhr\nSa., So. und an Feiertagen 10-16 Uhr',
    signEn: 'Aktiv gym. Mon to Fri 6 am to 11 pm. Sat, Sun and on public holidays 10 am to 4 pm.',
    s: 'An Feiertagen ist das Fitnessstudio geschlossen.', sEn: 'The gym is closed on public holidays.', key: 'an Feiertagen 10-16 Uhr', c: false },
  { id: 'l3-032', where: 'An der Kasse im Supermarkt', whereEn: 'At the checkout in the supermarket',
    sign: 'Liebe Kunden,\nam 24.12. und 31.12. schließen wir um 14 Uhr.',
    signEn: 'Dear customers, on 24 December and 31 December we close at 2 pm.',
    s: 'Am 24. Dezember können Sie bis 14 Uhr einkaufen.', sEn: 'On 24 December you can shop until 2 pm.', key: 'schließen wir um 14 Uhr', c: true },
  { id: 'l3-033', where: 'Im Kaufhaus, im 1. Stock', whereEn: 'In the department store, on the 1st floor',
    sign: 'Die Information ist jetzt im Erdgeschoss, neben dem Eingang.',
    signEn: 'The information desk is now on the ground floor, next to the entrance.',
    s: 'Die Information ist im ersten Stock.', sEn: 'The information desk is on the first floor.', key: 'im Erdgeschoss', c: false },
  { id: 'l3-034', where: 'In der Volkshochschule', whereEn: 'In the adult education centre',
    sign: 'Kasse\nGeöffnet: Mo. und Mi. 10-12 Uhr',
    signEn: 'Cash desk. Open: Mon and Wed 10 am to 12 noon.',
    s: 'Sie können am Mittwoch um 11 Uhr an der Kasse bezahlen.', sEn: 'You can pay at the cash desk on Wednesday at 11 am.', key: 'Mo. und Mi. 10-12 Uhr', c: true },
  { id: 'l3-035', where: 'In einem Waschsalon', whereEn: 'In a launderette',
    sign: 'Waschsalon\nJeden Tag 6-22 Uhr\nLetzte Wäsche: 21 Uhr',
    signEn: 'Launderette. Every day 6 am to 10 pm. Last wash: 9 pm.',
    s: 'Sie können um 21.30 Uhr noch Wäsche waschen.', sEn: 'You can still do your washing at 9.30 pm.', key: 'Letzte Wäsche: 21 Uhr', c: false },
  { id: 'l3-036', where: 'An der Tür einer Zahnarztpraxis', whereEn: 'On the door of a dental practice',
    sign: 'Zahnarzt Dr. Berg\nMo.-Fr. 8-12 Uhr\nMo., Di., Do. 14-18 Uhr',
    signEn: 'Dentist Dr Berg. Mon to Fri 8 am to 12 noon. Mon, Tue, Thu 2 pm to 6 pm.',
    s: 'Am Mittwochnachmittag ist die Praxis geöffnet.', sEn: 'The practice is open on Wednesday afternoon.', key: 'Mo., Di., Do. 14-18 Uhr', c: false },
  { id: 'l3-037', where: 'Am Fenster eines leeren Geschäfts', whereEn: 'In the window of an empty shop',
    sign: 'Wir sind umgezogen!\nSie finden uns jetzt gegenüber, im Haus Nr. 15.',
    signEn: 'We have moved! You will now find us opposite, in house no. 15.',
    s: 'Das Geschäft ist jetzt in einer anderen Stadt.', sEn: 'The shop is now in another town.', key: 'jetzt gegenüber', c: false },
  { id: 'l3-038', where: 'An der Tür der Stadtbibliothek', whereEn: 'On the door of the town library',
    sign: 'Am Sonntag ist die Bibliothek geschlossen.\nBücher zurückgeben: Sie können sie immer in den Kasten neben der Tür legen.',
    signEn: 'The library is closed on Sunday. Returning books: you can always put them in the box next to the door.',
    s: 'Am Sonntag können Sie Bücher in den Kasten neben der Tür legen.', sEn: 'On Sunday you can put books in the box next to the door.', key: 'immer in den Kasten neben der Tür', c: true },
  { id: 'l3-039', where: 'Am Fenster eines Fahrradladens', whereEn: 'In the window of a bike shop',
    sign: 'Im Juli und August:\nMo.-Fr. 10-18 Uhr\nSamstag geschlossen',
    signEn: 'In July and August: Mon to Fri 10 am to 6 pm. Closed on Saturday.',
    s: 'Im August können Sie hier am Samstag ein Fahrrad kaufen.', sEn: 'In August you can buy a bike here on Saturday.', key: 'Samstag geschlossen', c: false },
  { id: 'l3-040', where: 'Am Eingang vom Bürgeramt', whereEn: 'At the entrance of the citizens\' office',
    sign: 'Bürgeramt\nNur mit Termin!\nTermine: Tel. 030 12 34 56',
    signEn: 'Citizens\' office. Appointments only! Appointments: Tel. 030 12 34 56.',
    s: 'Sie brauchen für das Bürgeramt einen Termin.', sEn: 'You need an appointment for the citizens\' office.', key: 'Nur mit Termin', c: true }
);

/* Lesen Teil 3, batch 2: more hours, then house rules, transport, prices, offers, courses. */
A1DATA.lesen[3].push(
  { id: 'l3-041', where: 'An einem Eiscafé', whereEn: 'At an ice cream café',
    sign: 'Eiscafé Venezia\nVon November bis Februar geschlossen.\nAb 1. März wieder geöffnet!',
    signEn: 'Venezia ice cream café. Closed from November to February. Open again from 1 March!',
    s: 'Im Dezember können Sie im Eiscafé Eis essen.', sEn: 'In December you can eat ice cream at the café.', key: 'Von November bis Februar geschlossen', c: false },
  { id: 'l3-042', where: 'Im Rathaus', whereEn: 'In the town hall',
    sign: 'Fundbüro\nZimmer 8\nDi. und Do. 9-12 Uhr',
    signEn: 'Lost property office. Room 8. Tue and Thu 9 am to 12 noon.',
    s: 'Das Fundbüro ist am Donnerstagvormittag geöffnet.', sEn: 'The lost property office is open on Thursday morning.', key: 'Di. und Do. 9-12 Uhr', c: true },
  { id: 'l3-043', where: 'In einer Firma', whereEn: 'In a company',
    sign: 'Kantine\nMittagessen: Mo.-Do. 11.30-14 Uhr\nFreitag nur bis 13 Uhr',
    signEn: 'Canteen. Lunch: Mon to Thu 11.30 am to 2 pm. Friday only until 1 pm.',
    s: 'Am Freitag gibt es bis 14 Uhr Mittagessen.', sEn: 'On Friday there is lunch until 2 pm.', key: 'Freitag nur bis 13 Uhr', c: false },
  { id: 'l3-044', where: 'An der Tür einer Arztpraxis', whereEn: 'On the door of a doctor\'s practice',
    sign: 'Am Freitag, 3. Mai, ist die Praxis geschlossen.\nNotdienst: Tel. 116 117',
    signEn: 'On Friday, 3 May, the practice is closed. Emergency service: Tel. 116 117.',
    s: 'Die Praxis ist am 3. Mai geöffnet.', sEn: 'The practice is open on 3 May.', key: 'ist die Praxis geschlossen', c: false },
  { id: 'l3-045', where: 'Am Eingang eines Elektromarkts', whereEn: 'At the entrance of an electronics store',
    sign: 'Langer Samstag!\nHeute bis 20 Uhr geöffnet.',
    signEn: 'Late Saturday! Open until 8 pm today.',
    s: 'Heute können Sie um 19 Uhr noch einkaufen.', sEn: 'Today you can still go shopping at 7 pm.', key: 'Heute bis 20 Uhr geöffnet', c: true },
  { id: 'l3-046', where: 'Am Jugendzentrum', whereEn: 'At the youth centre',
    sign: 'Jugendzentrum\nMo.-Fr. 14-20 Uhr\nFür Jugendliche von 12 bis 18 Jahren',
    signEn: 'Youth centre. Mon to Fri 2 pm to 8 pm. For young people from 12 to 18 years.',
    s: 'Ein Kind mit 10 Jahren kann ins Jugendzentrum kommen.', sEn: 'A 10-year-old child can come to the youth centre.', key: 'von 12 bis 18 Jahren', c: false },
  { id: 'l3-047', where: 'An der Tür eines Cafés', whereEn: 'On the door of a café',
    sign: 'Heute Ruhetag.\nMorgen sind wir ab 11 Uhr wieder für Sie da.',
    signEn: 'Closed today. Tomorrow we are here for you again from 11 am.',
    s: 'Das Café öffnet morgen um 11 Uhr.', sEn: 'The café opens tomorrow at 11 am.', key: 'ab 11 Uhr', c: true },
  { id: 'l3-048', where: 'Im Krankenhaus', whereEn: 'In the hospital',
    sign: 'Bitte hier nicht telefonieren!\nTelefonieren Sie bitte nur in der Eingangshalle.',
    signEn: 'Please do not make phone calls here! Please make phone calls only in the entrance hall.',
    s: 'Sie dürfen im Krankenhaus überall telefonieren.', sEn: 'You may make phone calls everywhere in the hospital.', key: 'nur in der Eingangshalle', c: false },
  { id: 'l3-049', where: 'Im Erdgeschoss eines Bürohauses', whereEn: 'On the ground floor of an office building',
    sign: 'Der Aufzug ist kaputt.\nBitte nehmen Sie die Treppe.',
    signEn: 'The lift is broken. Please take the stairs.',
    s: 'Sie müssen zu Fuß nach oben gehen.', sEn: 'You have to walk up.', key: 'Bitte nehmen Sie die Treppe', c: true },
  { id: 'l3-050', where: 'An einer Tür im Kaufhaus', whereEn: 'On a door in the department store',
    sign: 'Diese Tür ist kaputt.\nBitte benutzen Sie die andere Tür.',
    signEn: 'This door is broken. Please use the other door.',
    s: 'Sie können durch diese Tür gehen.', sEn: 'You can go through this door.', key: 'Bitte benutzen Sie die andere Tür', c: false },
  { id: 'l3-051', where: 'Im Hausflur', whereEn: 'In the hallway of a block of flats',
    sign: 'Liebe Mieter,\nam Dienstag, 14. Mai, gibt es von 8 bis 12 Uhr kein Wasser.\nGrund: Reparaturen im Haus.',
    signEn: 'Dear tenants, on Tuesday, 14 May, there is no water from 8 am to 12 noon. Reason: repairs in the building.',
    s: 'Am Dienstagnachmittag gibt es kein Wasser.', sEn: 'There is no water on Tuesday afternoon.', key: 'von 8 bis 12 Uhr kein Wasser', c: false },
  { id: 'l3-052', where: 'Im Hausflur', whereEn: 'In the hallway of a block of flats',
    sign: 'Wohnung frei!\n3 Zimmer, 75 qm, 2. Stock\nBesichtigung: Samstag, 11 Uhr',
    signEn: 'Flat available! 3 rooms, 75 square metres, 2nd floor. Viewing: Saturday, 11 am.',
    s: 'Sie können die Wohnung am Samstag ansehen.', sEn: 'You can look at the flat on Saturday.', key: 'Besichtigung: Samstag, 11 Uhr', c: true },
  { id: 'l3-053', where: 'Im Supermarkt', whereEn: 'In the supermarket',
    sign: 'Angebot der Woche\nÄpfel aus Deutschland\n1 kg nur 1,99 Euro',
    signEn: 'Offer of the week. Apples from Germany. 1 kg only 1.99 euros.',
    s: 'Ein Kilo Äpfel kostet diese Woche 1,99 Euro.', sEn: 'A kilo of apples costs 1.99 euros this week.', key: '1 kg nur 1,99 Euro', c: true },
  { id: 'l3-054', where: 'Am Fahrkartenautomaten', whereEn: 'At the ticket machine',
    sign: 'Tageskarte für das Wochenende\nGilt für 2 Personen\nNur am Automaten',
    signEn: 'Day ticket for the weekend. Valid for 2 people. Only from the machine.',
    s: 'Sie können die Tageskarte im Bus kaufen.', sEn: 'You can buy the day ticket on the bus.', key: 'Nur am Automaten', c: false },
  { id: 'l3-055', where: 'An der Rezeption im Hotel', whereEn: 'At the hotel reception',
    sign: 'Von 23 bis 6 Uhr ist die Haustür zu.\nBitte nehmen Sie Ihren Schlüssel mit.',
    signEn: 'From 11 pm to 6 am the front door is closed. Please take your key with you.',
    s: 'In der Nacht brauchen Sie Ihren Schlüssel.', sEn: 'At night you need your key.', key: 'Von 23 bis 6 Uhr ist die Haustür zu', c: true },
  { id: 'l3-056', where: 'In der Volkshochschule', whereEn: 'In the adult education centre',
    sign: 'Deutschkurs A1\nMontag und Mittwoch\n18-19.30 Uhr\nRaum 12',
    signEn: 'German course A1. Monday and Wednesday, 6 pm to 7.30 pm. Room 12.',
    s: 'Der Kurs ist zweimal in der Woche.', sEn: 'The course is twice a week.', key: 'Montag und Mittwoch', c: true },
  { id: 'l3-057', where: 'Im Kulturverein', whereEn: 'At the culture club',
    sign: 'Filmabend\nFreitag, 20 Uhr\nEintritt frei',
    signEn: 'Film evening. Friday, 8 pm. Free entry.',
    s: 'Der Filmabend kostet 5 Euro.', sEn: 'The film evening costs 5 euros.', key: 'Eintritt frei', c: false },
  { id: 'l3-058', where: 'Am Fenster eines Restaurants', whereEn: 'In the window of a restaurant',
    sign: 'Restaurant Taj\nJeden Donnerstag: Indisches Buffet\n12,90 Euro pro Person',
    signEn: 'Taj restaurant. Every Thursday: Indian buffet. 12.90 euros per person.',
    s: 'Das Buffet gibt es einmal in der Woche.', sEn: 'The buffet is on once a week.', key: 'Jeden Donnerstag', c: true },
  { id: 'l3-059', where: 'An der Straßenbahnhaltestelle', whereEn: 'At the tram stop',
    sign: 'Am 3. und 4. Juni fährt hier keine Straßenbahn.\nBitte nehmen Sie den Bus.',
    signEn: 'On 3 and 4 June no tram runs here. Please take the bus.',
    s: 'Am 4. Juni fährt hier keine Straßenbahn.', sEn: 'On 4 June no tram runs here.', key: 'Am 3. und 4. Juni fährt hier keine Straßenbahn', c: true },
  { id: 'l3-060', where: 'An einer Tür im Supermarkt', whereEn: 'On a door in the supermarket',
    sign: 'Kein Eingang!\nNur für Personal.',
    signEn: 'No entry! Staff only.',
    s: 'Kunden dürfen durch diese Tür gehen.', sEn: 'Customers may go through this door.', key: 'Nur für Personal', c: false },
  { id: 'l3-061', where: 'An der Tür einer Bäckerei', whereEn: 'On the door of a bakery',
    sign: 'Hunde bitte draußen lassen.\nDanke!',
    signEn: 'Please leave dogs outside. Thank you!',
    s: 'Sie dürfen Ihren Hund mit in die Bäckerei nehmen.', sEn: 'You may take your dog into the bakery.', key: 'Hunde bitte draußen lassen', c: false },
  { id: 'l3-062', where: 'In einer Firma', whereEn: 'In a company',
    sign: 'Getränkeautomat\nKaffee: 1 Euro\nWasser: 1,50 Euro\nDer Automat nimmt nur Münzen.',
    signEn: 'Drinks machine. Coffee: 1 euro. Water: 1.50 euros. The machine only takes coins.',
    s: 'Sie können am Automaten mit Karte bezahlen.', sEn: 'You can pay by card at the machine.', key: 'Der Automat nimmt nur Münzen', c: false },
  { id: 'l3-063', where: 'Am Eingang vom Gemeindehaus', whereEn: 'At the entrance of the community hall',
    sign: 'Spieleabend für alle\nJeden Donnerstag, 18-21 Uhr\nEintritt frei',
    signEn: 'Games evening for everyone. Every Thursday, 6 pm to 9 pm. Free entry.',
    s: 'Der Spieleabend ist jeden Donnerstagabend.', sEn: 'The games evening is every Thursday evening.', key: 'Jeden Donnerstag, 18-21 Uhr', c: true },
  { id: 'l3-064', where: 'An der Kasse im Kino', whereEn: 'At the cinema ticket desk',
    sign: 'Preise\nKinder bis 12 Jahre: 5 Euro\nErwachsene: 9 Euro',
    signEn: 'Prices. Children up to 12 years: 5 euros. Adults: 9 euros.',
    s: 'Ein Kind mit 10 Jahren bezahlt 9 Euro.', sEn: 'A 10-year-old child pays 9 euros.', key: 'Kinder bis 12 Jahre: 5 Euro', c: false },
  { id: 'l3-065', where: 'Auf einem Parkplatz', whereEn: 'In a car park',
    sign: 'Parkplatz nur für Kunden\nSie dürfen hier 1 Stunde parken.',
    signEn: 'Car park for customers only. You may park here for 1 hour.',
    s: 'Kunden können hier zwei Stunden parken.', sEn: 'Customers can park here for two hours.', key: '1 Stunde parken', c: false },
  { id: 'l3-066', where: 'Im Kaufhaus', whereEn: 'In the department store',
    sign: 'Die Rolltreppe ist kaputt.\nDer Aufzug ist links.',
    signEn: 'The escalator is broken. The lift is on the left.',
    s: 'Sie können den Aufzug nehmen.', sEn: 'You can take the lift.', key: 'Der Aufzug ist links', c: true },
  { id: 'l3-067', where: 'In einem Kleidergeschäft', whereEn: 'In a clothes shop',
    sign: 'Sommerangebot!\nAlle T-Shirts 50 % billiger',
    signEn: 'Summer offer! All T-shirts 50 % cheaper.',
    s: 'Ein T-Shirt für 20 Euro kostet jetzt 10 Euro.', sEn: 'A T-shirt for 20 euros now costs 10 euros.', key: 'Alle T-Shirts 50 % billiger', c: true },
  { id: 'l3-068', where: 'An einem Kiosk', whereEn: 'At a kiosk',
    sign: 'Bitte nur bar bezahlen.\nKeine Kreditkarten!',
    signEn: 'Please pay in cash only. No credit cards!',
    s: 'Sie können hier mit Kreditkarte bezahlen.', sEn: 'You can pay by credit card here.', key: 'Keine Kreditkarten', c: false },
  { id: 'l3-069', where: 'In der Volkshochschule', whereEn: 'In the adult education centre',
    sign: 'Kochkurs: Italienisch kochen\nAnmeldung bis 15. Oktober im Büro, Zimmer 3',
    signEn: 'Cooking course: Italian cooking. Registration by 15 October in the office, room 3.',
    s: 'Sie müssen sich im Büro für den Kurs anmelden.', sEn: 'You have to register for the course in the office.', key: 'Anmeldung bis 15. Oktober im Büro', c: true },
  { id: 'l3-070', where: 'In der Bibliothek', whereEn: 'In the library',
    sign: 'Bitte leise sein!\nHier lernen Studenten.',
    signEn: 'Please be quiet! Students are studying here.',
    s: 'Hier dürfen Sie laut telefonieren.', sEn: 'You may make loud phone calls here.', key: 'Bitte leise sein', c: false },
  { id: 'l3-071', where: 'An der Bushaltestelle', whereEn: 'At the bus stop',
    sign: 'Diese Haltestelle ist bis Freitag geschlossen.\nBitte gehen Sie zur Haltestelle vor der Post.',
    signEn: 'This stop is closed until Friday. Please go to the stop in front of the post office.',
    s: 'Bis Freitag hält der Bus vor der Post.', sEn: 'Until Friday the bus stops in front of the post office.', key: 'zur Haltestelle vor der Post', c: true },
  { id: 'l3-072', where: 'An der Haustür', whereEn: 'On the front door of a house',
    sign: 'Bitte keine Fahrräder vor die Tür stellen!\nDer Fahrradkeller ist hinten links.',
    signEn: 'Please do not put bikes in front of the door! The bike cellar is at the back on the left.',
    s: 'Sie dürfen Ihr Fahrrad vor die Tür stellen.', sEn: 'You may put your bike in front of the door.', key: 'Bitte keine Fahrräder vor die Tür stellen', c: false },
  { id: 'l3-073', where: 'Im Wartezimmer einer Arztpraxis', whereEn: 'In the waiting room of a doctor\'s practice',
    sign: 'Bitte machen Sie Ihr Handy aus.\nDanke!',
    signEn: 'Please turn off your mobile phone. Thank you!',
    s: 'Im Wartezimmer sollen Sie nicht telefonieren.', sEn: 'You should not make phone calls in the waiting room.', key: 'Bitte machen Sie Ihr Handy aus', c: true },
  { id: 'l3-074', where: 'Im Bus', whereEn: 'On the bus',
    sign: 'Bitte vorne einsteigen.\nFahrkarten beim Fahrer kaufen.',
    signEn: 'Please get on at the front. Buy tickets from the driver.',
    s: 'Sie können hinten einsteigen.', sEn: 'You can get on at the back.', key: 'Bitte vorne einsteigen', c: false },
  { id: 'l3-075', where: 'Im Schwimmbad', whereEn: 'At the swimming pool',
    sign: 'Ferienkurs Schwimmen für Kinder\n6 bis 10 Jahre\n1. bis 5. August, 10-11 Uhr\nPreis: 40 Euro',
    signEn: 'Holiday swimming course for children. 6 to 10 years. 1 to 5 August, 10 am to 11 am. Price: 40 euros.',
    s: 'Der Kurs ist am Vormittag.', sEn: 'The course is in the morning.', key: '10-11 Uhr', c: true },
  { id: 'l3-076', where: 'An einer Pension', whereEn: 'At a guesthouse',
    sign: 'Pension Waldblick\nZimmer frei\nEinzelzimmer: 45 Euro mit Frühstück',
    signEn: 'Waldblick guesthouse. Rooms available. Single room: 45 euros with breakfast.',
    s: 'Das Frühstück kostet extra.', sEn: 'Breakfast costs extra.', key: 'mit Frühstück', c: false },
  { id: 'l3-077', where: 'In einem Kaufhaus', whereEn: 'In a department store',
    sign: 'Toiletten: im Untergeschoss\nBitte nehmen Sie den Aufzug.',
    signEn: 'Toilets: in the basement. Please take the lift.',
    s: 'Die Toiletten sind im dritten Stock.', sEn: 'The toilets are on the third floor.', key: 'im Untergeschoss', c: false },
  { id: 'l3-078', where: 'Im Flur einer Schule', whereEn: 'In the corridor of a school',
    sign: 'Vorsicht!\nDer Boden ist nass.',
    signEn: 'Careful! The floor is wet.',
    s: 'Hier müssen Sie vorsichtig gehen.', sEn: 'You have to walk carefully here.', key: 'Der Boden ist nass', c: true }
);

/* Lesen Teil 2, batch 1: housing, jobs, travel, leisure, courses, computer. */
A1DATA.lesen[2].push(
  { id: 'l2-001', s: 'Sie möchten am Samstagabend tanzen gehen.', sEn: 'You want to go dancing on Saturday evening.',
    ads: [
      { t: 'Tanzschule Weber', b: 'Tanzkurse für Anfänger.\nJeden Dienstag und Donnerstag, 19 Uhr.', en: 'Weber dance school. Dance courses for beginners. Every Tuesday and Thursday, 7 pm.' },
      { t: 'Club Lila', b: 'Party mit Musik aus den 80ern.\nJeden Samstag ab 21 Uhr.', en: 'Club Lila. Party with music from the 80s. Every Saturday from 9 pm.' }
    ], key: 'Jeden Samstag ab 21 Uhr', c: 1 },
  { id: 'l2-002', s: 'Sie suchen eine kleine Wohnung für eine Person. Sie haben nicht viel Geld.', sEn: 'You are looking for a small flat for one person. You do not have much money.',
    ads: [
      { t: '1-Zimmer-Wohnung, 30 qm', b: 'Küche und Bad, 2. Stock.\nMiete: 380 Euro warm.', en: '1-room flat, 30 square metres. Kitchen and bathroom, 2nd floor. Rent: 380 euros including heating.' },
      { t: 'Schöne 4-Zimmer-Wohnung', b: 'Mit Balkon und Garten.\nMiete: 1.200 Euro.', en: 'Nice 4-room flat. With balcony and garden. Rent: 1,200 euros.' }
    ], key: 'Miete: 380 Euro warm', c: 0 },
  { id: 'l2-003', s: 'Ihr Computer ist kaputt. Sie möchten ihn reparieren lassen.', sEn: 'Your computer is broken. You want to have it repaired.',
    ads: [
      { t: 'PC-Doktor', b: 'Wir reparieren Computer und Laptops.\nSchnell und billig. Tel. 0221 55 66 77', en: 'PC doctor. We repair computers and laptops. Fast and cheap. Tel. 0221 55 66 77.' },
      { t: 'Computer-Markt', b: 'Neue Computer ab 399 Euro.\nDiese Woche im Angebot!', en: 'Computer market. New computers from 399 euros. On offer this week!' }
    ], key: 'Wir reparieren Computer und Laptops', c: 0 },
  { id: 'l2-004', s: 'Sie möchten im Urlaub an die Nordsee fahren. Sie suchen eine Ferienwohnung.', sEn: 'You want to go to the North Sea on holiday. You are looking for a holiday flat.',
    ads: [
      { t: 'Ferienwohnung in Bayern', b: 'In den Bergen, 2 Zimmer.\n60 Euro pro Nacht.', en: 'Holiday flat in Bavaria. In the mountains, 2 rooms. 60 euros per night.' },
      { t: 'Ferienwohnung in Büsum', b: 'Nur 100 Meter zum Strand an der Nordsee.\n2 Zimmer, 75 Euro pro Nacht.', en: 'Holiday flat in Büsum. Only 100 metres to the beach on the North Sea. 2 rooms, 75 euros per night.' }
    ], key: 'Strand an der Nordsee', c: 1 },
  { id: 'l2-005', s: 'Sie sind Student und suchen einen Job am Wochenende.', sEn: 'You are a student and are looking for a job at the weekend.',
    ads: [
      { t: 'Café Krone sucht Kellner/in', b: 'Nur Samstag und Sonntag, 10-16 Uhr.\nGern auch Studenten.', en: 'Café Krone is looking for a waiter or waitress. Only Saturday and Sunday, 10 am to 4 pm. Students welcome.' },
      { t: 'Bäckerei sucht Verkäufer/in', b: 'Montag bis Freitag, 6-12 Uhr.\nGern auch Studenten.', en: 'Bakery is looking for a sales assistant. Monday to Friday, 6 am to 12 noon. Students welcome.' }
    ], key: 'Nur Samstag und Sonntag', c: 0 },
  { id: 'l2-006', s: 'Sie möchten italienisch kochen lernen.', sEn: 'You want to learn to cook Italian food.',
    ads: [
      { t: 'Kochkurs: Essen aus Asien', b: 'Wir kochen wie in China und Thailand.\nMittwoch, 18 Uhr.', en: 'Cooking course: food from Asia. We cook like in China and Thailand. Wednesday, 6 pm.' },
      { t: 'Kochen wie in Rom', b: 'Pizza, Pasta und mehr.\nKurs am Donnerstag, 18 Uhr.', en: 'Cooking like in Rome. Pizza, pasta and more. Course on Thursday, 6 pm.' }
    ], key: 'Pizza, Pasta und mehr', c: 1 },
  { id: 'l2-007', s: 'Sie brauchen ein Sofa. Es soll gebraucht und billig sein.', sEn: 'You need a sofa. It should be used and cheap.',
    ads: [
      { t: 'Möbelhaus König', b: 'Neue Sofas in vielen Farben.\nAb 899 Euro.', en: 'König furniture store. New sofas in many colours. From 899 euros.' },
      { t: 'Verkaufe Sofa', b: 'Grau, 3 Jahre alt, sehr gut.\nNur 80 Euro. Tel. 0170 123 45 67', en: 'Sofa for sale. Grey, 3 years old, very good. Only 80 euros. Tel. 0170 123 45 67.' }
    ], key: 'Nur 80 Euro', c: 1 },
  { id: 'l2-008', s: 'Sie fliegen nach Spanien. Sie möchten mit dem Zug zum Flughafen fahren.', sEn: 'You are flying to Spain. You want to go to the airport by train.',
    ads: [
      { t: 'S-Bahn S8: Hauptbahnhof - Flughafen', b: 'Der Zug fährt alle 20 Minuten.\nDie Fahrt dauert 25 Minuten.', en: 'S-Bahn S8: main station to airport. The train runs every 20 minutes. The journey takes 25 minutes.' },
      { t: 'Bus 109: Hauptbahnhof - Flughafen', b: 'Der Bus fährt alle 15 Minuten.\nDie Fahrt dauert 35 Minuten.', en: 'Bus 109: main station to airport. The bus runs every 15 minutes. The journey takes 35 minutes.' }
    ], key: 'Der Zug fährt alle 20 Minuten', c: 0 },
  { id: 'l2-009', s: 'Ihr Sohn ist 8 Jahre alt. Er möchte Fußball spielen.', sEn: 'Your son is 8 years old. He wants to play football.',
    ads: [
      { t: 'FC Blau-Weiß', b: 'Fußball für Kinder von 6 bis 10 Jahren.\nTraining: Dienstag, 16 Uhr.', en: 'FC Blau-Weiß. Football for children from 6 to 10 years. Training: Tuesday, 4 pm.' },
      { t: 'SV Grün', b: 'Fußball für Jugendliche ab 14 Jahren.\nTraining: Mittwoch, 18 Uhr.', en: 'SV Grün. Football for young people from 14 years. Training: Wednesday, 6 pm.' }
    ], key: 'Kinder von 6 bis 10 Jahren', c: 0 },
  { id: 'l2-010', s: 'Sie möchten am Sonntag frisches Brot kaufen.', sEn: 'You want to buy fresh bread on Sunday.',
    ads: [
      { t: 'Bäckerei Krause', b: 'Mo.-Sa. 6-18 Uhr\nSonntag Ruhetag', en: 'Krause bakery. Mon to Sat 6 am to 6 pm. Closed on Sunday.' },
      { t: 'Bäckerei am Bahnhof', b: 'Jeden Tag geöffnet,\nauch Sonntag 7-12 Uhr', en: 'Bakery at the station. Open every day, also Sunday 7 am to 12 noon.' }
    ], key: 'auch Sonntag 7-12 Uhr', c: 1 },
  { id: 'l2-011', s: 'Sie möchten Deutsch lernen. Sie arbeiten bis 17 Uhr und haben nur am Abend Zeit.', sEn: 'You want to learn German. You work until 5 pm and only have time in the evening.',
    ads: [
      { t: 'Deutschkurs A1 am Vormittag', b: 'Mo.-Fr. 9-12 Uhr\nSprachschule Lingua', en: 'German course A1 in the morning. Mon to Fri 9 am to 12 noon. Lingua language school.' },
      { t: 'Deutsch am Abend', b: 'A1-Kurs, Di. und Do. 18.30-20.30 Uhr\nVolkshochschule', en: 'German in the evening. A1 course, Tue and Thu 6.30 pm to 8.30 pm. Adult education centre.' }
    ], key: 'Di. und Do. 18.30-20.30 Uhr', c: 1 },
  { id: 'l2-012', s: 'Sie machen eine große Party. Sie brauchen einen Raum für 50 Personen.', sEn: 'You are having a big party. You need a room for 50 people.',
    ads: [
      { t: 'Gasthaus Linde', b: 'Raum für Feiern bis 60 Personen.\nMit Küche.', en: 'Linde inn. Room for parties of up to 60 people. With kitchen.' },
      { t: 'Café Mond', b: 'Schöner Raum für Feiern.\nBis 20 Personen.', en: 'Café Mond. Nice room for parties. Up to 20 people.' }
    ], key: 'bis 60 Personen', c: 0 },
  { id: 'l2-013', s: 'Sie ziehen um. Sie brauchen ein Auto für Ihre Möbel.', sEn: 'You are moving. You need a vehicle for your furniture.',
    ads: [
      { t: 'Autovermietung Schnell', b: 'Kleine Autos für die Stadt.\nAb 29 Euro am Tag.', en: 'Schnell car hire. Small cars for the city. From 29 euros a day.' },
      { t: 'Umzug? Kein Problem!', b: 'Wir vermieten große Autos für Möbel.\n59 Euro am Tag.', en: 'Moving? No problem! We rent out big vehicles for furniture. 59 euros a day.' }
    ], key: 'große Autos für Möbel', c: 1 },
  { id: 'l2-014', s: 'Sie möchten Ihre alte Winterjacke verschenken.', sEn: 'You want to give away your old winter jacket for free.',
    ads: [
      { t: 'Kleider für alle', b: 'Bringen Sie uns Ihre alten Kleider und Jacken.\nWir schenken sie Menschen ohne Geld.', en: 'Clothes for everyone. Bring us your old clothes and jackets. We give them to people with no money.' },
      { t: 'Second-Hand-Laden Mode', b: 'Wir kaufen Ihre alten Kleider und Jacken.\nWir bezahlen bar.', en: 'Mode second-hand shop. We buy your old clothes and jackets. We pay in cash.' }
    ], key: 'Wir schenken sie Menschen ohne Geld', c: 0 },
  { id: 'l2-015', s: 'Sie möchten am Samstag Tomaten kaufen.', sEn: 'You want to buy tomatoes on Saturday.',
    ads: [
      { t: 'Gemüse Becker', b: 'Frisches Obst und Gemüse.\nMo.-Fr. 8-18 Uhr', en: 'Becker vegetables. Fresh fruit and vegetables. Mon to Fri 8 am to 6 pm.' },
      { t: 'Bauernmarkt', b: 'Tomaten, Kartoffeln, Äpfel.\nJeden Samstag 8-13 Uhr am Rathaus', en: 'Farmers\' market. Tomatoes, potatoes, apples. Every Saturday 8 am to 1 pm at the town hall.' }
    ], key: 'Jeden Samstag 8-13 Uhr', c: 1 },
  { id: 'l2-016', s: 'Sie möchten einen Laptop kaufen. Er soll nicht mehr als 500 Euro kosten.', sEn: 'You want to buy a laptop. It should not cost more than 500 euros.',
    ads: [
      { t: 'Laptop, neu', b: 'Mit Tasche.\nNur 449 Euro!', en: 'Laptop, new. With bag. Only 449 euros!' },
      { t: 'Laptop Pro', b: 'Sehr schnell und leicht.\n1.299 Euro', en: 'Laptop Pro. Very fast and light. 1,299 euros.' }
    ], key: 'Nur 449 Euro', c: 0 },
  { id: 'l2-017', s: 'Sie suchen ein Haus für Ihre Familie in Köln.', sEn: 'You are looking for a house for your family in Cologne.',
    ads: [
      { t: 'Haus in Köln-Nippes', b: '5 Zimmer, Garten.\nMiete: 1.800 Euro', en: 'House in Cologne-Nippes. 5 rooms, garden. Rent: 1,800 euros.' },
      { t: 'Haus in Bonn', b: '5 Zimmer, Garten.\nMiete: 1.600 Euro', en: 'House in Bonn. 5 rooms, garden. Rent: 1,600 euros.' }
    ], key: 'Haus in Köln-Nippes', c: 0 },
  { id: 'l2-018', s: 'Sie suchen Arbeit als Verkäuferin. Sie können nur am Vormittag arbeiten.', sEn: 'You are looking for work as a sales assistant. You can only work in the morning.',
    ads: [
      { t: 'Verkäuferin gesucht', b: 'Bäckerei Krause\nArbeitszeit: 6 bis 12 Uhr', en: 'Sales assistant wanted. Krause bakery. Working hours: 6 am to 12 noon.' },
      { t: 'Verkäuferin gesucht', b: 'Modegeschäft Anna\nArbeitszeit: 14 bis 20 Uhr', en: 'Sales assistant wanted. Anna fashion shop. Working hours: 2 pm to 8 pm.' }
    ], key: 'Arbeitszeit: 6 bis 12 Uhr', c: 0 },
  { id: 'l2-019', s: 'Sie möchten am Sonntag mit einer Gruppe eine Fahrradtour machen.', sEn: 'You want to go on a bike tour with a group on Sunday.',
    ads: [
      { t: 'Radtouren in der Gruppe', b: 'Jeden Sonntag um 10 Uhr am Rathaus.\n15 Euro pro Person.', en: 'Group bike tours. Every Sunday at 10 am at the town hall. 15 euros per person.' },
      { t: 'Fahrradverleih Kraus', b: 'Fahrräder für einen Tag: 12 Euro.\nMo.-Sa. 9-18 Uhr', en: 'Kraus bike hire. Bikes for one day: 12 euros. Mon to Sat 9 am to 6 pm.' }
    ], key: 'Jeden Sonntag um 10 Uhr am Rathaus', c: 0 },
  { id: 'l2-020', s: 'Sie möchten eine Karte für ein Konzert am Telefon bestellen.', sEn: 'You want to order a concert ticket by phone.',
    ads: [
      { t: 'Konzerthaus am Park', b: 'Karten nur an der Abendkasse.\nDie Kasse ist ab 19 Uhr offen.', en: 'Concert hall by the park. Tickets only at the box office on the evening. The box office is open from 7 pm.' },
      { t: 'Karten-Service', b: 'Karten für alle Konzerte.\nBestellen Sie unter Tel. 0800 33 44 55.', en: 'Ticket service. Tickets for all concerts. Order on 0800 33 44 55.' }
    ], key: 'Bestellen Sie unter Tel. 0800 33 44 55', c: 1 },
  { id: 'l2-021', s: 'Sie möchten im Schwarzwald wandern und suchen Wanderwege.', sEn: 'You want to hike in the Black Forest and are looking for hiking trails.',
    ads: [
      { t: 'www.schwarzwald-wandern.de', b: 'Karten und Tipps für 200 Wanderwege.', en: 'www.schwarzwald-wandern.de. Maps and tips for 200 hiking trails.' },
      { t: 'www.schwarzwald-hotels.de', b: 'Hotels und Ferienwohnungen im Schwarzwald.', en: 'www.schwarzwald-hotels.de. Hotels and holiday flats in the Black Forest.' }
    ], key: 'Karten und Tipps für 200 Wanderwege', c: 0 },
  { id: 'l2-022', s: 'Sie möchten am Sonntag mit Ihren Kindern ins Museum gehen.', sEn: 'You want to go to a museum with your children on Sunday.',
    ads: [
      { t: 'Technikmuseum', b: 'Di.-Fr. 9-17 Uhr\nSamstag und Sonntag geschlossen', en: 'Technology museum. Tue to Fri 9 am to 5 pm. Closed on Saturday and Sunday.' },
      { t: 'Kindermuseum', b: 'Mi.-So. 10-18 Uhr\nKinder bezahlen nichts.', en: 'Children\'s museum. Wed to Sun 10 am to 6 pm. Children pay nothing.' }
    ], key: 'Mi.-So. 10-18 Uhr', c: 1 },
  { id: 'l2-023', s: 'Sie brauchen einen kleinen Schrank für das Kinderzimmer.', sEn: 'You need a small wardrobe for the children\'s room.',
    ads: [
      { t: 'Schrank für Kinder', b: 'Weiß, nur 80 cm hoch.\n40 Euro', en: 'Wardrobe for children. White, only 80 cm high. 40 euros.' },
      { t: 'Schrank für das Kinderzimmer', b: 'Sehr groß: 2 Meter hoch, 3 Türen.\n120 Euro', en: 'Wardrobe for the children\'s room. Very big: 2 metres high, 3 doors. 120 euros.' }
    ], key: 'nur 80 cm hoch', c: 0 },
  { id: 'l2-024', s: 'Ihr Fahrrad ist kaputt. Sie haben nur am Samstag Zeit.', sEn: 'Your bike is broken. You only have time on Saturday.',
    ads: [
      { t: 'Fahrrad-Werkstatt Rad', b: 'Reparatur in 24 Stunden.\nMo.-Fr. 9-18 Uhr', en: 'Rad bike workshop. Repairs in 24 hours. Mon to Fri 9 am to 6 pm.' },
      { t: 'Fahrrad-Hilfe', b: 'Wir reparieren Ihr Fahrrad.\nAuch am Samstag 9-14 Uhr.', en: 'Bike help. We repair your bike. Also on Saturday 9 am to 2 pm.' }
    ], key: 'Auch am Samstag 9-14 Uhr', c: 1 },
  { id: 'l2-025', s: 'Sie sind 40 Jahre alt. Sie möchten schwimmen lernen.', sEn: 'You are 40 years old. You want to learn to swim.',
    ads: [
      { t: 'Schwimmkurs für Erwachsene', b: 'Für Anfänger.\nMontag, 19 Uhr, Hallenbad Mitte', en: 'Swimming course for adults. For beginners. Monday, 7 pm, Mitte indoor pool.' },
      { t: 'Schwimmkurs für Anfänger', b: 'Für Kinder von 5 bis 8 Jahren.\nMontag, 15 Uhr, Hallenbad Mitte', en: 'Swimming course for beginners. For children from 5 to 8 years. Monday, 3 pm, Mitte indoor pool.' }
    ], key: 'Schwimmkurs für Erwachsene', c: 0 },
  { id: 'l2-026', s: 'Sie sind Student. Sie suchen ein Zimmer in Frankfurt.', sEn: 'You are a student. You are looking for a room in Frankfurt.',
    ads: [
      { t: 'Zimmer in Frankfurt', b: 'Für Studenten, 15 qm.\n450 Euro, frei ab März.', en: 'Room in Frankfurt. For students, 15 square metres. 450 euros, free from March.' },
      { t: 'Zimmer in Mainz', b: 'Für Studenten, 12 qm.\n380 Euro, frei ab sofort.', en: 'Room in Mainz. For students, 12 square metres. 380 euros, free now.' }
    ], key: 'Zimmer in Frankfurt', c: 0 },
  { id: 'l2-027', s: 'Sie möchten Englisch lernen. Sie möchten nicht in einer Gruppe lernen.', sEn: 'You want to learn English. You do not want to learn in a group.',
    ads: [
      { t: 'Englisch in der Gruppe', b: 'Kurse mit 8 bis 12 Personen.\nMontag und Mittwoch, 18 Uhr.', en: 'English in a group. Courses with 8 to 12 people. Monday and Wednesday, 6 pm.' },
      { t: 'Englisch privat', b: 'Nur Sie und der Lehrer.\n25 Euro pro Stunde.', en: 'Private English. Only you and the teacher. 25 euros per hour.' }
    ], key: 'Nur Sie und der Lehrer', c: 1 },
  { id: 'l2-028', s: 'Sie möchten am Freitagabend ins Kino gehen.', sEn: 'You want to go to the cinema on Friday evening.',
    ads: [
      { t: 'Kino Astra', b: 'Mo.-Do., 20 Uhr:\nDer große Sommer', en: 'Astra cinema. Mon to Thu, 8 pm: The Big Summer.' },
      { t: 'Kino Capitol', b: 'Freitag und Samstag, 20.15 Uhr:\nDie Reise nach Rom', en: 'Capitol cinema. Friday and Saturday, 8.15 pm: The Journey to Rome.' }
    ], key: 'Freitag und Samstag, 20.15 Uhr', c: 1 },
  { id: 'l2-029', s: 'Sie möchten ein Auto kaufen. Es soll nicht alt sein.', sEn: 'You want to buy a car. It should not be old.',
    ads: [
      { t: 'VW Golf, blau', b: 'Nur 2 Jahre alt, sehr gut.\n18.000 Euro', en: 'VW Golf, blue. Only 2 years old, very good. 18,000 euros.' },
      { t: 'Opel Corsa, rot', b: '17 Jahre alt, fährt noch gut.\n2.500 Euro', en: 'Opel Corsa, red. 17 years old, still runs well. 2,500 euros.' }
    ], key: 'Nur 2 Jahre alt', c: 0 }
);

/* Lesen Teil 2, batch 2. */
A1DATA.lesen[2].push(
  { id: 'l2-030', s: 'Sie möchten mit Ihren zwei Kindern Urlaub in einem Hotel machen.', sEn: 'You want to have a holiday in a hotel with your two children.',
    ads: [
      { t: 'Hotel Seeblick', b: 'Ruhe am See.\nNur für Erwachsene.', en: 'Hotel Seeblick. Peace and quiet by the lake. Adults only.' },
      { t: 'Familienhotel Sonne', b: 'Mit Spielplatz und Pool.\nKinder bis 12 Jahre bezahlen nichts.', en: 'Sonne family hotel. With playground and pool. Children up to 12 years pay nothing.' }
    ], key: 'Kinder bis 12 Jahre bezahlen nichts', c: 1 },
  { id: 'l2-031', s: 'Sie möchten am Sonntag in einer Gruppe wandern.', sEn: 'You want to go hiking in a group on Sunday.',
    ads: [
      { t: 'Wandergruppe Grün', b: 'Wir wandern jeden Sonntag.\nTreffpunkt: 9 Uhr am Bahnhof', en: 'Grün hiking group. We hike every Sunday. Meeting point: 9 am at the station.' },
      { t: 'Wandergruppe Berg', b: 'Wir wandern jeden Mittwoch.\nTreffpunkt: 9 Uhr am Bahnhof', en: 'Berg hiking group. We hike every Wednesday. Meeting point: 9 am at the station.' }
    ], key: 'Wir wandern jeden Sonntag', c: 0 },
  { id: 'l2-032', s: 'Sie brauchen am Samstagabend eine Babysitterin für Ihre Tochter.', sEn: 'You need a babysitter for your daughter on Saturday evening.',
    ads: [
      { t: 'Babysitterin Lisa (19)', b: 'Ich habe Montag bis Freitag am Abend Zeit.\nTel. 0176 11 22 33', en: 'Babysitter Lisa (19). I am free Monday to Friday in the evening. Tel. 0176 11 22 33.' },
      { t: 'Babysitterin Mia (22)', b: 'Ich habe am Wochenende Zeit, auch am Abend.\nTel. 0176 98 76 54', en: 'Babysitter Mia (22). I am free at the weekend, also in the evening. Tel. 0176 98 76 54.' }
    ], key: 'Ich habe am Wochenende Zeit', c: 1 },
  { id: 'l2-033', s: 'Sie möchten eine Katze haben. Die Katze soll nichts kosten.', sEn: 'You would like to have a cat. The cat should cost nothing.',
    ads: [
      { t: 'Tierheim Neustadt', b: 'Viele Katzen suchen eine Familie.\nSie bezahlen nichts.', en: 'Neustadt animal shelter. Many cats are looking for a family. You pay nothing.' },
      { t: 'Junge Katzen', b: '8 Wochen alt, sehr lieb.\n150 Euro pro Katze.', en: 'Young cats. 8 weeks old, very sweet. 150 euros per cat.' }
    ], key: 'Sie bezahlen nichts', c: 0 },
  { id: 'l2-034', s: 'Sie möchten in einem Chor singen. Sie haben nur am Donnerstag Zeit.', sEn: 'You want to sing in a choir. You only have time on Thursday.',
    ads: [
      { t: 'Chor St. Anna', b: 'Wir singen jeden Dienstag, 19.30 Uhr.\nNeue Sänger willkommen!', en: 'St Anna choir. We sing every Tuesday, 7.30 pm. New singers welcome!' },
      { t: 'Stadtchor', b: 'Wir singen jeden Donnerstag, 20 Uhr.\nNeue Sänger willkommen!', en: 'Town choir. We sing every Thursday, 8 pm. New singers welcome!' }
    ], key: 'jeden Donnerstag, 20 Uhr', c: 1 },
  { id: 'l2-035', s: 'Sie suchen einen Arzt. Sie sprechen gut Englisch, aber nicht gut Deutsch.', sEn: 'You are looking for a doctor. You speak English well, but not German well.',
    ads: [
      { t: 'Dr. Weber, Hausarzt', b: 'Wir sprechen Deutsch, Englisch und Französisch.', en: 'Dr Weber, family doctor. We speak German, English and French.' },
      { t: 'Dr. Schmidt, Hausarzt', b: 'Wir sprechen Deutsch und Türkisch.', en: 'Dr Schmidt, family doctor. We speak German and Turkish.' }
    ], key: 'Deutsch, Englisch und Französisch', c: 0 },
  { id: 'l2-036', s: 'Sie möchten Gitarre spielen lernen.', sEn: 'You want to learn to play the guitar.',
    ads: [
      { t: 'Musikschule Ton', b: 'Klavier für Kinder und Erwachsene.\n25 Euro pro Stunde.', en: 'Ton music school. Piano for children and adults. 25 euros per hour.' },
      { t: 'Gitarre lernen', b: 'Für Anfänger und Kinder.\n20 Euro pro Stunde.', en: 'Learn the guitar. For beginners and children. 20 euros per hour.' }
    ], key: 'Gitarre lernen', c: 1 },
  { id: 'l2-037', s: 'Sie möchten nach Hamburg fahren. Die Fahrt soll billig sein.', sEn: 'You want to travel to Hamburg. The journey should be cheap.',
    ads: [
      { t: 'Mit dem Bus nach Hamburg', b: 'Jeden Tag um 8 Uhr.\nAb 19 Euro.', en: 'By bus to Hamburg. Every day at 8 am. From 19 euros.' },
      { t: 'Mit dem ICE nach Hamburg', b: 'Schnell, jede Stunde.\nAb 89 Euro.', en: 'By ICE train to Hamburg. Fast, every hour. From 89 euros.' }
    ], key: 'Ab 19 Euro', c: 0 },
  { id: 'l2-038', s: 'Sie suchen eine Wohnung mit Balkon.', sEn: 'You are looking for a flat with a balcony.',
    ads: [
      { t: '2-Zimmer-Wohnung', b: 'Hell, 55 qm, Küche, Bad.\nKein Balkon. 590 Euro.', en: '2-room flat. Bright, 55 square metres, kitchen, bathroom. No balcony. 590 euros.' },
      { t: '2-Zimmer-Wohnung', b: 'Hell, 60 qm, mit Balkon.\n650 Euro.', en: '2-room flat. Bright, 60 square metres, with balcony. 650 euros.' }
    ], key: 'mit Balkon', c: 1 },
  { id: 'l2-039', s: 'Sie möchten einen Computerkurs machen. Sie können noch nicht viel am Computer.', sEn: 'You want to take a computer course. You cannot do much on a computer yet.',
    ads: [
      { t: 'Computer für Anfänger', b: 'E-Mails schreiben, Internet.\nMontag, 10 Uhr.', en: 'Computers for beginners. Writing emails, the internet. Monday, 10 am.' },
      { t: 'Computer für Profis', b: 'Programme schreiben.\nMontag, 18 Uhr.', en: 'Computers for professionals. Writing programs. Monday, 6 pm.' }
    ], key: 'Computer für Anfänger', c: 0 },
  { id: 'l2-040', s: 'Sie essen kein Fleisch. Sie möchten am Abend in ein Restaurant gehen.', sEn: 'You do not eat meat. You want to go to a restaurant in the evening.',
    ads: [
      { t: 'Steakhaus Texas', b: 'Fleisch vom Grill.\nJeden Abend ab 18 Uhr.', en: 'Texas steakhouse. Meat from the grill. Every evening from 6 pm.' },
      { t: 'Restaurant Grünkern', b: 'Nur Gemüse, kein Fleisch.\nJeden Abend ab 18 Uhr.', en: 'Grünkern restaurant. Only vegetables, no meat. Every evening from 6 pm.' }
    ], key: 'Nur Gemüse, kein Fleisch', c: 1 },
  { id: 'l2-041', s: 'Sie möchten Ihr Auto den ganzen Tag in der Stadt parken.', sEn: 'You want to park your car in town for the whole day.',
    ads: [
      { t: 'Parkhaus Mitte', b: 'Jeden Tag 0-24 Uhr geöffnet.\nTageskarte: 12 Euro', en: 'Mitte multi-storey car park. Open every day, 24 hours. Day ticket: 12 euros.' },
      { t: 'Parkplatz am Markt', b: 'Nur 2 Stunden parken.\n1 Euro pro Stunde', en: 'Market car park. Parking for 2 hours only. 1 euro per hour.' }
    ], key: 'Tageskarte: 12 Euro', c: 0 },
  { id: 'l2-042', s: 'Sie möchten einen Fernseher kaufen. Sie haben kein Auto. Das Geschäft soll den Fernseher zu Ihnen bringen.', sEn: 'You want to buy a television. You do not have a car. The shop should bring the TV to you.',
    ads: [
      { t: 'Elektro Blitz', b: 'Fernseher ab 299 Euro.\nBitte selbst abholen.', en: 'Elektro Blitz. TVs from 299 euros. Please collect it yourself.' },
      { t: 'TV-Welt', b: 'Fernseher ab 349 Euro.\nWir bringen ihn zu Ihnen nach Hause.', en: 'TV world. TVs from 349 euros. We bring it to your home.' }
    ], key: 'Wir bringen ihn zu Ihnen nach Hause', c: 1 },
  { id: 'l2-043', s: 'Sie möchten am Montag mit 10 Freunden im Restaurant Geburtstag feiern.', sEn: 'You want to celebrate your birthday with 10 friends in a restaurant on Monday.',
    ads: [
      { t: 'Restaurant Adria', b: 'Tische für Gruppen bis 20 Personen.\nMontag Ruhetag', en: 'Adria restaurant. Tables for groups of up to 20 people. Closed on Mondays.' },
      { t: 'Restaurant Olympia', b: 'Tische für Gruppen bis 15 Personen.\nJeden Tag geöffnet', en: 'Olympia restaurant. Tables for groups of up to 15 people. Open every day.' }
    ], key: 'Jeden Tag geöffnet', c: 1 },
  { id: 'l2-044', s: 'Sie suchen Arbeit im Büro. Sie können nur 20 Stunden pro Woche arbeiten.', sEn: 'You are looking for office work. You can only work 20 hours a week.',
    ads: [
      { t: 'Sekretärin gesucht', b: 'Arztpraxis Dr. Klein\n20 Stunden pro Woche, nur am Vormittag', en: 'Secretary wanted. Dr Klein\'s practice. 20 hours a week, mornings only.' },
      { t: 'Sekretärin gesucht', b: 'Firma Bauer\n40 Stunden pro Woche, Mo.-Fr.', en: 'Secretary wanted. Bauer company. 40 hours a week, Mon to Fri.' }
    ], key: '20 Stunden pro Woche, nur am Vormittag', c: 0 },
  { id: 'l2-045', s: 'Sie machen Urlaub am See. Sie möchten für einen Tag ein Fahrrad mieten.', sEn: 'You are on holiday by the lake. You want to rent a bike for one day.',
    ads: [
      { t: 'Fahrräder am See', b: 'Fahrräder mieten:\n12 Euro am Tag', en: 'Bikes by the lake. Rent a bike: 12 euros a day.' },
      { t: 'Fahrradladen Meyer', b: 'Neue Fahrräder kaufen:\nab 300 Euro', en: 'Meyer bike shop. Buy new bikes: from 300 euros.' }
    ], key: 'Fahrräder mieten', c: 0 },
  { id: 'l2-046', s: 'Ihre Tochter ist 4 Jahre alt. Sie suchen einen Platz im Kindergarten.', sEn: 'Your daughter is 4 years old. You are looking for a place in a kindergarten.',
    ads: [
      { t: 'Kindergarten Regenbogen', b: 'Für Kinder von 3 bis 6 Jahren.\nLeider sind alle Plätze voll.', en: 'Regenbogen kindergarten. For children from 3 to 6 years. Sorry, all places are full.' },
      { t: 'Kindergarten Sonnenschein', b: 'Für Kinder von 3 bis 6 Jahren.\nWir haben noch Plätze frei!', en: 'Sonnenschein kindergarten. For children from 3 to 6 years. We still have places free!' }
    ], key: 'Wir haben noch Plätze frei', c: 1 },
  { id: 'l2-047', s: 'Sie haben im Juli Urlaub. Sie möchten eine Woche nach Rom fliegen.', sEn: 'You have holiday in July. You want to fly to Rome for a week.',
    ads: [
      { t: 'Eine Woche Rom', b: 'Flug und Hotel im Juli.\n599 Euro pro Person', en: 'One week in Rome. Flight and hotel in July. 599 euros per person.' },
      { t: 'Eine Woche Rom', b: 'Flug und Hotel im Oktober.\n499 Euro pro Person', en: 'One week in Rome. Flight and hotel in October. 499 euros per person.' }
    ], key: 'Flug und Hotel im Juli', c: 0 },
  { id: 'l2-048', s: 'Sie haben wenig Zeit. Sie suchen eine Putzhilfe für die ganze Wohnung.', sEn: 'You have little time. You are looking for a cleaner for the whole flat.',
    ads: [
      { t: 'Hilfe im Haushalt', b: 'Ich putze Ihre Wohnung.\n15 Euro pro Stunde. Maria, Tel. 0157 44 55 66', en: 'Help in the home. I clean your flat. 15 euros per hour. Maria, Tel. 0157 44 55 66.' },
      { t: 'Fenster-Service Klar', b: 'Wir putzen nur Fenster.\nAuch am Samstag.', en: 'Klar window service. We only clean windows. Also on Saturday.' }
    ], key: 'Ich putze Ihre Wohnung', c: 0 },
  { id: 'l2-049', s: 'Sie möchten Yoga machen. Sie haben nur am Morgen Zeit.', sEn: 'You want to do yoga. You only have time in the morning.',
    ads: [
      { t: 'Yoga am Abend', b: 'Montag und Mittwoch, 19 Uhr\nim Sportzentrum', en: 'Yoga in the evening. Monday and Wednesday, 7 pm, at the sports centre.' },
      { t: 'Yoga am Morgen', b: 'Dienstag und Freitag, 7.30 Uhr\nim Sportzentrum', en: 'Yoga in the morning. Tuesday and Friday, 7.30 am, at the sports centre.' }
    ], key: 'Dienstag und Freitag, 7.30 Uhr', c: 1 },
  { id: 'l2-050', s: 'Sie brauchen eine Waschmaschine. Sie möchten eine gebrauchte Maschine kaufen.', sEn: 'You need a washing machine. You want to buy a used machine.',
    ads: [
      { t: 'Waschmaschine, neu', b: 'Diese Woche im Angebot.\n399 Euro', en: 'Washing machine, new. On offer this week. 399 euros.' },
      { t: 'Waschmaschine, 2 Jahre alt', b: 'Geht noch sehr gut. 120 Euro.\nTel. 0151 22 33 44', en: 'Washing machine, 2 years old. Still works very well. 120 euros. Tel. 0151 22 33 44.' }
    ], key: 'Waschmaschine, 2 Jahre alt', c: 1 },
  { id: 'l2-051', s: 'Sie suchen ein Hotel in der Nähe vom Bahnhof.', sEn: 'You are looking for a hotel near the station.',
    ads: [
      { t: 'Hotel Central', b: 'Nur 2 Minuten zum Hauptbahnhof.\nDoppelzimmer 89 Euro', en: 'Hotel Central. Only 2 minutes to the main station. Double room 89 euros.' },
      { t: 'Hotel Waldruhe', b: 'Ruhig im Wald, 10 km von der Stadt.\nDoppelzimmer 79 Euro', en: 'Hotel Waldruhe. Quiet in the forest, 10 km from town. Double room 79 euros.' }
    ], key: 'Nur 2 Minuten zum Hauptbahnhof', c: 0 },
  { id: 'l2-052', s: 'Sie haben Zahnschmerzen. Heute ist Sonntag.', sEn: 'You have toothache. Today is Sunday.',
    ads: [
      { t: 'Zahnarzt Dr. Berg', b: 'Sprechstunde: Mo.-Fr. 8-18 Uhr\nTel. 0711 23 45 67', en: 'Dentist Dr Berg. Consultation hours: Mon to Fri 8 am to 6 pm. Tel. 0711 23 45 67.' },
      { t: 'Zahnarzt-Notdienst', b: 'Samstag und Sonntag 9-21 Uhr\nTel. 0711 99 88 77', en: 'Emergency dentist. Saturday and Sunday 9 am to 9 pm. Tel. 0711 99 88 77.' }
    ], key: 'Samstag und Sonntag 9-21 Uhr', c: 1 },
  { id: 'l2-053', s: 'Sie möchten Spanisch lernen. Sie haben nur am Samstag Zeit.', sEn: 'You want to learn Spanish. You only have time on Saturday.',
    ads: [
      { t: 'Spanisch am Abend', b: 'Mo. und Mi. 18-20 Uhr.\nKleine Gruppen.', en: 'Spanish in the evening. Mon and Wed 6 pm to 8 pm. Small groups.' },
      { t: 'Spanisch am Wochenende', b: 'Sa. 10-13 Uhr.\nKleine Gruppen.', en: 'Spanish at the weekend. Sat 10 am to 1 pm. Small groups.' }
    ], key: 'Sa. 10-13 Uhr', c: 1 },
  { id: 'l2-054', s: 'Sie möchten am Wochenende Ihre Eltern besuchen. Sie brauchen ein Auto für Samstag und Sonntag.', sEn: 'You want to visit your parents at the weekend. You need a car for Saturday and Sunday.',
    ads: [
      { t: 'Auto mieten bei Rent24', b: 'Mo.-Fr. 29 Euro pro Tag.\nAm Wochenende geschlossen.', en: 'Rent a car at Rent24. Mon to Fri 29 euros per day. Closed at the weekend.' },
      { t: 'Wochenend-Angebot', b: 'Auto von Freitag 18 Uhr bis Montag 8 Uhr:\nnur 59 Euro', en: 'Weekend offer. Car from Friday 6 pm to Monday 8 am: only 59 euros.' }
    ], key: 'von Freitag 18 Uhr bis Montag 8 Uhr', c: 1 },
  { id: 'l2-055', s: 'Sie möchten Tennis spielen. Sie haben keinen Tennisschläger.', sEn: 'You want to play tennis. You do not have a tennis racket.',
    ads: [
      { t: 'Tennisclub Rot-Weiß', b: 'Plätze 12 Euro pro Stunde.\nBitte Schläger mitbringen.', en: 'Rot-Weiß tennis club. Courts 12 euros per hour. Please bring a racket.' },
      { t: 'Tennishalle Süd', b: 'Plätze 15 Euro pro Stunde.\nSchläger können Sie bei uns mieten.', en: 'Süd tennis hall. Courts 15 euros per hour. You can rent rackets from us.' }
    ], key: 'Schläger können Sie bei uns mieten', c: 1 },
  { id: 'l2-056', s: 'Sie sind Koch. Sie möchten nicht am Wochenende arbeiten.', sEn: 'You are a cook. You do not want to work at the weekend.',
    ads: [
      { t: 'Kantine sucht Koch/Köchin', b: 'Mo.-Fr. 7-15 Uhr.\nAm Wochenende frei.', en: 'Canteen is looking for a cook. Mon to Fri 7 am to 3 pm. Weekends free.' },
      { t: 'Restaurant sucht Koch/Köchin', b: 'Mi.-So. 17-23 Uhr.\nGutes Geld.', en: 'Restaurant is looking for a cook. Wed to Sun 5 pm to 11 pm. Good pay.' }
    ], key: 'Am Wochenende frei', c: 0 },
  { id: 'l2-057', s: 'Sie möchten am Morgen frische Brötchen. Sie möchten nicht zur Bäckerei gehen.', sEn: 'You want fresh bread rolls in the morning. You do not want to go to the bakery.',
    ads: [
      { t: 'Frühstücks-Service', b: 'Wir bringen frische Brötchen zu Ihnen.\nJeden Morgen ab 6 Uhr.', en: 'Breakfast service. We bring fresh bread rolls to you. Every morning from 6 am.' },
      { t: 'Bäckerei Krause', b: 'Frische Brötchen ab 6 Uhr.\nNur hier im Geschäft.', en: 'Krause bakery. Fresh bread rolls from 6 am. Only here in the shop.' }
    ], key: 'Wir bringen frische Brötchen zu Ihnen', c: 0 },
  { id: 'l2-058', s: 'Sie sprechen noch nicht gut Deutsch. Sie möchten eine Stadtführung auf Englisch machen.', sEn: 'You do not speak German well yet. You want to take a city tour in English.',
    ads: [
      { t: 'Stadtführung', b: 'Auf Deutsch, jeden Tag 11 Uhr.\nTreffpunkt: Rathaus', en: 'City tour. In German, every day at 11 am. Meeting point: town hall.' },
      { t: 'City Tour', b: 'Stadtführung auf Englisch.\nSa. und So. 14 Uhr, Treffpunkt: Rathaus', en: 'City tour. City tour in English. Sat and Sun 2 pm, meeting point: town hall.' }
    ], key: 'Stadtführung auf Englisch', c: 1 }
);

/* Lesen Teil 1, batch 1: meet, visit, invite, plans. */
A1DATA.lesen[1].push(
  { id: 'l1t-01', kind: 'email', from: 'Sabine Wolf', subject: 'Sommerfest der Firma',
    text: 'Liebe Kolleginnen und Kollegen,\nam Freitag, 12. Juli, haben wir unser Sommerfest. Wir feiern im Restaurant Seeblick am Stadtsee. Das Fest beginnt um 18 Uhr. Um 17.30 Uhr fährt ein Bus vor der Firma ab. Essen und Getränke bezahlt die Firma. Bitte sagen Sie mir bis Montag: Kommen Sie mit? Ihre Familie ist auch herzlich eingeladen.\nViele Grüße\nSabine Wolf',
    en: 'Dear colleagues, on Friday, 12 July, we have our summer party. We are celebrating at the Seeblick restaurant by the town lake. The party starts at 6 pm. At 5.30 pm a bus leaves from in front of the company. The company pays for food and drinks. Please tell me by Monday: are you coming? Your family is also warmly invited. Best wishes, Sabine Wolf',
    items: [
      { id: 'l1t-01a', s: 'Das Sommerfest ist am Freitag.', sEn: 'The summer party is on Friday.', key: 'am Freitag, 12. Juli', c: true },
      { id: 'l1t-01b', s: 'Das Fest ist in der Firma.', sEn: 'The party is at the company.', key: 'im Restaurant Seeblick', c: false },
      { id: 'l1t-01c', s: 'Der Bus fährt um 18 Uhr ab.', sEn: 'The bus leaves at 6 pm.', key: 'Um 17.30 Uhr fährt ein Bus', c: false },
      { id: 'l1t-01d', s: 'Die Kollegen müssen das Essen nicht bezahlen.', sEn: 'The colleagues do not have to pay for the food.', key: 'Essen und Getränke bezahlt die Firma', c: true },
      { id: 'l1t-01e', s: 'Die Familie darf auch kommen.', sEn: 'The family may come too.', key: 'Ihre Familie ist auch herzlich eingeladen', c: true }
    ] },
  { id: 'l1t-02', kind: 'email', from: 'Jonas', subject: 'Samstag geht leider nicht',
    text: 'Hallo Mia,\nleider kann ich am Samstag nicht mit dir ins Kino gehen. Meine Schwester heiratet am Wochenende. Ich fahre schon am Freitag mit dem Zug nach Hamburg und komme erst am Sonntagabend zurück. Hast du am Mittwoch Zeit? Wir können zusammen essen gehen. Ich kenne ein gutes Restaurant am Markt. Ruf mich bitte an!\nLiebe Grüße\nJonas',
    en: 'Hi Mia, sadly I cannot go to the cinema with you on Saturday. My sister is getting married at the weekend. I am already going to Hamburg by train on Friday and will only come back on Sunday evening. Are you free on Wednesday? We can go out to eat together. I know a good restaurant at the market. Please call me! Love, Jonas',
    items: [
      { id: 'l1t-02a', s: 'Jonas geht am Samstag mit Mia ins Kino.', sEn: 'Jonas goes to the cinema with Mia on Saturday.', key: 'leider kann ich am Samstag nicht mit dir ins Kino gehen', c: false },
      { id: 'l1t-02b', s: 'Die Schwester von Jonas heiratet.', sEn: 'Jonas\'s sister is getting married.', key: 'Meine Schwester heiratet', c: true },
      { id: 'l1t-02c', s: 'Jonas fährt mit dem Auto nach Hamburg.', sEn: 'Jonas goes to Hamburg by car.', key: 'mit dem Zug nach Hamburg', c: false },
      { id: 'l1t-02d', s: 'Jonas möchte am Mittwoch mit Mia essen gehen.', sEn: 'Jonas wants to go out to eat with Mia on Wednesday.', key: 'Hast du am Mittwoch Zeit?', c: true },
      { id: 'l1t-02e', s: 'Mia soll Jonas eine E-Mail schreiben.', sEn: 'Mia should write Jonas an email.', key: 'Ruf mich bitte an!', c: false }
    ] },
  { id: 'l1t-03', kind: 'email', from: 'Carla', subject: 'Mein Umzug',
    text: 'Hallo Sara,\nich habe endlich eine neue Wohnung! Sie hat drei Zimmer und einen Balkon. Am Samstag ziehe ich um. Kannst du mir helfen? Wir fangen um 9 Uhr an. Mein Bruder bringt ein großes Auto mit. Die neue Wohnung ist im vierten Stock, und es gibt keinen Aufzug. Am Abend bestelle ich Pizza für alle.\nLiebe Grüße\nCarla',
    en: 'Hi Sara, I finally have a new flat! It has three rooms and a balcony. On Saturday I am moving. Can you help me? We start at 9 am. My brother is bringing a big car. The new flat is on the fourth floor, and there is no lift. In the evening I will order pizza for everyone. Love, Carla',
    items: [
      { id: 'l1t-03a', s: 'Die neue Wohnung von Carla hat einen Balkon.', sEn: 'Carla\'s new flat has a balcony.', key: 'drei Zimmer und einen Balkon', c: true },
      { id: 'l1t-03b', s: 'Carla zieht am Sonntag um.', sEn: 'Carla is moving on Sunday.', key: 'Am Samstag ziehe ich um', c: false },
      { id: 'l1t-03c', s: 'Sie fangen am Morgen an.', sEn: 'They start in the morning.', key: 'Wir fangen um 9 Uhr an', c: true },
      { id: 'l1t-03d', s: 'In dem Haus gibt es einen Aufzug.', sEn: 'There is a lift in the building.', key: 'es gibt keinen Aufzug', c: false },
      { id: 'l1t-03e', s: 'Carla kocht am Abend für alle.', sEn: 'Carla cooks for everyone in the evening.', key: 'Am Abend bestelle ich Pizza für alle', c: false }
    ] },
  { id: 'l1t-04', kind: 'email', from: 'Ayşe', subject: 'Picknick am Sonntag',
    text: 'Liebe Freunde,\nam Sonntag machen wir ein Picknick im Stadtpark. Der ganze Deutschkurs kommt! Wir treffen uns um 12 Uhr am Eingang. Jeder bringt etwas zum Essen mit. Ich mache einen Nudelsalat. Teller und Tassen habe ich schon. Regnet es? Dann essen wir in der Sprachschule, Raum 3. Bitte schreibt mir bis Freitag: Kommt ihr?\nLiebe Grüße\nEure Ayşe',
    en: 'Dear friends, on Sunday we are having a picnic in the town park. The whole German course is coming! We are meeting at 12 noon at the entrance. Everyone brings something to eat. I am making a pasta salad. I already have plates and cups. Is it raining? Then we eat in the language school, room 3. Please write to me by Friday: are you coming? Love, Ayşe',
    items: [
      { id: 'l1t-04a', s: 'Das Picknick ist am Sonntag.', sEn: 'The picnic is on Sunday.', key: 'am Sonntag machen wir ein Picknick', c: true },
      { id: 'l1t-04b', s: 'Sie treffen sich am Nachmittag.', sEn: 'They meet in the afternoon.', key: 'Wir treffen uns um 12 Uhr am Eingang', c: false },
      { id: 'l1t-04c', s: 'Die Freunde sollen Teller mitbringen.', sEn: 'The friends should bring plates.', key: 'Teller und Tassen habe ich schon', c: false },
      { id: 'l1t-04d', s: 'Bei Regen essen sie in der Sprachschule.', sEn: 'If it rains, they eat in the language school.', key: 'Dann essen wir in der Sprachschule', c: true },
      { id: 'l1t-04e', s: 'Die Freunde sollen bis Donnerstag antworten.', sEn: 'The friends should answer by Thursday.', key: 'bis Freitag', c: false }
    ] },
  { id: 'l1t-05', kind: 'email', from: 'Peter Becker', subject: 'Bitte rufen Sie mich an',
    text: 'Liebe Frau Nowak,\nich bin ab Montag zwei Wochen im Urlaub. Vorher muss ich noch mit Ihnen über das Projekt Lindner sprechen. Können Sie mich morgen anrufen? Ich bin bis 16 Uhr im Büro. Meine Nummer ist 0711 34 56 78. Von 14 bis 15 Uhr habe ich einen Termin. Dann bin ich nicht da.\nViele Grüße\nPeter Becker',
    en: 'Dear Ms Nowak, from Monday I am on holiday for two weeks. Before that I still have to talk to you about the Lindner project. Can you call me tomorrow? I am in the office until 4 pm. My number is 0711 34 56 78. From 2 pm to 3 pm I have an appointment. Then I am not there. Best wishes, Peter Becker',
    items: [
      { id: 'l1t-05a', s: 'Herr Becker macht drei Wochen Urlaub.', sEn: 'Mr Becker is going on holiday for three weeks.', key: 'zwei Wochen im Urlaub', c: false },
      { id: 'l1t-05b', s: 'Frau Nowak soll Herrn Becker morgen anrufen.', sEn: 'Ms Nowak should call Mr Becker tomorrow.', key: 'Können Sie mich morgen anrufen?', c: true },
      { id: 'l1t-05c', s: 'Herr Becker ist bis 18 Uhr im Büro.', sEn: 'Mr Becker is in the office until 6 pm.', key: 'bis 16 Uhr im Büro', c: false },
      { id: 'l1t-05d', s: 'Um 14.30 Uhr kann Herr Becker nicht telefonieren.', sEn: 'At 2.30 pm Mr Becker cannot take a call.', key: 'Von 14 bis 15 Uhr habe ich einen Termin', c: true },
      { id: 'l1t-05e', s: 'Herr Becker möchte über ein Projekt sprechen.', sEn: 'Mr Becker wants to talk about a project.', key: 'über das Projekt Lindner sprechen', c: true }
    ] },
  { id: 'l1t-06', kind: 'note', from: 'Kindergarten Sonnenschein', subject: 'Sommerfest im Kindergarten',
    text: 'Liebe Eltern,\nam Freitag, 20. Juni, feiern wir unser Sommerfest. Es beginnt um 15 Uhr. Die Kinder spielen Theater. Bitte bringen Sie einen Kuchen oder einen Salat mit. Getränke gibt es im Kindergarten. Bitte sagen Sie uns bis 13. Juni: Wie viele Personen kommen?\nViele Grüße\nIhr Team vom Kindergarten Sonnenschein',
    en: 'Dear parents, on Friday, 20 June, we are celebrating our summer party. It starts at 3 pm. The children are putting on a play. Please bring a cake or a salad. There will be drinks at the kindergarten. Please tell us by 13 June: how many people are coming? Best wishes, your team at Sonnenschein kindergarten',
    items: [
      { id: 'l1t-06a', s: 'Das Fest beginnt am Nachmittag.', sEn: 'The party starts in the afternoon.', key: 'Es beginnt um 15 Uhr', c: true },
      { id: 'l1t-06b', s: 'Die Eltern spielen Theater.', sEn: 'The parents put on a play.', key: 'Die Kinder spielen Theater', c: false },
      { id: 'l1t-06c', s: 'Die Eltern sollen etwas zum Essen mitbringen.', sEn: 'The parents should bring something to eat.', key: 'einen Kuchen oder einen Salat', c: true },
      { id: 'l1t-06d', s: 'Die Eltern sollen Getränke mitbringen.', sEn: 'The parents should bring drinks.', key: 'Getränke gibt es im Kindergarten', c: false },
      { id: 'l1t-06e', s: 'Die Eltern sollen bis 20. Juni antworten.', sEn: 'The parents should answer by 20 June.', key: 'bis 13. Juni', c: false }
    ] },
  { id: 'l1t-07', kind: 'email', from: 'TSV Grünwald', subject: 'Ausflug im September',
    text: 'Liebe Freunde vom TSV,\nunser Ausflug ist dieses Jahr am Sonntag, 8. September. Wir fahren mit dem Bus an den Chiemsee. Abfahrt ist um 8 Uhr am Sportplatz. Die Fahrt kostet 15 Euro, Kinder bezahlen 8 Euro. Das Mittagessen bezahlt jeder selbst. Um 19 Uhr sind wir wieder zurück. Bitte sagen Sie Thomas bis Ende August: Kommen Sie mit?\nSportliche Grüße\nIhr TSV-Team',
    en: 'Dear friends of TSV, this year our trip is on Sunday, 8 September. We are going to Lake Chiemsee by bus. Departure is at 8 am at the sports ground. The trip costs 15 euros, children pay 8 euros. Everyone pays for their own lunch. At 7 pm we are back again. Please tell Thomas by the end of August: are you coming? Sporty greetings, your TSV team',
    items: [
      { id: 'l1t-07a', s: 'Der Ausflug ist am Samstag.', sEn: 'The trip is on Saturday.', key: 'am Sonntag, 8. September', c: false },
      { id: 'l1t-07b', s: 'Der Bus fährt am Sportplatz ab.', sEn: 'The bus leaves from the sports ground.', key: 'Abfahrt ist um 8 Uhr am Sportplatz', c: true },
      { id: 'l1t-07c', s: 'Für Kinder kostet die Fahrt 15 Euro.', sEn: 'For children the trip costs 15 euros.', key: 'Kinder bezahlen 8 Euro', c: false },
      { id: 'l1t-07d', s: 'Das Mittagessen ist im Preis.', sEn: 'Lunch is included in the price.', key: 'Das Mittagessen bezahlt jeder selbst', c: false },
      { id: 'l1t-07e', s: 'Die Gruppe ist am Abend wieder zurück.', sEn: 'The group is back in the evening.', key: 'Um 19 Uhr sind wir wieder zurück', c: true }
    ] },
  { id: 'l1t-08', kind: 'email', from: 'Wei', subject: 'Abendessen am Dienstag?',
    text: 'Hallo Martin,\nich bin nächste Woche für meine Firma in Köln. Ich wohne im Hotel Rheinblick am Bahnhof. Am Dienstag habe ich ab 18 Uhr Zeit. Möchtest du mit mir essen? Das Hotel hat ein gutes Restaurant. Ich lade dich ein! Am Mittwoch fliege ich schon um 7 Uhr zurück nach München. Schreib mir bitte eine SMS.\nBis bald\nWei',
    en: 'Hi Martin, next week I am in Cologne for my company. I am staying at the Hotel Rheinblick by the station. On Tuesday I am free from 6 pm. Would you like to eat with me? The hotel has a good restaurant. It is my treat! On Wednesday I already fly back to Munich at 7 am. Please send me a text message. See you soon, Wei',
    items: [
      { id: 'l1t-08a', s: 'Wei ist nächste Woche in Köln.', sEn: 'Wei is in Cologne next week.', key: 'nächste Woche für meine Firma in Köln', c: true },
      { id: 'l1t-08b', s: 'Wei wohnt bei Martin.', sEn: 'Wei is staying with Martin.', key: 'Ich wohne im Hotel Rheinblick', c: false },
      { id: 'l1t-08c', s: 'Wei hat am Dienstagabend Zeit.', sEn: 'Wei is free on Tuesday evening.', key: 'Am Dienstag habe ich ab 18 Uhr Zeit', c: true },
      { id: 'l1t-08d', s: 'Martin soll das Essen bezahlen.', sEn: 'Martin should pay for the meal.', key: 'Ich lade dich ein!', c: false },
      { id: 'l1t-08e', s: 'Wei fährt am Mittwoch mit dem Zug nach München.', sEn: 'Wei goes to Munich by train on Wednesday.', key: 'fliege ich schon um 7 Uhr zurück', c: false }
    ] },
  { id: 'l1t-09', kind: 'email', from: 'Fatima', subject: 'Danke für die Einladung!',
    text: 'Liebe Petra,\nvielen Dank für die Einladung zum Konzert am Samstag! Ich komme sehr gern. Mein Zug kommt um 17 Uhr an. Ich nehme dann ein Taxi zu dir. Ich darf bei euch im Gästezimmer schlafen, das ist super. Soll ich etwas mitbringen? Ich kann auch beim Kochen helfen. Am Sonntag fahre ich um 14 Uhr zurück.\nBis Samstag!\nFatima',
    en: 'Dear Petra, thank you very much for the invitation to the concert on Saturday! I am very happy to come. My train arrives at 5 pm. I will then take a taxi to your place. I may sleep in your guest room, that is great. Should I bring something? I can also help with the cooking. On Sunday I go back at 2 pm. See you on Saturday! Fatima',
    items: [
      { id: 'l1t-09a', s: 'Fatima kommt gern zum Konzert.', sEn: 'Fatima is happy to come to the concert.', key: 'Ich komme sehr gern', c: true },
      { id: 'l1t-09b', s: 'Petra holt Fatima am Bahnhof ab.', sEn: 'Petra picks Fatima up at the station.', key: 'Ich nehme dann ein Taxi zu dir', c: false },
      { id: 'l1t-09c', s: 'Fatima schläft in einem Hotel.', sEn: 'Fatima sleeps in a hotel.', key: 'im Gästezimmer', c: false },
      { id: 'l1t-09d', s: 'Fatima kann beim Kochen helfen.', sEn: 'Fatima can help with the cooking.', key: 'Ich kann auch beim Kochen helfen', c: true },
      { id: 'l1t-09e', s: 'Fatima fährt am Sonntagmorgen zurück.', sEn: 'Fatima goes back on Sunday morning.', key: 'Am Sonntag fahre ich um 14 Uhr zurück', c: false }
    ] },
  { id: 'l1t-10', kind: 'note', from: 'Gerda Schröder', subject: 'Ihr Paket',
    text: 'Lieber Herr Ali,\ndie Post war heute um 11 Uhr da. Sie waren nicht zu Hause. Ich habe Ihr Paket. Es ist sehr schwer! Ich bin heute bis 18 Uhr da. Morgen fahre ich zu meiner Tochter nach Bremen. Bitte klingeln Sie heute noch bei mir. Ich wohne im ersten Stock, links.\nViele Grüße\nGerda Schröder',
    en: 'Dear Mr Ali, the post came today at 11 am. You were not at home. I have your parcel. It is very heavy! I am here today until 6 pm. Tomorrow I am going to my daughter in Bremen. Please ring my bell today. I live on the first floor, on the left. Best wishes, Gerda Schröder',
    items: [
      { id: 'l1t-10a', s: 'Frau Schröder hat ein Paket für Herrn Ali.', sEn: 'Ms Schröder has a parcel for Mr Ali.', key: 'Ich habe Ihr Paket', c: true },
      { id: 'l1t-10b', s: 'Das Paket ist leicht.', sEn: 'The parcel is light.', key: 'Es ist sehr schwer', c: false },
      { id: 'l1t-10c', s: 'Herr Ali kann das Paket heute bis 18 Uhr holen.', sEn: 'Mr Ali can collect the parcel today until 6 pm.', key: 'Ich bin heute bis 18 Uhr da', c: true },
      { id: 'l1t-10d', s: 'Frau Schröder ist morgen zu Hause.', sEn: 'Ms Schröder is at home tomorrow.', key: 'Morgen fahre ich zu meiner Tochter nach Bremen', c: false },
      { id: 'l1t-10e', s: 'Frau Schröder wohnt im ersten Stock.', sEn: 'Ms Schröder lives on the first floor.', key: 'im ersten Stock, links', c: true }
    ] }
);

/* Lesen Teil 1, batch 2: family, work, neighbours, course. */
A1DATA.lesen[1].push(
  { id: 'l1t-11', kind: 'note', from: 'Mama', subject: 'Ich bin beim Arzt',
    text: 'Hallo Leon,\nich bin beim Arzt und komme erst um 14 Uhr nach Hause. Dein Essen ist im Kühlschrank. Mach es bitte in der Mikrowelle warm. Papa holt deine Schwester um 13 Uhr vom Kindergarten ab. Bitte mach deine Hausaufgaben. Um 16 Uhr hast du Fußballtraining. Vergiss deine Sportschuhe nicht!\nKuss\nMama',
    en: 'Hi Leon, I am at the doctor\'s and will only come home at 2 pm. Your food is in the fridge. Please heat it up in the microwave. Dad is picking your sister up from kindergarten at 1 pm. Please do your homework. At 4 pm you have football training. Do not forget your sports shoes! Kisses, Mum',
    items: [
      { id: 'l1t-11a', s: 'Die Mutter ist beim Arzt.', sEn: 'The mother is at the doctor\'s.', key: 'ich bin beim Arzt', c: true },
      { id: 'l1t-11b', s: 'Das Essen für Leon ist im Kühlschrank.', sEn: 'Leon\'s food is in the fridge.', key: 'Dein Essen ist im Kühlschrank', c: true },
      { id: 'l1t-11c', s: 'Leon holt seine Schwester vom Kindergarten ab.', sEn: 'Leon picks his sister up from kindergarten.', key: 'Papa holt deine Schwester', c: false },
      { id: 'l1t-11d', s: 'Leon hat um 16 Uhr Training.', sEn: 'Leon has training at 4 pm.', key: 'Um 16 Uhr hast du Fußballtraining', c: true },
      { id: 'l1t-11e', s: 'Leon braucht heute keine Sportschuhe.', sEn: 'Leon does not need sports shoes today.', key: 'Vergiss deine Sportschuhe nicht', c: false }
    ] },
  { id: 'l1t-12', kind: 'email', from: 'Anna', subject: 'Meine Reise nach Wien',
    text: 'Hallo Tim,\nhier ist mein Plan für die Reise nach Wien. Am Montag fliege ich um 9.15 Uhr ab. Am Nachmittag habe ich ein Meeting mit Herrn Gruber. Am Dienstag habe ich den ganzen Tag einen Kurs. Am Mittwochabend komme ich zurück. Am Donnerstag bin ich wieder im Büro. Ich lese meine E-Mails jeden Abend.\nGruß\nAnna',
    en: 'Hi Tim, here is my plan for the trip to Vienna. On Monday my flight leaves at 9.15 am. In the afternoon I have a meeting with Mr Gruber. On Tuesday I have a course all day. On Wednesday evening I come back. On Thursday I am back in the office. I read my emails every evening. Regards, Anna',
    items: [
      { id: 'l1t-12a', s: 'Anna fliegt am Montagvormittag nach Wien.', sEn: 'Anna flies to Vienna on Monday morning.', key: 'Am Montag fliege ich um 9.15 Uhr ab', c: true },
      { id: 'l1t-12b', s: 'Am Montagnachmittag trifft Anna Herrn Gruber.', sEn: 'On Monday afternoon Anna meets Mr Gruber.', key: 'Am Nachmittag habe ich ein Meeting mit Herrn Gruber', c: true },
      { id: 'l1t-12c', s: 'Am Dienstag hat Anna einen Kurs.', sEn: 'On Tuesday Anna has a course.', key: 'Am Dienstag habe ich den ganzen Tag einen Kurs', c: true },
      { id: 'l1t-12d', s: 'Anna ist am Mittwoch wieder im Büro.', sEn: 'Anna is back in the office on Wednesday.', key: 'Am Donnerstag bin ich wieder im Büro', c: false },
      { id: 'l1t-12e', s: 'Anna liest ihre E-Mails nur am Morgen.', sEn: 'Anna only reads her emails in the morning.', key: 'Ich lese meine E-Mails jeden Abend', c: false }
    ] },
  { id: 'l1t-13', kind: 'email', from: 'Lukas', subject: 'Kochabend bei mir',
    text: 'Hallo Ben,\nam Freitag koche ich für meine Freunde. Kommst du auch? Wir essen um 19.30 Uhr. Es gibt Fisch mit Reis und Gemüse. Du isst keinen Fisch? Kein Problem, ich mache auch eine Gemüsesuppe. Kannst du bitte Brot mitbringen? Meine neue Adresse ist Lindenstraße 22. Der Bus Nummer 5 hält direkt vor dem Haus.\nBis Freitag\nLukas',
    en: 'Hi Ben, on Friday I am cooking for my friends. Are you coming too? We eat at 7.30 pm. There is fish with rice and vegetables. You do not eat fish? No problem, I am also making a vegetable soup. Can you please bring bread? My new address is Lindenstraße 22. The number 5 bus stops right in front of the house. See you on Friday, Lukas',
    items: [
      { id: 'l1t-13a', s: 'Lukas kocht am Freitag für seine Freunde.', sEn: 'Lukas is cooking for his friends on Friday.', key: 'am Freitag koche ich für meine Freunde', c: true },
      { id: 'l1t-13b', s: 'Das Essen beginnt um halb acht.', sEn: 'The meal starts at half past seven.', key: 'Wir essen um 19.30 Uhr', c: true },
      { id: 'l1t-13c', s: 'Es gibt nur Fisch.', sEn: 'There is only fish.', key: 'ich mache auch eine Gemüsesuppe', c: false },
      { id: 'l1t-13d', s: 'Ben soll Wein mitbringen.', sEn: 'Ben should bring wine.', key: 'Kannst du bitte Brot mitbringen?', c: false },
      { id: 'l1t-13e', s: 'Der Bus hält vor dem Haus von Lukas.', sEn: 'The bus stops in front of Lukas\'s house.', key: 'Der Bus Nummer 5 hält direkt vor dem Haus', c: true }
    ] },
  { id: 'l1t-14', kind: 'note', from: 'Familie Kaya', subject: 'Party am Samstag',
    text: 'Liebe Nachbarn,\nam Samstag, 14. Mai, feiern wir den Geburtstag von unserem Sohn. Die Party beginnt um 20 Uhr im Hof. Es wird vielleicht ein bisschen laut. Um 23 Uhr gehen wir alle in die Wohnung. Sie sind herzlich eingeladen! Es gibt Essen und Getränke für alle. Sie haben Fragen? Wir wohnen im Erdgeschoss rechts.\nViele Grüße\nFamilie Kaya',
    en: 'Dear neighbours, on Saturday, 14 May, we are celebrating our son\'s birthday. The party starts at 8 pm in the courtyard. It may get a bit loud. At 11 pm we all go into the flat. You are warmly invited! There is food and drink for everyone. Do you have questions? We live on the ground floor on the right. Best wishes, the Kaya family',
    items: [
      { id: 'l1t-14a', s: 'Die Tochter von Familie Kaya hat Geburtstag.', sEn: 'The Kaya family\'s daughter has a birthday.', key: 'den Geburtstag von unserem Sohn', c: false },
      { id: 'l1t-14b', s: 'Die Party ist im Hof.', sEn: 'The party is in the courtyard.', key: 'um 20 Uhr im Hof', c: true },
      { id: 'l1t-14c', s: 'Ab 23 Uhr feiert die Familie in der Wohnung.', sEn: 'From 11 pm the family celebrates in the flat.', key: 'Um 23 Uhr gehen wir alle in die Wohnung', c: true },
      { id: 'l1t-14d', s: 'Die Nachbarn dürfen auch zur Party kommen.', sEn: 'The neighbours may also come to the party.', key: 'Sie sind herzlich eingeladen', c: true },
      { id: 'l1t-14e', s: 'Familie Kaya wohnt im ersten Stock.', sEn: 'The Kaya family lives on the first floor.', key: 'im Erdgeschoss rechts', c: false }
    ] },
  { id: 'l1t-15', kind: 'email', from: 'Susanne Lehmann', subject: 'Deutschkurs: neuer Raum',
    text: 'Liebe Kursteilnehmer,\nab nächster Woche haben wir einen neuen Raum. Wir sind dann in Raum 214 im zweiten Stock. Der Kurs beginnt wie immer um 18 Uhr. Am Donnerstag, 3. Oktober, ist ein Feiertag. Dann haben wir keinen Unterricht. Am Dienstag schreiben wir einen kleinen Test. Bitte bringen Sie Ihr Wörterbuch mit.\nViele Grüße\nSusanne Lehmann',
    en: 'Dear course participants, from next week we have a new room. We will then be in room 214 on the second floor. The course starts at 6 pm as usual. Thursday, 3 October, is a public holiday. Then we have no lessons. On Tuesday we are writing a little test. Please bring your dictionary. Best wishes, Susanne Lehmann',
    items: [
      { id: 'l1t-15a', s: 'Der Kurs ist ab nächster Woche in einem anderen Raum.', sEn: 'From next week the course is in a different room.', key: 'ab nächster Woche haben wir einen neuen Raum', c: true },
      { id: 'l1t-15b', s: 'Der neue Raum ist im ersten Stock.', sEn: 'The new room is on the first floor.', key: 'im zweiten Stock', c: false },
      { id: 'l1t-15c', s: 'Der Kurs beginnt jetzt um 19 Uhr.', sEn: 'The course now starts at 7 pm.', key: 'Der Kurs beginnt wie immer um 18 Uhr', c: false },
      { id: 'l1t-15d', s: 'Am 3. Oktober gibt es keinen Kurs.', sEn: 'There is no course on 3 October.', key: 'Dann haben wir keinen Unterricht', c: true },
      { id: 'l1t-15e', s: 'Am Dienstag gibt es einen Test.', sEn: 'There is a test on Tuesday.', key: 'Am Dienstag schreiben wir einen kleinen Test', c: true }
    ] },
  { id: 'l1t-16', kind: 'email', from: 'Julia', subject: 'Kannst du mir helfen?',
    text: 'Hallo Nina,\nich fliege am Samstag für zehn Tage nach Spanien. Kannst du bitte meinen Blumen Wasser geben? Zweimal in der Woche ist genug. Den Schlüssel bekommst du am Freitag von mir. Meine Katze ist bei meiner Mutter. Am 23. Juli bin ich wieder da. Dann bringe ich dir etwas aus Spanien mit!\nDanke und liebe Grüße\nJulia',
    en: 'Hi Nina, on Saturday I am flying to Spain for ten days. Can you please water my plants? Twice a week is enough. You will get the key from me on Friday. My cat is staying with my mother. On 23 July I am back. Then I will bring you something from Spain! Thanks and love, Julia',
    items: [
      { id: 'l1t-16a', s: 'Julia fährt mit dem Zug nach Spanien.', sEn: 'Julia goes to Spain by train.', key: 'ich fliege am Samstag', c: false },
      { id: 'l1t-16b', s: 'Julia ist zehn Tage weg.', sEn: 'Julia is away for ten days.', key: 'für zehn Tage', c: true },
      { id: 'l1t-16c', s: 'Nina soll jeden Tag zu Julia gehen.', sEn: 'Nina should go to Julia\'s every day.', key: 'Zweimal in der Woche ist genug', c: false },
      { id: 'l1t-16d', s: 'Nina bekommt den Schlüssel am Freitag.', sEn: 'Nina gets the key on Friday.', key: 'Den Schlüssel bekommst du am Freitag', c: true },
      { id: 'l1t-16e', s: 'Die Katze bleibt in Julias Wohnung.', sEn: 'The cat stays in Julia\'s flat.', key: 'Meine Katze ist bei meiner Mutter', c: false }
    ] },
  { id: 'l1t-17', kind: 'email', from: 'Oma', subject: 'Mein Besuch',
    text: 'Liebe Emma,\nich freue mich sehr! Am Donnerstag komme ich zu euch nach Rostock. Ich komme mit dem Auto und bin um 11 Uhr bei euch. Ich bleibe bis Sonntag. Ich bringe dir ein Buch mit. Am Freitag gehen wir zusammen in den Zoo, ja? Danach essen wir ein Eis.\nViele Küsse\nDeine Oma',
    en: 'Dear Emma, I am very happy! On Thursday I am coming to see you in Rostock. I am coming by car and will be at your place at 11 am. I am staying until Sunday. I am bringing you a book. On Friday we will go to the zoo together, OK? After that we will have an ice cream. Lots of kisses, your Grandma',
    items: [
      { id: 'l1t-17a', s: 'Die Oma kommt am Donnerstag nach Rostock.', sEn: 'Grandma comes to Rostock on Thursday.', key: 'Am Donnerstag komme ich zu euch nach Rostock', c: true },
      { id: 'l1t-17b', s: 'Die Oma kommt mit dem Zug.', sEn: 'Grandma comes by train.', key: 'Ich komme mit dem Auto', c: false },
      { id: 'l1t-17c', s: 'Die Oma kommt am Nachmittag.', sEn: 'Grandma arrives in the afternoon.', key: 'bin um 11 Uhr bei euch', c: false },
      { id: 'l1t-17d', s: 'Die Oma bleibt bis Sonntag.', sEn: 'Grandma stays until Sunday.', key: 'Ich bleibe bis Sonntag', c: true },
      { id: 'l1t-17e', s: 'Am Freitag gehen Emma und die Oma ins Museum.', sEn: 'On Friday Emma and Grandma go to the museum.', key: 'in den Zoo', c: false }
    ] },
  { id: 'l1t-18', kind: 'email', from: 'Klaus Wagner', subject: 'Neuer Termin',
    text: 'Sehr geehrte Frau Ivanova,\nleider kann ich am Mittwoch nicht zu unserem Termin kommen. Ich bin krank. Geht es am Freitag um 10 Uhr? Wir treffen uns dann in meinem Büro, Zimmer 305. Bitte bringen Sie die Rechnungen vom Mai mit. Ich bin bis Donnerstag zu Hause. Bitte rufen Sie nicht an. Schreiben Sie mir lieber eine E-Mail.\nMit freundlichen Grüßen\nKlaus Wagner',
    en: 'Dear Ms Ivanova, sadly I cannot come to our appointment on Wednesday. I am ill. Does Friday at 10 am work? We will then meet in my office, room 305. Please bring the bills from May. I am at home until Thursday. Please do not call. Better write me an email. Yours sincerely, Klaus Wagner',
    items: [
      { id: 'l1t-18a', s: 'Herr Wagner ist krank.', sEn: 'Mr Wagner is ill.', key: 'Ich bin krank', c: true },
      { id: 'l1t-18b', s: 'Der neue Termin ist am Freitag.', sEn: 'The new appointment is on Friday.', key: 'Geht es am Freitag um 10 Uhr?', c: true },
      { id: 'l1t-18c', s: 'Sie treffen sich in einem Café.', sEn: 'They meet in a café.', key: 'in meinem Büro, Zimmer 305', c: false },
      { id: 'l1t-18d', s: 'Frau Ivanova soll Rechnungen mitbringen.', sEn: 'Ms Ivanova should bring bills.', key: 'Bitte bringen Sie die Rechnungen vom Mai mit', c: true },
      { id: 'l1t-18e', s: 'Frau Ivanova soll Herrn Wagner anrufen.', sEn: 'Ms Ivanova should call Mr Wagner.', key: 'Bitte rufen Sie nicht an', c: false }
    ] },
  { id: 'l1t-19', kind: 'email', from: 'Paul', subject: 'Fahrradtour am Sonntag',
    text: 'Hallo Max,\nam Sonntag machen Tom und ich eine Fahrradtour zum See. Kommst du mit? Wir treffen uns um 10 Uhr vor dem Rathaus. Die Tour ist 30 Kilometer lang. Am See gibt es ein Restaurant. Dort essen wir zu Mittag. Du hast kein Fahrrad? Du kannst das Fahrrad von meinem Bruder nehmen. Das Wetter soll gut werden!\nBis Sonntag\nPaul',
    en: 'Hi Max, on Sunday Tom and I are doing a bike tour to the lake. Are you coming with us? We are meeting at 10 am in front of the town hall. The tour is 30 kilometres long. There is a restaurant at the lake. We will have lunch there. You do not have a bike? You can take my brother\'s bike. The weather is supposed to be good! See you on Sunday, Paul',
    items: [
      { id: 'l1t-19a', s: 'Paul und Tom fahren am Samstag zum See.', sEn: 'Paul and Tom go to the lake on Saturday.', key: 'am Sonntag machen Tom und ich eine Fahrradtour', c: false },
      { id: 'l1t-19b', s: 'Sie treffen sich vor dem Bahnhof.', sEn: 'They meet in front of the station.', key: 'vor dem Rathaus', c: false },
      { id: 'l1t-19c', s: 'Die Tour ist 30 Kilometer lang.', sEn: 'The tour is 30 kilometres long.', key: 'Die Tour ist 30 Kilometer lang', c: true },
      { id: 'l1t-19d', s: 'Sie essen am See im Restaurant.', sEn: 'They eat in the restaurant at the lake.', key: 'Dort essen wir zu Mittag', c: true },
      { id: 'l1t-19e', s: 'Max kann ein Fahrrad bekommen.', sEn: 'Max can get a bike.', key: 'Du kannst das Fahrrad von meinem Bruder nehmen', c: true }
    ] }
);

})(window.A1DATA);
