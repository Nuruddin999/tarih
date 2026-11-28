/** Transcribed from the attached guide «Генеалогия оригинального текста “Аль-Мухаззаб”». */
export type ShafiiScholarRecord = {
  id: string;
  name: string;
  deathYear: number;
  birthYear?: string;
  birthSource?: string;
  birthNote?: string;
  detail: string;
};

export const shafiiScholars: ShafiiScholarRecord[] = [
  { id: "shafii", name: "Имам Мухаммад ибн Идрис аш-Шафи‘и", birthYear: "150", birthSource: "https://www.islamweb.net/ar/library/content/60/1668/الإمام-الشافعي", deathYear: 204, detail: "Основатель шафиитского мазхаба." },
  { id: "abu-ubayd-sallam", name: "Абу Убайд аль-Касим ибн Саллям", birthYear: "157", birthSource: "https://www.islamweb.net/ar/library/index.php?ID=1839&bk_no=60&flag=1&page=bookcontents", deathYear: 224, detail: "Ученик имама аш-Шафи‘и; выдающийся языковед и правовед." },
  { id: "buwayti", name: "Юсуф ибн Яхья аль-Буайти", deathYear: 231, detail: "Ближайший ученик имама аш-Шафи‘и; умер в темнице Багдада." },
  { id: "harmala", name: "Хармаля ибн Яхья аль-Мисри", birthYear: "166", birthSource: "https://islamweb.net/ar/library/content/60/2045/حرملة", deathYear: 243, detail: "Ученик аш-Шафи‘и и известный передатчик его трудов." },
  { id: "karabisi", name: "Абу ‘Али аль-Карабиси", deathYear: 245, detail: "Ученик аш-Шафи‘и багдадского периода." },
  { id: "rabi-jizi", name: "Ар-Раби‘ ибн Сулейман аль-Джизи", deathYear: 256, detail: "Ученик аш-Шафи‘и и передатчик его правовых положений." },
  { id: "yunus-abd-al-aala", name: "Юнус ибн ‘Абд аль-А‘ля", birthYear: "170", birthSource: "https://islamweb.net/ar/library/content/60/2273/يونس-بن-عبد-الأعلى", deathYear: 264, detail: "Ученик аш-Шафи‘и; египетский учёный и мухаддис." },
  { id: "muzani", name: "Исма‘ил ибн Яхья аль-Музани", birthYear: "175", birthSource: "https://www.islamweb.net/ar/library/content/60/2321/المزني", deathYear: 264, detail: "Ученик аш-Шафи‘и, автор «Мухтасар аль-Музани»." },
  { id: "rabi-muradi", name: "Ар-Раби‘ ибн Сулейман аль-Муради", birthYear: "173 или 174", birthSource: "https://www.islamweb.net/ar/library/content/60/2366/", birthNote: "В «Сияр а‘лям ан-нубаля» указано: 174 г. х. или годом ранее.", deathYear: 270, detail: "Ученик аш-Шафи‘и и главный передатчик его египетских книг." },
  { id: "ibn-banna-shafii", name: "Ибн Банна аш-Шафи‘и", deathYear: 280, detail: "Ученик аш-Шафи‘и и аль-Музани; внук имама по женской линии." },
  { id: "abiwardi", name: "Абу Я‘куб аль-Абиварди", deathYear: 281, detail: "Ученик аль-Музани; хорасанский факих." },
  { id: "anmati", name: "Абу аль-Касим аль-Анмати", deathYear: 288, detail: "Ученик аль-Музани и ар-Раби‘ аль-Муради; распространял мазхаб в Ираке." },
  { id: "tirmidhi-jafar", name: "Абу Джа‘фар ат-Тирмизи", birthYear: "200 или 201", birthSource: "https://islamweb.net/ar/library/index.php?ID=2677&bk_no=60&flag=1&page=bookcontents", birthNote: "В биографических источниках встречаются 200 и 201 гг. х.", deathYear: 295, detail: "Ученик Юнуса и ар-Раби‘ аль-Муради; лидер шафиитов Багдада." },
  { id: "ibn-surayj", name: "Абу аль-‘Аббас Ибн Сурайдж", birthYear: "240-е", birthSource: "https://islamweb.net/ar/library/index.php?ID=2818&bk_no=60&flag=1&page=bookcontents", birthNote: "«Сияр» сообщает, что он родился в один из годов 240-х г. х., без точного года.", deathYear: 306, detail: "Ученик аль-Анмати; крупный реформатор мазхаба, прозванный «вторым аш-Шафи‘и»." },
  { id: "saji", name: "Закария ибн ‘Абд ар-Рахман ас-Саджи", deathYear: 307, detail: "Ученик ар-Раби‘ аль-Муради; басрийский мухаддис и факих." },
  { id: "ibn-salama", name: "Абу ат-Таййиб ибн Саляма", deathYear: 308, detail: "Ученик Ибн Сурайджа; багдадский правовед." },
  { id: "ibn-harbawayh", name: "Абу ‘Убайд ибн Харбуя", deathYear: 311, detail: "Ученик Ибн Сурайджа; кади Египта." },
  { id: "nisaburi", name: "Абу Бакр ан-Нисабури", deathYear: 311, detail: "Ученик Юнуса и ар-Раби‘ аль-Муради; мухаддис и факих." },
  { id: "zubayri", name: "Абу ‘Абдуллах аз-Зубайри", deathYear: 317, detail: "Ученик Ибн Сурайджа; шафиитский факих из Басры." },
  { id: "ibn-mundhir", name: "Ибн аль-Мунзир", deathYear: 318, detail: "Ученик ар-Раби‘ аль-Муради; независимый муджтахид." },
  { id: "ibn-khayran", name: "Абу ‘Али ибн Хайран", deathYear: 320, detail: "Ученик Ибн Сурайджа; влиятельный правовед Багдада." },
  { id: "istakhri", name: "Абу Са‘ид аль-Истахри", deathYear: 328, detail: "Ученик Ибн Сурайджа; факих и судья Кума и Багдада." },
  { id: "sayrafi", name: "Абу Бакр ас-Сайрафи", deathYear: 330, detail: "Ученик Ибн Сурайджа; багдадский специалист по основам фикха." },
  { id: "ibn-al-qass", name: "Абу аль-‘Аббас Ибн аль-Касс", deathYear: 335, detail: "Ученик Ибн Сурайджа; автор трактата «Ат-Талхис»." },
  { id: "marwazi-ishaq", name: "Абу Исхак аль-Марвази", deathYear: 340, detail: "Ученик Ибн Сурайджа; багдадский преподаватель мазхаба." },
  { id: "ibn-haddad", name: "Абу Бакр ибн аль-Хаддад аль-Мисри", birthYear: "264", birthSource: "https://islamweb.net/ar/library/content/60/3295/ابن-الحداد", deathYear: 345, detail: "Ученик Ибн Сурайджа и аль-Марвази; египетский факих." },
  { id: "ibn-abi-hurayra", name: "Абу ‘Али ибн Аби Хурайра", deathYear: 345, detail: "Ученик Ибн Сурайджа; багдадский преподаватель." },
  { id: "tabari-abu-ali", name: "Абу ‘Али ат-Табари", deathYear: 350, detail: "Ученик Ибн Сурайджа и аль-Марвази; автор «Аль-Ифсах»." },
  { id: "qattan", name: "Абу аль-Хасан аль-Каттан", deathYear: 359, detail: "Ранний багдадский законовед и ученик Ибн Сурайджа." },
  { id: "marwarudhi", name: "Абу Хамид аль-Марваррузи", deathYear: 362, detail: "Ученик аль-Марвази; хорасанский судья и правовед." },
  { id: "qaffal-shashi", name: "Абу Бакр аль-Каффаль аш-Шаши", birthYear: "291", birthSource: "https://islamweb.net/ar/library/content/60/3595/", deathYear: 365, detail: "Ученик ас-Сайрафи и аль-Марвази; имам Мавераннахра." },
  { id: "marzuban", name: "Абу аль-Хасан ибн аль-Марзубан", deathYear: 366, detail: "Ученик Ибн Сурайджа и аль-Марвази; багдадский факих." },
  { id: "astarabadi", name: "Абу Джа‘фар аль-Астарабади", deathYear: 366, detail: "Ученик Ибн Сурайджа; шафиитский правовед и мухаддис." },
  { id: "marwazi-abu-zayd", name: "Абу Зайд аль-Марвази", deathYear: 371, detail: "Ученик аль-Марвази; хорасанский имам, преподававший в Багдаде." },
  { id: "daraki", name: "Абу аль-Касим ад-Дараки", deathYear: 375, detail: "Ученик аль-Марвази и Ибн Аби Хурайры; багдадский преподаватель." },
  { id: "masarjisi", name: "Абу аль-Хасан аль-Масарджиси", deathYear: 384, detail: "Глава шафиитов Нишапура; ученик аль-Марвази." },
  { id: "awdani", name: "Аль-Аудани", deathYear: 385, detail: "Имам шафиитов Бухары; ученик аль-Каффаля аш-Шаши." },
  { id: "saymari", name: "Абу аль-Касим ас-Саймари", deathYear: 386, detail: "Ученик ад-Дараки; судья Басры." },
  { id: "sarakhsi-abu-bakr", name: "Абу Бакр ас-Сарахси", deathYear: 388, detail: "Ученик аль-Марвази; автор примечаний в мазхабе." },
  { id: "jurjani-khatn", name: "Аль-Джурджани аль-Хатн", deathYear: 398, detail: "Факих и кади Джурджана." },
  { id: "halimi", name: "Абу аль-Хасан аль-Халими", deathYear: 403, detail: "Ученик аль-Каффаля аш-Шаши; автор «Шу‘аб аль-иман»." },
  { id: "ibn-kij", name: "Абу аль-Касим Ибн Кидж", deathYear: 405, detail: "Ученик ад-Дараки; кади Динавара." },
  { id: "isfarayini", name: "Абу Хамид аль-Исфараини", birthYear: "344", birthSource: "https://www.islamweb.net/ar/library/content/60/3929/أبو-حامد-الإسفراييني", deathYear: 406, detail: "Ученик ад-Дараки; глава багдадских шафиитов своего времени." },
  { id: "ibn-furak", name: "Ибн Фурак", deathYear: 406, detail: "Шафиитский богослов и правовед." },
  { id: "hannati", name: "Аль-Хусайн ибн Мухаммад аль-Ханнати", deathYear: 415, detail: "Ученик аль-Каффаля аш-Шаши; знаток наследственного права." },
  { id: "qaffal-marwazi", name: "Аль-Каффаль аль-Марвази", birthYear: "ок. 327", birthSource: "https://islamweb.net/ar/library/content/60/4087/القفال", birthNote: "Приблизительно: аз-Захаби указывает, что учёный умер в 417 г. х. в возрасте 90 лет.", deathYear: 417, detail: "Ученик Абу Зайда аль-Марвази; глава хорасанской школы." },
  { id: "sinji", name: "Абу ‘Али ас-Синджи", deathYear: 430, detail: "Хорасанский факих; ученик аль-Каффаля аль-Марвази." },
  { id: "harawi-abu-sahl", name: "Абу Сахль аль-Харави", deathYear: 433, detail: "Ученик аль-Каффаля аль-Марвази; грамматист и факих." },
  { id: "bab-shami", name: "Абу Хафс аль-Баб аш-Шами", deathYear: 435, detail: "Передатчик и факих." },
  { id: "qazwini-abu-hatim", name: "Абу Хатим аль-Казвини", deathYear: 440, detail: "Ученик ад-Дараки; автор трудов по основам фикха." },
  { id: "tabari-abu-tayyib", name: "Абу ат-Таййиб ат-Табари", deathYear: 450, detail: "Ученик ад-Дараки; кади Багдада и учитель автора «Аль-Мухаззаб»." },
  { id: "mawardi", name: "Абу аль-Хасан аль-Маварди", birthYear: "364", birthSource: "https://www.islamweb.net/ar/consult/2112058/الإمام-الماوردي-حياته-وعلمه", deathYear: 450, detail: "Ученик аль-Исфараини и ас-Саймари; автор «Аль-Хави аль-кабир»." },
  { id: "bayhaqi", name: "Аль-Байхаки", birthYear: "384", birthSource: "https://islamweb.net/ar/library/index.php?ID=4370&bk_no=60&flag=1&page=bookcontents", deathYear: 458, detail: "Ученик аль-Халими; мухаддис, автор «Ас-Сунан аль-кубра»." },
  { id: "furani", name: "Аль-Фурани", deathYear: 461, detail: "Хорасанский факих; ученик аль-Каффаля аль-Марвази, автор «Аль-Ибана»." },
  { id: "qadi-husayn", name: "Кади Хусайн", deathYear: 462, detail: "Хорасанский учёный; ученик аль-Каффаля аль-Марвази." },
  { id: "khatib-baghdadi", name: "Аль-Хатиб аль-Багдади", deathYear: 463, detail: "Историк Багдада и мухаддис; ученик Абу ат-Таййиба ат-Табари." },
  { id: "ibn-sabbagh", name: "Ибн ас-Саббаг", deathYear: 477, detail: "Ученик Абу ат-Таййиба ат-Табари; автор «Аш-Шамиль» и первый преподаватель Низамийи." },
  { id: "juwayni", name: "Имам аль-Харамайн ‘Абд аль-Малик аль-Джувайни", birthYear: "417 или 419", birthSource: "https://islamweb.net/ar/library/index.php?ID=4528&bk_no=60&flag=1&page=bookcontents", birthNote: "Датировка расходится: в «Сияр а‘лям ан-нубаля» указано начало 419 г. х.; другие биографические источники приводят 417 г. х.", deathYear: 478, detail: "Выдающийся имам мазхаба и учитель аль-Газали." },
  { id: "ibn-hajar-haytami", name: "Ибн Хаджар аль-Хайтами", birthYear: "909", birthSource: "https://bukhari.islamweb.net/handle/1234/2919", deathYear: 974, detail: "Поздний шафиитский правовед и муфтий; автор «Тухфат аль-мухтадж»." },
];

export type ShafiiBookRecord = {
  title: string;
  author: string;
  authorName: string;
  authorDeathYear: number;
  source?: string;
};

// Early works are transcribed from the attached guide; later additions carry their own source.
export const shafiiBooks: ShafiiBookRecord[] = [
  { title: "Мухтасар аль-Музани", author: "muzani", authorName: "Исма‘ил ибн Яхья аль-Музани", authorDeathYear: 264 },
  { title: "Ат-Талхис", author: "ibn-al-qass", authorName: "Абу аль-‘Аббас Ибн аль-Касс", authorDeathYear: 335 },
  { title: "Аль-Ифсах", author: "tabari-abu-ali", authorName: "Абу ‘Али ат-Табари", authorDeathYear: 350 },
  { title: "Шу‘аб аль-иман", author: "halimi", authorName: "Абу аль-Хасан аль-Халими", authorDeathYear: 403 },
  { title: "Аль-Хави аль-кабир", author: "mawardi", authorName: "Абу аль-Хасан аль-Маварди", authorDeathYear: 450 },
  { title: "Ас-Сунан аль-кубра", author: "bayhaqi", authorName: "Аль-Байхаки", authorDeathYear: 458 },
  { title: "Аль-Ибана", author: "furani", authorName: "Аль-Фурани", authorDeathYear: 461 },
  { title: "Аль-Мухаззаб", author: "shirazi", authorName: "Абу Исхак аш-Ширази", authorDeathYear: 476 },
  { title: "Аш-Шамиль", author: "ibn-sabbagh", authorName: "Ибн ас-Саббаг", authorDeathYear: 477 },
  { title: "Тухфат аль-мухтадж би-шарх аль-Минхадж", author: "ibn-hajar-haytami", authorName: "Ибн Хаджар аль-Хайтами", authorDeathYear: 974, source: "https://islamweb.net/ar/library/content/20/1/%D8%AA%D8%AD%D9%81%D8%A9%20%D8%A7%D9%84%D9%85%D8%AD%D8%AA%D8%A7%D8%AC%20%D9%81%D9%8A%20%D8%B4%D8%B1%D8%AD%20%D8%A7%D9%84%D9%85%D9%86%D9%87%D8%A7%D8%AC?idfrom=1&idto=11790" },
].sort((a, b) => a.authorDeathYear - b.authorDeathYear);
