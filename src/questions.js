export const questions = [
  {
    question: "A pontosságról azt gondolom, hogy...",
    answers: [
      { text: "Az idő relatív", points: { Tiszi: 3, Levente: 3, Anna: 1, Laura: 1, David: 1 } },
      { text: "Szigorúan betartom", points: { Bogi: 3, Laura: 1, Kleo: 2 } },
      { text: "Javaslatként kezelem", points: { Anna: 3, } },
      { text: "Túl van értékelve", points: { Levente: 3, Anna: 2, Tiszi: 2 } }
    ]
  },
  {
    question: "Hogyan kezded a napot?",
    answers: [
      { text: "Reggeli torna", points: { Tiszi: 3, Levente: 1, Pisti: 2 } },
      { text: "5x Szundi gomb", points: { Anna: 3, David: 3, Laura: 2,  } },
      { text: "Ne szoljon hozzám senki", points: { Anna: 2, Laura: 2, Kleo: 2 } },
      { text: "Megtervezem a napom", points: { Bogi: 2 } }
    ]
  },
  { // pontok???
    question: "Karácsonyi szerep alatt hatalmasat bakizol, hogyan kezeled? ",
    answers: [
      { text: "Elsűlyedek szégyenemben, és soha többet nem megyek templomba", points: { Anna: 2, Bogi: 2, David: 1, Levente: 2, Laura: 1, Kleo:1 } },
      { text: "Én? Hibázni? Soha!", points: { Tiszi: 3, Pisti: 1, Kleo:1 } },
      { text: "Megpróbálok utólag meggyőzni mindenkit, hogy rosszul emlékeznek rá mi történt", points: {  } },
      { text: "Evésbe folytom a bánatomat", points: { Pisti: 3, Laura: 1 } }
    ]
  },
  {
    question: "Mi a véleményed az ifi füzetről?",
    answers: [
      { text: "Imádom!", points: { Laura: 2, Levente: 3, Anna: 2, Bogi: 3, David: 3 } },
      { text: "Elmegy", points: { Pisti: 3, Kleo: 3, Sámi: 1, } },
      { text: "Lehetne jobb is", points: { Tiszi: 3, Levente: 2} },
      { text: "Amennyiben rendesen meg lenne csinálva...", points: { Tiszi: 4, } }
    ]
  },
  {
    question: "Mi a kedvenc social media oldalad?",
    answers: [
      { text: "Instagram", points: { Levente: 1, Anna: 2, Laura: 2, David: 1, Bogi: 1, Kleo: 3, Sami: 2 } },
      { text: "Tiktok", points: { Bogi: 3, Laura: 1 } },
      { text: "Egyikse, én jobban szeretem a valóságot", points: { Tiszi: 3, Pisti:2 } },
      { text: "Amelyik nem lopja el az adataim", points: { Tiszi: 3, } }
    ]
  },
  {
    question: "Előbb a müzli vagy a tej?",
    answers: [
      { text: "Müzli", points: { Levente: 1, Anna: 1, Laura: 1, Bogi: 1 } },
      { text: "Tej", points: { David: 1 } },
      { text: "A tál", points: { Sami: 3, Kleo: 1, Pisti: 2 } },
      { text: "Előbb elolvasom mit tartalmaz", points: { Tiszi: 3} }
    ]
  },
  {
    //OPCIOKAT
    question: "Béla bácsi szelleme megjelenik előtted, mit csinálsz?",
    answers: [
      { text: "Sikítok", points: {Levente: 3, Bogi:3 , Kleo: 2 } },
      { text: "Who is this diva?!", points: { Anna: 5, Laura: 5, } },
      { text: "Keresztet vetek", points: { Levente: 3,  } },
      { text: "Szellemek nem léteznek", points: { Tiszi: 2, Pisti: 3, Sami: 2, David: 3 } }
    ]
  },
  {
    question: "Kapcsolatom a szemüvegekkel:",
    answers: [
      { text: "Rendszeresen használom", points: { Laura: 3, Bogi: 3 } },
      { text: "Néha használom", points: { Levente: 3, Sami: 3 } },
      { text: "Csak a gyengéknek való", points: { Pisti: 2, David: 1} },
      { text: "Nem hiszek a létezésükben", points: { Tiszi: 3, } }
    ]
  },
  {
    question: "Véleményem az AI-ról:",
    answers: [
      { text: "Megírja a házim", points: { Kleo: 3, Pisti: 2, Anna: 2, Laura: 1, Sami: 1, David: 2} },
      { text: "El fogja lopni a munkahelyem", points: { Levente: 3 } },
      { text: "Félek, hogy egyszer öntudatra ébred", points: { Anna: 2, Laura: 1, Bogi: 2 } },
      { text: "Szerintem a liberálisok találmánya, amit agymosásra használnak", points: { Tiszi: 3 } }
    ]
  },
  {
    //10 OPCIOK
    question: "Keresési előzményeim...",
    answers: [
      { text: "Mennyi koffein halálos?, Do I have impostor syndrom?,  Why is Iphone better", points: { Levente: 3, } },
      { text: "Gameplay videok, Mi az élet értelme?, ", points: { David: 3 } },
      { text: "Hogyan aludj 8 órát 3 óra alatt?, Taylor Swift hate page, Heated Rivalry edits ", points: { Laura: 3, Anna: 2 } },
      { text: "Hogyan éld túl a vizsgaidőszakot?, ", points: { Bogi: 3 } }
    ]
  },
  {
   question: "Át kell kelned egy patakon, hogy a Bagoly kőhöz(Les) juss. Mit teszel?",
    answers: [
      { text: "Átugrálok a kiálló köveken", points: { Anna: 2, Laura: 2, Sami: 3, Pisti: 3, David: 3, Bogi: 1 } },
      { text: "Körbenézek, hátha megjelenik egy uriember, hogy átvigyen a karjaiban", points: { Kleo: 2 } },
      { text: "Túlgondolom a megoldást, majd inkább leülök a patak szélére és sírok", points: { Levente: 2, Bogi: 2 } },
      { text: "Lehúzom a cipőmet és belemászok a vízbe, és élvezem ahogy a patak sodrása megtölt kinetikus energiával", points: { Tiszi: 3,  } }
    ]
  },
  { 
    //12
    question: "Válassz egy ételt:",
    answers: [
      { text: "Pacal leves", points: { Tiszi: 2, Pisti: 4, Sami: 2 } },
      { text: "Carbonara", points: { Laura: 3, Bogi: 3, Levente: 3 } },
      { text: "Bic Mac", points: { Anna: 2, David: 3, Kleo: 2 } },
      { text: "Kinai", points: { Laura: 2, David: 4 } }
    ]
  },
  {
    question: "Egy outfit, amit minden nap szivesen hordanék:",
    answers: [
      { text: "Mindegy csak kényelmes legyen", points: { Pisti: 3, Sami: 1, Kleo: 1, David: 2, Bogi: 2, Levente: 1 } },
      { text: "Ing és farmer", points: { Tiszi: 3, David: 2, Levente: 2 } },
      { text: "Pizsama", points: { Anna: 3, Kleo: 2, Sami: 1  } },
      { text: "Természetesen kiöltözök, mert ha véletlenül meghalok akkor ebben kell visszajönnöm kísérteni", points: { Anna: 2, Laura: 3 } }
    ]
  },
  {
   question: "Ingyen síhétvégét nyertél, reakciód:",
    answers: [
      { text: "EZ AZ! Minden percét ki fogom használni!", points: { Tiszi: 3, Pisti: 3, Sami: 2, David: 1 } },
      { text: "Valaki megvenné tőlem?", points: { Kleo: 3, Sami: 2, Laura: 2} },
      { text: "A lábamat oda be nem teszem", points: { Levente: 3, Laura: 3, Bogi: 2 } },
      { text: "Hát, ha nincs jobb dolgom...", points: { Anna: 3, David: 3 } }
    ]
  },
  {
    question: "Szerinted melyik összeesküvés elmélet mögött lehet igazság?",
    answers: [
      { text: "9/11 megrendezett volt", points: { Tiszi: 5 } },
      { text: "Diana hercegnő halála nem baleset volt", points: { Laura: 5, Anna: 5, Bogi: 3 } },
      { text: "Léteznek űrlények, csak titkolja a CIA", points: { Kleo: 4, Levente: 4, David: 5, Sami: 3, Pisti: 2 } },
      { text: "A Covid járvány nem volt súlyos, az oltással lettek betegek az emberek", points: { Tiszi: 5, Pisti: 2 } }
    ]
  },
  {
    //16
    question: "Szerinted ki a legkarizmatikusabb diktátor, és miért?",
    answers: [
      { text: "Putyin, mert jól lovagol", points: { Anna: 2 } },
      { text: "Orbán Viktor, mert végre értem mit jelent a 'balsors' a himnuszból", points: { Tiszi: 2 } },
      { text: "Donald Trump, mert mindig tulszárnyalja a legvadabb elképzeléseimet is", points: { Laura: 3, Levente: 2, Tiszi: 3, Sami: 2 } },
      { text: "Kim Jong Un, mert jó a haja", points: { David: 2, Anna: 2 } }
    ]
  },
  { //17
    question: "Mi lenne az első dolog amit kimentenál az égő házadból?",
    answers: [
      { text: "Macska", points: {  } },
      { text: "Laptop", points: {  } },
      { text: "Biblia", points: {  } },
      { text: "Kaja", points: {  } }
    ]
  },
  { //18
    question: "Melyik hírességgel találkoznál szivesen, ha megtehetnéd?",
    answers: [
      { text: "Madonna", points: { Laura: 3, Anna: 3, Levente: 2 } },
      { text: "Arnold Swartzenegger", points: { Pisti: 5, David: 2 } },
      { text: "Jézus", points: { Tiszi: 3, Pisti: 2, Bogi: 3 } },
      { text: "Petőfi", points: { Laura: 5 } }
    ]
  },
  { //19
    question: "Legnagyobb félelmem:",
    answers: [
      { text: "Hogy titokban hülyének gondolnak az emberek", points: { Laura: 5, Levente: 3 } },
      { text: "Hogy titokban utálnak", points: { Bogi: 5, David: 2 } },
      { text: "Az anyám", points: { Levente: 1 } },
      { text: "Hogy nyilvánosan kiröhögnek", points: { Anna: 3, David: 2 } }
    ]
  },
  { //20
    question: "Szerintem a legfontosabb emberi tulajdonság a...",
    answers: [
      { text: "Humorérzék", points: {  } },
      { text: "Alázat", points: {  } },
      { text: "Kedvesség", points: {  } },
      { text: "Segítőkészség", points: {  } }
    ]
  },
];