import { ForecastResult, QuizQuestion } from '../types';

export const DEFAULT_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q2027-01',
    category: 'Tehnologija Sjevernog pola',
    icon: 'sleigh',
    question: 'Koji je glavni problem s kojim se Djed Mraz bori na saonicama u 2027. godini?',
    options: [
      'Ažuriranje softvera baš na Staru godinu',
      'Zabrana parkiranja iznad dimnjaka bez vinjete',
      'Sobovi traže plaćeni godišnji u siječnju',
      'Sve navedeno – i još slaba baterija na hladnoći',
    ],
    correctIndex: 3,
    fact: 'Hladnoća stvarno smanjuje kapacitet litij-ionskih baterija i do 30%! Zato Djed Mraz u 2027. i dalje nosi termosicu čaja i par rezervnih sobova.',
  },
  {
    id: 'q2027-02',
    category: 'Kalendar 2027.',
    icon: 'clock',
    question: 'Na koji dan u tjednu pada Nova godina, 1. siječnja 2027. godine?',
    options: ['Srijeda', 'Četvrtak', 'Petak', 'Subota'],
    correctIndex: 2,
    fact: 'Odlična vijest za spavalice: 1. siječnja 2027. je petak, što znači produženi novogodišnji vikend bez izgovora za raniji alarm!',
  },
  {
    id: 'q2027-03',
    category: 'Novogodišnje odluke',
    icon: 'gift',
    question: 'Koji dan u siječnju statistički najviše ljudi odustane od novogodišnjih odluka (tzv. „Quitter’s Day”)?',
    options: [
      'Već 2. siječnja navečer',
      'Drugi petak u siječnju',
      'Zadnji ponedjeljak u veljači',
      'Nikad, ako se odluka ne zapiše',
    ],
    correctIndex: 1,
    fact: 'Istraživanja fitness aplikacija pokazuju da je drugi petak u siječnju kritičan dan. Tajna uspjeha za 2027.: cilj neka bude manji od police za čokoladu!',
  },
  {
    id: 'q2027-04',
    category: 'Zimska kuhinja',
    icon: 'gingerbread',
    question: 'Koje tradicionalno novogodišnje jelo simbolično donosi sreću i novac jer podsjeća na kovanice?',
    options: [
      'Leća (ili grah)',
      'Sladoled od vanilije',
      'Kruh s maslacem',
      'Špageti bez umaka',
    ],
    correctIndex: 0,
    fact: 'U Italiji i mnogim dijelovima Europe leća za Novu godinu simbolizira kovanice i blagostanje. U Hrvatskoj je pak uz leću nezaobilazna sarma za dug život lonca!',
  },
  {
    id: 'q2027-05',
    category: 'Svemir i ponoć',
    icon: 'rocket',
    question: 'Gdje na Zemlji prvo dočekuju novu 2027. godinu?',
    options: [
      'U Tokiju',
      'Na otočju Kiribati u Pacifiku',
      'U Zagrebu (ako sat žuri)',
      'U Sydneyju',
    ],
    correctIndex: 1,
    fact: 'Otok Kiritimati u državi Kiribati (UTC+14) prvi ulazi u Novu godinu – čak 13 sati prije Hrvatske. Dok mi tek režemo kolače, oni su već na kavi!',
  },
  {
    id: 'q2027-06',
    category: 'Blagdanske lampice',
    icon: 'tree',
    question: 'Koja je zemlja prva uvela tradiciju ukrašavanja božićnog drvca?',
    options: ['Australija', 'Njemačka', 'Portugal', 'Meksiko'],
    correctIndex: 1,
    fact: 'Prva dokumentirana ukrašena drvca pojavila su se u Njemačkoj u 16. stoljeću s jabukama i orasima. Lampice su stigle tek puno kasnije kad su se računi za struju navikli na prosinac!',
  },
  {
    id: 'q2027-07',
    category: 'Mjehurići i fizika',
    icon: 'champagne',
    question: 'Koliko otprilike mjehurića nastane u jednoj tipičnoj čaši pjenušca?',
    options: [
      'Oko 500 komada',
      'Oko 50 tisuća',
      'Preko milijun mjehurića',
      'Točno 2027 komada',
    ],
    correctIndex: 2,
    fact: 'Fizičari su izračunali da prosječna čaša pjenušca oslobodi oko milijun do dva milijuna sitnih mjehurića ugljičnog dioksida. Dovoljno za tisuću zdravica!',
  },
  {
    id: 'q2027-08',
    category: 'Blagdanski rekordi',
    icon: 'snowman',
    question: 'Koja država tradicionalno za Novu godinu jede 12 zrna grožđa točno uz 12 otkucaja ponoći?',
    options: ['Španjolska', 'Norveška', 'Island', 'Češka'],
    correctIndex: 0,
    fact: 'Španjolsko „las doce uvas de la suerte” donosi sreću za svaki od 12 mjeseci – ali samo ako ih uspijete pojesti bez smijeha i bez koštica!',
  },
  {
    id: 'q2027-09',
    category: 'Digitalna budućnost',
    icon: 'star',
    question: 'Što Djed Mraz u 2027. koristi umjesto papirnatog popisa „dobri i zločesti”?',
    options: [
      'Proračunsku tablicu s formulom za kolačiće',
      'Kamenje složeno po abecedi',
      'Samo pamćenje zlatne ribice',
      'Goluba pismonošu na skijama',
    ],
    correctIndex: 0,
    fact: 'Legenda kaže da tablica ima čak 8 milijardi redaka i samo jedan skriveni stupac: „Je li ostavio domaće kekse?”.',
  },
  {
    id: 'q2027-10',
    category: 'Glazbeni doček',
    icon: 'bauble',
    question: 'Koja se poznata pjesma tradicionalno pjeva u ponoć na dočeku Nove godine u mnogim zemljama engleskog govornog područja?',
    options: [
      'Happy Birthday',
      'Auld Lang Syne',
      'Sretan rođendan, Djedice',
      'Row, Row, Row Your Boat',
    ],
    correctIndex: 1,
    fact: '„Auld Lang Syne” temelji se na škotskoj pjesmi Roberta Burnsa iz 1788. godine i znači „za stara dobra vremena” – idealna za zdravicu u 2027.!',
  },
];

export const BONUS_DEMO_QUESTIONS: QuizQuestion[] = [
  {
    id: 'b2027-01',
    category: 'Budućnost 2027.',
    icon: 'sleigh',
    question: 'Koji je najbrži način da u 2027. ohladiš zaboravljeno piće za doček?',
    options: [
      'Umotati bocu u mokar papirnati ručnik i staviti u zamrzivač',
      'Pričati joj hladne fore iz prošle godine',
      'Ostaviti je kraj kalendara za siječanj',
      'Mahnuti joj čestitkom deset minuta',
    ],
    correctIndex: 0,
    fact: 'Fizika spašava zabavu: isparavanje vlage iz mokrog ručnika ubrzava prijenos topline i hladi bocu upola brže!',
  },
  {
    id: 'b2027-02',
    category: 'Zimska znanost',
    icon: 'star',
    question: 'Koliko krakova ima gotovo svaka prava snježna pahuljica?',
    options: ['4 kraka', '5 krakova', '6 krakova', '8 krakova'],
    correctIndex: 2,
    fact: 'Zbog heksagonalne kristalne strukture molekula vode, prirodne pahuljice gotovo uvijek imaju šesterostruku simetriju!',
  },
  {
    id: 'b2027-03',
    category: 'Tradicije svijeta',
    icon: 'bauble',
    question: 'Zašto se u nekim zemljama na Staru godinu nosi crveno rublje?',
    options: [
      'Da se bolje vidi na snijegu',
      'Kao simbol sreće, ljubavi i dobre energije',
      'Zbog propisa vatrogasne službe',
      'Da zbuni Djeda Mraza',
    ],
    correctIndex: 1,
    fact: 'Tradicija potječe iz Italije i Španjolske gdje crvena boja simbolizira sreću, strast i uspješan početak nove godine.',
  },
  {
    id: 'b2027-04',
    category: 'Povijest kalendara',
    icon: 'clock',
    question: 'Po kojem je rimskom bogu siječanj (January) dobio ime?',
    options: [
      'Marsu, bogu rata',
      'Janusu, bogu početaka s dva lica',
      'Neptunu, bogu mora',
      'Apolonu, bogu glazbe',
    ],
    correctIndex: 1,
    fact: 'Janus ima dva lica: jedno gleda u prošlu, a drugo u buduću godinu – baš kao mi kad gledamo stare fotografije u ponoć!',
  },
  {
    id: 'b2027-05',
    category: 'Blagdanski slatkiši',
    icon: 'gingerbread',
    question: 'Odakle potječe običaj izrade kućica od medenjaka (gingerbread)?',
    options: [
      'Iz Njemačke (uz priču o Ivici i Marici)',
      'Iz Antarktike',
      'Iz starog Egipta',
      'S Mjeseca, ako pitate djecu',
    ],
    correctIndex: 0,
    fact: 'Popularnost kućica od medenjaka eksplodirala je u Njemačkoj početkom 19. stoljeća nakon što su braća Grimm objavila „Ivicu i Maricu”.',
  },
  {
    id: 'b2027-06',
    category: 'Zanimljivosti',
    icon: 'gift',
    question: 'Koja je životinja bila prva koja je „inspirirala” crveno-bijelo odijelo Djeda Mraza u popularnoj kulturi?',
    options: [
      'Niti jedna – inspiracija je sv. Nikola i ilustracije iz 19. st.',
      'Polarni medvjed na skijama',
      'Pingvin s kravatom',
      'Zlatna ribica iz božićne zdjele',
    ],
    correctIndex: 0,
    fact: 'Crveni ogrtač Djeda Mraza razvio se kroz lik sv. Nikole i ilustracije Thomasa Nasta iz 19. stoljeća, puno prije modernih reklama.',
  },
  {
    id: 'b2027-07',
    category: 'Vremenske zone',
    icon: 'rocket',
    question: 'Koliko sati ukupno traje prijelaz cijelog svijeta u novu godinu?',
    options: ['12 sati', '24 sata', '26 sati', '48 sati'],
    correctIndex: 2,
    fact: 'Zbog vremenskih zona od UTC+14 do UTC-12, čovječanstvo slavi ulazak u novu godinu čak 26 sati bez prestanka!',
  },
  {
    id: 'b2027-08',
    category: 'Zdravica',
    icon: 'champagne',
    question: 'Koja je najčešća novogodišnja želja na planetu?',
    options: [
      'Zdravlje, sreća i više slobodnog vremena',
      'Da čarape ne nestaju u perilici',
      'Da Wi-Fi radi u liftu',
      'Da ponedjeljak postane opcionalan',
    ],
    correctIndex: 0,
    fact: 'Zdravlje i sreća već desetljećima vode na svim anketama – ali ni nestale čarape nisu daleko na popisu želja!',
  },
  {
    id: 'b2027-09',
    category: 'Zimski rekordi',
    icon: 'snowman',
    question: 'Koji je bio približno visok najviši snjegović ikad izgrađen na svijetu (u Maineu, SAD)?',
    options: ['5 metara', '12 metara', '37 metara', '90 metara'],
    correctIndex: 2,
    fact: 'Snjegovićica Olympia iz 2008. godine bila je visoka čak 37,21 metar – otprilike kao zgrada od 12 katova!',
  },
  {
    id: 'b2027-10',
    category: 'Priroda zimi',
    icon: 'tree',
    question: 'Koji je pravi razlog zašto sobovi vide bolje zimi na Arktiku?',
    options: [
      'Imaju ugrađene LED naočale',
      'Oči im mijenjaju boju refleksije iz zlatne u tamnoplavu',
      'Prate miris cimeta iz zraka',
      'Gledaju satelitsku navigaciju',
    ],
    correctIndex: 1,
    fact: 'Zimi se reflektirajući sloj u očima sobova (tapetum lucidum) mijenja u plavu boju, što im pomaže vidjeti i po polarnom mraku i UV svjetlo!',
  },
];

export function getForecastForScore(correctCount: number, totalQuestions: number): ForecastResult {
  const ratio = totalQuestions > 0 ? correctCount / totalQuestions : 0;
  const scaled = Math.round(ratio * 10);

  if (scaled <= 3) {
    return {
      tier: 'low',
      title: 'Šarmantni improvizator 2027.',
      message:
        'Kviz možda nije išao po planu, ali tvoj osmijeh u 2027. otvara vrata bolje od bilo kojeg odgovora! Ove godine čeka te bar jedno nenadano putovanje, neočekivani kompliment i pun tanjur francuske salate.',
      luckyItem: 'Zadnji kolač na tanjuru',
      motto: 'Važno je sudjelovati – i dobro jesti!',
    };
  }

  if (scaled <= 7) {
    return {
      tier: 'mid',
      title: 'Zvijezda obiteljskog stola 2027.',
      message:
        'Savršena ravnoteža znanja i blagdanskog opuštanja! U 2027. bit ćeš glas razuma na svakom druženju, majstor za pronalazak izgubljenih ključeva i osoba čiji planovi napokon uspijevaju već iz prvog pokušaja.',
      luckyItem: 'Termosica s toplom čokoladom',
      motto: 'Malo pameti, puno smijeha i topla kapa.',
    };
  }

  return {
    tier: 'high',
    title: 'Glavni strateg Sjevernog pola 2027.',
    message:
      'Briljantno! Djed Mraz te već dodao u VIP grupu za testiranje letećih saonica 2027. Tvoja nova godina miriše na velike pobjede, briljantne ideje i nula zagorenih palačinki!',
    luckyItem: 'Zlatne futurističke naočale',
    motto: 'Budućnost je tvoja – samo bez žurbe u ponoć.',
  };
}
