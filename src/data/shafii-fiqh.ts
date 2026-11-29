/** Transcribed from the attached guide «Генеалогия оригинального текста “Аль-Мухаззаб”». */
export type ShafiiScholarRecord = {
  id: string;
  name: string;
  deathYear: number;
  birthYear?: string;
  birthSource?: string;
  birthNote?: string;
  birthPlace?: string;
  deathPlace?: string;
  livedIn?: string[];
  detail: string;
};

export type ShafiiPeriodRecord = {
  id: string;
  title: string;
  date: string;
  description: string;
};

// Period names and descriptions follow the four sections in the attached PDF.
export const shafiiPeriods: ShafiiPeriodRecord[] = [
  { id: "founder", title: "Период основателя и ранних сподвижников", date: "3-й век хиджры", description: "Эпоха зарождения мазхаба: имам аш-Шафи‘и и его непосредственные ученики в Ираке и Египте заложили основы школы и записали первые труды." },
  { id: "ibn-surayj", title: "Эпоха Ибн Сурайджа и становления багдадской школы", date: "Конец 3-го — начало 4-го века хиджры", description: "Период систематизации фикха. Ибн Сурайдж и его ученики превратили мазхаб в структурированную правовую школу с чёткой методологией." },
  { id: "schools", title: "Разделение на иракскую и хорасанскую школы", date: "4-й — начало 5-го века хиджры", description: "Возникновение двух путей передачи шафиитского фикха: иракской школы под руководством Абу Хамида аль-Исфараини и хорасанской школы во главе с аль-Каффалем аль-Марвази." },
  { id: "nizamiyya", title: "Золотой век Низамийи и великих богословов", date: "5-й век хиджры", description: "Эпоха преподавания в Низамийе и создания трудов, ставших опорой мазхаба, включая «Аль-Мухаззаб» и «Аш-Шамиль»." },
  { id: "later-commentators", title: "Поздние комментаторы, кодификаторы и редакторы", date: "7-й–15-й века хиджры", description: "Позднейшее развитие шафиитской традиции: комментарии к ключевым книгам мазхаба, систематизация правовых положений и редакторское продолжение «Аль-Маджму‘»." },
];

export const shafiiScholars: ShafiiScholarRecord[] = [
  { id: "shafii", name: "Имам Мухаммад ибн Идрис аш-Шафи‘и", birthYear: "150", birthSource: "https://www.islamweb.net/ar/library/content/60/1668/الإمام-الشافعي", deathYear: 204, birthPlace: "Газа", livedIn: ["Мекка","Медина","Багдад"], detail: "Основатель шафиитского мазхаба." },
  { id: "abu-ubayd-sallam", name: "Абу Убайд аль-Касим ибн Саллям", birthYear: "157", birthSource: "https://www.islamweb.net/ar/library/index.php?ID=1839&bk_no=60&flag=1&page=bookcontents", deathYear: 224, deathPlace: "Мекка", livedIn: ["Багдад","Тарсус","Мекка"], birthPlace: "Херат", detail: "Ученик имама аш-Шафи‘и; выдающийся языковед и правовед." },
  { id: "buwayti", name: "Юсуф ибн Яхья аль-Буайти", deathYear: 231, deathPlace: "Багдад", livedIn: ["Египет","Багдад"], detail: "Ближайший ученик имама аш-Шафи‘и; умер в темнице Багдада." },
  { id: "harmala", name: "Хармаля ибн Яхья аль-Мисри", birthYear: "166", birthSource: "https://islamweb.net/ar/library/content/60/2045/حرملة", deathYear: 243, livedIn: ["Египет"], detail: "Ученик аш-Шафи‘и и известный передатчик его трудов." },
  { id: "karabisi", name: "Абу ‘Али аль-Карабиси", deathYear: 245, detail: "Ученик аш-Шафи‘и багдадского периода." },
  { id: "rabi-jizi", name: "Ар-Раби‘ ибн Сулейман аль-Джизи", deathYear: 256, detail: "Ученик аш-Шафи‘и и передатчик его правовых положений." },
  { id: "yunus-abd-al-aala", name: "Юнус ибн ‘Абд аль-А‘ля", birthYear: "170", birthSource: "https://islamweb.net/ar/library/content/60/2273/يونس-بن-عبد-الأعلى", deathYear: 264, detail: "Ученик аш-Шафи‘и; египетский учёный и мухаддис." },
  { id: "muzani", name: "Исма‘ил ибн Яхья аль-Музани", birthYear: "175", birthSource: "https://www.islamweb.net/ar/library/content/60/2321/المزني", deathYear: 264, detail: "Ученик аш-Шафи‘и, автор «Мухтасар аль-Музани»." },
  { id: "rabi-muradi", name: "Ар-Раби‘ ибн Сулейман аль-Муради", birthYear: "173 или 174", birthSource: "https://www.islamweb.net/ar/library/content/60/2366/", birthNote: "В «Сияр а‘лям ан-нубаля» указано: 174 г. х. или годом ранее.", deathYear: 270, deathPlace: "Фустат", livedIn: ["Фустат"], detail: "Ученик аш-Шафи‘и и главный передатчик его египетских книг." },
  { id: "ibn-banna-shafii", name: "Ибн Банна аш-Шафи‘и", deathYear: 280, detail: "Ученик аш-Шафи‘и и аль-Музани; внук имама по женской линии." },
  { id: "abiwardi", name: "Абу Я‘куб аль-Абиварди", deathYear: 281, detail: "Ученик аль-Музани; хорасанский факих." },
  { id: "anmati", name: "Абу аль-Касим аль-Анмати", deathYear: 288, deathPlace: "Багдад", livedIn: ["Багдад"], detail: "Ученик аль-Музани и ар-Раби‘ аль-Муради; распространял мазхаб в Ираке." },
  { id: "tirmidhi-jafar", name: "Абу Джа‘фар ат-Тирмизи", birthYear: "200 или 201", birthSource: "https://islamweb.net/ar/library/index.php?ID=2677&bk_no=60&flag=1&page=bookcontents", birthNote: "В биографических источниках встречаются 200 и 201 гг. х.", deathYear: 295, detail: "Ученик Юнуса и ар-Раби‘ аль-Муради; лидер шафиитов Багдада." },
  { id: "ibn-surayj", name: "Абу аль-‘Аббас Ибн Сурайдж", birthYear: "240-е", birthSource: "https://islamweb.net/ar/library/index.php?ID=2818&bk_no=60&flag=1&page=bookcontents", birthNote: "«Сияр» сообщает, что он родился в один из годов 240-х г. х., без точного года.", deathYear: 306, livedIn: ["Багдад","Шираз"], detail: "Ученик аль-Анмати; крупный реформатор мазхаба, прозванный «вторым аш-Шафи‘и»." },
  { id: "saji", name: "Закария ибн ‘Абд ар-Рахман ас-Саджи", deathYear: 307, deathPlace: "Басра", livedIn: ["Басра"], detail: "Ученик ар-Раби‘ аль-Муради; басрийский мухаддис и факих." },
  { id: "ibn-salama", name: "Абу ат-Таййиб ибн Саляма", deathYear: 308, detail: "Ученик Ибн Сурайджа; багдадский правовед." },
  { id: "ibn-harbawayh", name: "Абу ‘Убайд ибн Харбуя", deathYear: 311, livedIn: ["Египет","Багдад"], detail: "Ученик Ибн Сурайджа; кади Египта." },
  { id: "nisaburi", name: "Абу Бакр ан-Нисабури", deathYear: 311, detail: "Ученик Юнуса и ар-Раби‘ аль-Муради; мухаддис и факих." },
  { id: "zubayri", name: "Абу ‘Абдуллах аз-Зубайри", deathYear: 317, deathPlace: "Басра", livedIn: ["Басра"], detail: "Ученик Ибн Сурайджа; шафиитский факих из Басры." },
  { id: "ibn-mundhir", name: "Ибн аль-Мунзир", deathYear: 318, deathPlace: "Мекка", detail: "Ученик ар-Раби‘ аль-Муради; независимый муджтахид." },
  { id: "ibn-khayran", name: "Абу ‘Али ибн Хайран", deathYear: 320, livedIn: ["Багдад"], detail: "Ученик Ибн Сурайджа; влиятельный правовед Багдада." },
  { id: "istakhri", name: "Абу Са‘ид аль-Истахри", deathYear: 328, livedIn: ["Кум","Багдад"], detail: "Ученик Ибн Сурайджа; факих и судья Кума и Багдада." },
  { id: "sayrafi", name: "Абу Бакр ас-Сайрафи", deathYear: 330, deathPlace: "Багдад", detail: "Ученик Ибн Сурайджа; багдадский специалист по основам фикха." },
  { id: "ibn-al-qass", name: "Абу аль-‘Аббас Ибн аль-Касс", deathYear: 335, deathPlace: "Тарсус", livedIn: ["Тарсус"], detail: "Ученик Ибн Сурайджа; автор трактата «Ат-Талхис»." },
  { id: "marwazi-ishaq", name: "Абу Исхак аль-Марвази", deathYear: 340, deathPlace: "Египет", livedIn: ["Багдад","Египет"], detail: "Ученик Ибн Сурайджа; багдадский преподаватель мазхаба." },
  { id: "ibn-haddad", name: "Абу Бакр ибн аль-Хаддад аль-Мисри", birthYear: "264", birthSource: "https://islamweb.net/ar/library/content/60/3295/ابن-الحداد", deathYear: 345, detail: "Ученик Ибн Сурайджа и аль-Марвази; египетский факих." },
  { id: "ibn-abi-hurayra", name: "Абу ‘Али ибн Аби Хурайра", deathYear: 345, detail: "Ученик Ибн Сурайджа; багдадский преподаватель." },
  { id: "tabari-abu-ali", name: "Абу ‘Али ат-Табари", deathYear: 350, detail: "Ученик Ибн Сурайджа и аль-Марвази; автор «Аль-Ифсах»." },
  { id: "qattan", name: "Абу аль-Хасан аль-Каттан", deathYear: 359, detail: "Ранний багдадский законовед и ученик Ибн Сурайджа." },
  { id: "marwarudhi", name: "Абу Хамид аль-Марваррузи", deathYear: 362, detail: "Ученик аль-Марвази; хорасанский судья и правовед." },
  { id: "qaffal-shashi", name: "Абу Бакр аль-Каффаль аш-Шаши", birthYear: "291", birthSource: "https://islamweb.net/ar/library/content/60/3595/", deathYear: 365, deathPlace: "Шаш", detail: "Ученик ас-Сайрафи и аль-Марвази; имам Мавераннахра." },
  { id: "marzuban", name: "Абу аль-Хасан ибн аль-Марзубан", deathYear: 366, detail: "Ученик Ибн Сурайджа и аль-Марвази; багдадский факих." },
  { id: "astarabadi", name: "Абу Джа‘фар аль-Астарабади", deathYear: 366, detail: "Ученик Ибн Сурайджа; шафиитский правовед и мухаддис." },
  { id: "marwazi-abu-zayd", name: "Абу Зайд аль-Марвази", deathYear: 371, deathPlace: "Мерв", livedIn: ["Багдад","Мекка","Нишапур"], detail: "Ученик аль-Марвази; хорасанский имам, преподававший в Багдаде." },
  { id: "daraki", name: "Абу аль-Касим ад-Дараки", deathYear: 375, deathPlace: "Багдад", livedIn: ["Нишапур","Багдад"], detail: "Ученик аль-Марвази и Ибн Аби Хурайры; багдадский преподаватель." },
  { id: "masarjisi", name: "Абу аль-Хасан аль-Масарджиси", deathYear: 384, detail: "Глава шафиитов Нишапура; ученик аль-Марвази." },
  { id: "awdani", name: "Аль-Аудани", deathYear: 385, deathPlace: "Бухара", detail: "Имам шафиитов Бухары; ученик аль-Каффаля аш-Шаши." },
  { id: "saymari", name: "Абу аль-Касим ас-Саймари", deathYear: 386, detail: "Ученик ад-Дараки; судья Басры." },
  { id: "sarakhsi-abu-bakr", name: "Абу Бакр ас-Сарахси", deathYear: 388, detail: "Ученик аль-Марвази; автор примечаний в мазхабе." },
  { id: "jurjani-khatn", name: "Аль-Джурджани аль-Хатн", deathYear: 398, detail: "Факих и кади Джурджана." },
  { id: "halimi", name: "Абу аль-Хасан аль-Халими", deathYear: 403, livedIn: ["Бухара"], detail: "Ученик аль-Каффаля аш-Шаши; автор «Шу‘аб аль-иман»." },
  { id: "ibn-kij", name: "Абу аль-Касим Ибн Кидж", deathYear: 405, deathPlace: "Динавар", detail: "Ученик ад-Дараки; кади Динавара." },
  { id: "isfarayini", name: "Абу Хамид аль-Исфараини", birthYear: "344", birthSource: "https://www.islamweb.net/ar/library/content/60/3929/أبو-حامد-الإسفراييني", deathYear: 406, deathPlace: "Багдад", livedIn: ["Багдад"], detail: "Ученик ад-Дараки; глава багдадских шафиитов своего времени." },
  { id: "ibn-furak", name: "Ибн Фурак", deathYear: 406, livedIn: ["Рей","Нишапур","Газни"], detail: "Шафиитский богослов и правовед." },
  { id: "hannati", name: "Аль-Хусайн ибн Мухаммад аль-Ханнати", deathYear: 415, detail: "Ученик аль-Каффаля аш-Шаши; знаток наследственного права." },
  { id: "qaffal-marwazi", name: "Аль-Каффаль аль-Марвази", birthYear: "ок. 327", birthSource: "https://islamweb.net/ar/library/content/60/4087/القفال", birthNote: "Приблизительно: аз-Захаби указывает, что учёный умер в 417 г. х. в возрасте 90 лет.", deathYear: 417, livedIn: ["Мерв"], detail: "Ученик Абу Зайда аль-Марвази; глава хорасанской школы." },
  { id: "sinji", name: "Абу ‘Али ас-Синджи", deathYear: 430, detail: "Хорасанский факих; ученик аль-Каффаля аль-Марвази." },
  { id: "harawi-abu-sahl", name: "Абу Сахль аль-Харави", deathYear: 433, detail: "Ученик аль-Каффаля аль-Марвази; грамматист и факих." },
  { id: "bab-shami", name: "Абу Хафс аль-Баб аш-Шами", deathYear: 435, detail: "Передатчик и факих." },
  { id: "qazwini-abu-hatim", name: "Абу Хатим аль-Казвини", deathYear: 440, detail: "Ученик ад-Дараки; автор трудов по основам фикха." },
  { id: "tabari-abu-tayyib", name: "Абу ат-Таййиб ат-Табари", deathYear: 450, birthPlace: "Амуль", livedIn: ["Багдад"], detail: "Ученик ад-Дараки; кади Багдада и учитель автора «Аль-Мухаззаб»." },
  { id: "mawardi", name: "Абу аль-Хасан аль-Маварди", birthYear: "364", birthSource: "https://www.islamweb.net/ar/consult/2112058/الإمام-الماوردي-حياته-وعلمه", deathYear: 450, birthPlace: "Басра", deathPlace: "Багдад", livedIn: ["Басра","Багдад"], detail: "Ученик аль-Исфараини и ас-Саймари; автор «Аль-Хави аль-кабир»." },
  { id: "bayhaqi", name: "Аль-Байхаки", birthYear: "384", birthSource: "https://islamweb.net/ar/library/index.php?ID=4370&bk_no=60&flag=1&page=bookcontents", deathYear: 458, birthPlace: "Хусровджерд", livedIn: ["Нишапур","Бейхак"], detail: "Ученик аль-Халими; мухаддис, автор «Ас-Сунан аль-кубра»." },
  { id: "furani", name: "Аль-Фурани", deathYear: 461, livedIn: ["Марв"], detail: "Хорасанский факих; ученик аль-Каффаля аль-Марвази, автор «Аль-Ибана»." },
  { id: "qadi-husayn", name: "Кади Хусайн", deathYear: 462, deathPlace: "Марв ар-Руд", livedIn: ["Марв ар-Руд"], detail: "Хорасанский учёный; ученик аль-Каффаля аль-Марвази." },
  { id: "khatib-baghdadi", name: "Аль-Хатиб аль-Багдади", deathYear: 463, birthPlace: "Гузия", deathPlace: "Багдад", livedIn: ["Багдад"], detail: "Историк Багдада и мухаддис; ученик Абу ат-Таййиба ат-Табари." },
  { id: "ibn-sabbagh", name: "Ибн ас-Саббаг", deathYear: 477, detail: "Ученик Абу ат-Таййиба ат-Табари; автор «Аш-Шамиль» и первый преподаватель Низамийи." },
  { id: "juwayni", name: "Имам аль-Харамайн ‘Абд аль-Малик аль-Джувайни", birthYear: "417 или 419", birthSource: "https://islamweb.net/ar/library/index.php?ID=4528&bk_no=60&flag=1&page=bookcontents", birthNote: "Датировка расходится: в «Сияр а‘лям ан-нубаля» указано начало 419 г. х.; другие биографические источники приводят 417 г. х.", deathYear: 478, livedIn: ["Нишапур","Мекка"], detail: "Выдающийся имам мазхаба и учитель аль-Газали." },
  { id: "nawawi", name: "Имам ан-Навави — Яхья ибн Шараф", birthYear: "631", birthSource: "https://www.islamweb.net/ar/print.php?id=178497", deathYear: 676, birthPlace: "Нава", deathPlace: "Нава", livedIn: ["Дамаск"], detail: "Автор «Аль-Минхадж» и начатого им комментария «Аль-Маджму‘» к «Аль-Мухаззабу». Поздний комментатор исходного текста." },
  { id: "subki-taqi", name: "Таки ад-Дин ас-Субки — Али ибн Абд аль-Кафи", birthYear: "683", birthSource: "https://islam.museum/ar/time-browser/s/person/taqi-al-din-al-subki/", deathYear: 756, deathPlace: "Египет", livedIn: ["Дамаск","Египет"], detail: "Шафиитский кади и учёный; продолжил «Аль-Маджму‘» ан-Навави, но не завершил комментарий." },
  { id: "subki-taj", name: "Тадж ад-Дин ас-Субки — Абд аль-Ваххаб ибн Али", birthYear: "727, 728 или 729", birthSource: "https://www.dar-alifta.org/ar/ourreligion/details/87/الإمام-تاج-الدين-السبكي", birthNote: "Источники расходятся между 727, 728 и 729 гг. х.", deathYear: 771, detail: "Шафиитский кади и автор «Табакат аш-шафи‘ийя аль-кубра». Сын Таки ад-Дина ас-Субки." },
  { id: "zarkashi", name: "Бадр ад-Дин аз-Заркаши — Мухаммад ибн Бахадир", birthYear: "745", birthSource: "https://islamweb.net/ar/fatwa/80709/نبذة-عن-الإمام-الزركشي", deathYear: 794, birthPlace: "Египет", deathPlace: "Египет", livedIn: ["Египет"], detail: "Шафиитский правовед и усули; автор трудов по фикху, усулю и кораническим наукам." },
  { id: "bulqini", name: "Сирадж ад-Дин аль-Булкини — Умар ибн Раслан", birthYear: "724", birthSource: "https://bukhari.islamweb.net/handle/1234/4364", deathYear: 805, detail: "Крупный шафиитский правовед, мухаддис и муфтий; автор «Тасхих аль-Минхадж»." },
  { id: "ibn-hajar-haytami", name: "Ибн Хаджар аль-Хайтами", birthYear: "909", birthSource: "https://bukhari.islamweb.net/handle/1234/2919", deathYear: 974, detail: "Поздний шафиитский правовед и муфтий; автор «Тухфат аль-мухтадж»." },
  { id: "mutii", name: "Мухаммад Наджиб аль-Мути‘и", birthYear: "1334", birthSource: "https://almoajam.org/lists/inner/6938", birthNote: "В источниках год смерти приводится как 1406 или 1407 г. х.; здесь указан 1406 г. х. по каталогу его трудов.", deathYear: 1406, detail: "Современный шафиитский учёный и редактор; завершил работу над «Аль-Маджму‘» после ан-Навави и ас-Субки." },
];

export type ShafiiBookRecord = {
  title: string;
  author: string;
  authorName: string;
  knownYear?: number;
  knownDate?: string;
};

// Early works are transcribed from the attached guide; later additions carry their own source.
export const shafiiBooks: ShafiiBookRecord[] = [
  { title: "Мухтасар аль-Музани", author: "muzani", authorName: "Исма‘ил ибн Яхья аль-Музани", knownYear: 250, knownDate: "ок. 250 г. х." },
  { title: "Ат-Талхис", author: "ibn-al-qass", authorName: "Абу аль-‘Аббас Ибн аль-Касс", knownYear: 320, knownDate: "ок. 320 г. х." },
  { title: "Аль-Ифсах", author: "tabari-abu-ali", authorName: "Абу ‘Али ат-Табари", knownYear: 340, knownDate: "ок. 340 г. х." },
  { title: "Шу‘аб аль-иман", author: "halimi", authorName: "Абу аль-Хасан аль-Халими", knownYear: 390, knownDate: "ок. 390 г. х." },
  { title: "Аль-Хави аль-кабир", author: "mawardi", authorName: "Абу аль-Хасан аль-Маварди", knownYear: 430, knownDate: "ок. 430 г. х." },
  { title: "Ас-Сунан аль-кубра", author: "bayhaqi", authorName: "Аль-Байхаки", knownYear: 430, knownDate: "ок. 430 г. х." },
  { title: "Аль-Ибана", author: "furani", authorName: "Аль-Фурани", knownYear: 450, knownDate: "ок. 450 г. х." },
  { title: "Аль-Мухаззаб", author: "shirazi", authorName: "Абу Исхак аш-Ширази", knownYear: 455, knownDate: "455–469 г. х." },
  { title: "Аш-Шамиль", author: "ibn-sabbagh", authorName: "Ибн ас-Саббаг", knownYear: 460, knownDate: "ок. 460 г. х." },
  { title: "Аль-Маджму‘ шарх аль-Мухаззаб", author: "nawawi", authorName: "Имам ан-Навави", knownYear: 662, knownDate: "С 662 г. х." },
  { title: "Такмилат аль-Маджму‘ (продолжение комментария ан-Навави)", author: "subki-taqi", authorName: "Таки ад-Дин ас-Субки", knownYear: 733, knownDate: "733 г. х." },
  { title: "Табакат аш-шафи‘ийя аль-кубра", author: "subki-taj", authorName: "Тадж ад-Дин ас-Субки", knownYear: 760, knownDate: "ок. 760 г. х." },
  { title: "Аль-Бахр аль-мухит фи усуль аль-фикх", author: "zarkashi", authorName: "Бадр ад-Дин аз-Заркаши", knownYear: 780, knownDate: "ок. 780 г. х." },
  { title: "Тасхих аль-Минхадж", author: "bulqini", authorName: "Сирадж ад-Дин аль-Булкини", knownYear: 790, knownDate: "ок. 790 г. х." },
  { title: "Тухфат аль-мухтадж би-шарх аль-Минхадж", author: "ibn-hajar-haytami", authorName: "Ибн Хаджар аль-Хайтами", knownYear: 958, knownDate: "958 г. х." },
  { title: "Такмилат аль-Маджму‘ (завершение комментария)", author: "mutii", authorName: "Мухаммад Наджиб аль-Мути‘и", knownYear: 1400, knownDate: "ок. 1400 г. х." },
].sort((a, b) => (a.knownYear ?? Number.MAX_SAFE_INTEGER) - (b.knownYear ?? Number.MAX_SAFE_INTEGER) || a.title.localeCompare(b.title, "ru"));
