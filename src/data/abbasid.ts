import type { HistoricalEvent, HistoricalPeriod, Person } from "../types/chronology";

const chronologyBook = "Аль-Маусу‘а аль-муяссара фи-т-тарих аль-ислями";
const pdf = "https://turkistanilibrary.com/sites/default/files/elmewsuetul-muyessere-fi-tarih-islami.pdf";

const bookSource = (page: number) => ({
  title: chronologyBook,
  chapter: "Халифат Бану аль-Аббас",
  page: String(page),
  url: `${pdf}#page=${page}`
});

const siyarAbuMuslim = {
  title: "Аз-Захаби · «Сияр а‘лям ан-нубаля»",
  chapter: "Указание года смерти Абу Муслима",
  page: "10/572",
  url: "https://shamela.ws/book/10906/6821"
};

export const abbasidPeople: Record<string, Person> = {
  "abbasSaffah": {
    id: "abbasSaffah",
    name: "Абу аль-Аббас ас-Саффах",
    honorific: "",
    birth: { hijri: "Не установлено", gregorian: "—" },
    death: { hijri: "136 г. х.", gregorian: "753–754 гг." },
    cities: ["Куфа", "Анбар"],
    description: "Первый халиф из династии Аббасидов.",
    dateNote: "Год рождения в использованной главе не указан.",
    sources: [bookSource(245)]
  },
  "abuMuslim": {
    id: "abuMuslim",
    name: "Абу Муслим аль-Хурасани",
    honorific: "",
    birth: { hijri: "Не установлено", gregorian: "—" },
    death: { hijri: "137 г. х.", gregorian: "754–755 гг." },
    cities: ["Хорасан"],
    description: "Военачальник и один из ключевых деятелей установления власти Аббасидов.",
    dateNote: "Аз-Захаби указывает 137 г. х. как год его гибели.",
    sources: [bookSource(247), siyarAbuMuslim]
  },
  "abbasMansur": {
    id: "abbasMansur",
    name: "Абу Джафар аль-Мансур",
    honorific: "",
    birth: { hijri: "Не установлено", gregorian: "—" },
    death: { hijri: "158 г. х.", gregorian: "775 г." },
    cities: ["Куфа", "Багдад"],
    description: "Второй халиф Аббасидов; при нём началось строительство Багдада.",
    dateNote: "Год рождения в использованной главе не указан.",
    sources: [bookSource(249), bookSource(251)]
  },
  "abbasMahdi": {
    id: "abbasMahdi",
    name: "Мухаммад аль-Махди ибн аль-Мансур",
    honorific: "",
    birth: { hijri: "Не установлено", gregorian: "—" },
    death: { hijri: "169 г. х.", gregorian: "785 г." },
    cities: ["Багдад"],
    description: "Третий халиф Аббасидов.",
    dateNote: "Год рождения в использованной главе не указан.",
    sources: [bookSource(251)]
  },
  "abbasHadi": {
    id: "abbasHadi",
    name: "Муса аль-Хади ибн аль-Махди",
    honorific: "",
    birth: { hijri: "Не установлено", gregorian: "—" },
    death: { hijri: "170 г. х.", gregorian: "786 г." },
    cities: ["Багдад"],
    description: "Четвёртый халиф Аббасидов.",
    dateNote: "Год рождения в использованной главе не указан.",
    sources: [bookSource(253)]
  },
  "harunRashid": {
    id: "harunRashid",
    name: "Харун ар-Рашид",
    honorific: "",
    birth: { hijri: "Не установлено", gregorian: "—" },
    death: { hijri: "193 г. х.", gregorian: "809 г." },
    cities: ["Багдад", "Тус"],
    description: "Пятый халиф Аббасидов; правил в 170–193 гг. х.",
    dateNote: "Год рождения в использованной главе не указан.",
    sources: [bookSource(255), bookSource(271)]
  },
  "abbasAmin": {
    id: "abbasAmin",
    name: "Мухаммад аль-Амин ибн Харун",
    honorific: "",
    birth: { hijri: "Не установлено", gregorian: "—" },
    death: { hijri: "198 г. х.", gregorian: "813 г." },
    cities: ["Багдад"],
    description: "Халиф Аббасидов после Харуна ар-Рашида.",
    dateNote: "Год рождения в использованной главе не указан.",
    sources: [bookSource(271)]
  },
  "abbasMamun": {
    id: "abbasMamun",
    name: "Абдуллах аль-Ма’мун ибн Харун",
    honorific: "",
    birth: { hijri: "Не установлено", gregorian: "—" },
    death: { hijri: "218 г. х.", gregorian: "833 г." },
    cities: ["Мерв", "Багдад"],
    description: "Сын Харуна ар-Рашида; получил власть после гибели аль-Амина.",
    dateNote: "Период его правления выходит за границы этого раздела.",
    sources: [bookSource(271)]
  },
  "muhammadNafsZakiyya": {
    id: "muhammadNafsZakiyya",
    name: "Мухаммад ан-Нафс аз-Закийя ибн Абдуллах",
    honorific: "",
    birth: { hijri: "Не установлено", gregorian: "—" },
    death: { hijri: "145 г. х.", gregorian: "762–763 гг." },
    cities: ["Медина"],
    description: "Алидский претендент на власть, поднявший восстание в Медине против аль-Мансура.",
    dateNote: "Книга датирует восстание 145 г. х. и сообщает о гибели в Рамадан этого года.",
    sources: [bookSource(249)]
  }
};

export const abbasidPeriod: HistoricalPeriod = {
  id: "early-schools",
  title: "Ранние Аббасиды",
  description: "Раздел охватывает аббасидский призыв с 99 г. х. и ранний период Аббасидского халифата до 199 г. х.; включает ключевые события и правителей, а также учёных, умерших в этот период.",
  dates: {
    hijri: "99–199 г. х.",
    gregorian: "ок. 717–815 гг."
  },
  groups: [
    {
      id: "early-abbasid-rulers",
      title: "Халифы Аббасидов",
      people: [
        { personId: "abbasSaffah", description: "Первый халиф · 132–136 г. х." },
        { personId: "abbasMansur", description: "Второй халиф · 136–158 г. х." },
        { personId: "abbasMahdi", description: "Третий халиф · 158–169 г. х." },
        { personId: "abbasHadi", description: "Четвёртый халиф · 169–170 г. х." },
        { personId: "harunRashid", description: "Пятый халиф · 170–193 г. х." },
        { personId: "abbasAmin", description: "Шестой халиф · 193–198 г. х." },
        { personId: "abbasMamun", description: "Халиф с 198 г. х." }
      ]
    },
    {
      id: "early-schools-scholars",
      title: "Учёные и авторы · по году смерти",
      people: [
        { personId: "abuHanifa" },
        { personId: "ibnIshaq" },
        { personId: "malik" },
        { personId: "abuYusuf" },
        { personId: "shaybani" },
        { personId: "ibnQasim" }
      ]
    }
  ]
};

export const abbasidEvents: HistoricalEvent[] = [
  {
    "id": "umayyad-abu-hashim-abbasid-call",
    "title": "Абу Хашим призывает Мухаммада ибн Али выступить против Омейядов",
    "description": "В аль-Хумайме Абу Хашим, потомок Али, призвал Мухаммада ибн Али, главу рода Аббасидов, выступить против Омейядов.",
    "periodId": "early-schools",
    "start": {
      "hijri": "99 г. х.",
      "gregorian": "ок. 717–718 гг."
    },
    "sortOrder": 1,
    "participants": [],
    "sources": [
      {
        "title": "Аль-Маусу‘а аль-муяссара фи-т-тарих аль-ислями",
        "author": "Коллектив исследований и исламских наук; предисловие Рагиба ас-Сирджани",
        "volume": "1",
        "chapter": "Как началось аббасидское движение",
        "page": "239",
        "url": "https://turkistanilibrary.com/sites/default/files/elmewsuetul-muyessere-fi-tarih-islami.pdf#page=241"
      },
      {
        "title": "Аль-Миззи · «Тахзиб аль-камаль» · биография Мухаммада ибн Али аль-Аббаси",
        "author": "Джамал ад-Дин аль-Миззи",
        "url": "https://www.islamweb.net/ar/library/content/1001/6670/index.php"
      }
    ],
    "dateNote": "В «Аль-Маусу‘а аль-муяссара» разговор в аль-Хумайме отнесён к 99 г. х. «Тахзиб аль-камаль» указывает, что начало призыва к Мухаммаду ибн Али относится к 87 г. х.; здесь зафиксирован конкретный эпизод книги, а не бесспорное начало всего движения."
  },
  {
    "id": "umayyad-muhammad-ali-death-ibrahim-succession",
    "title": "Смерть Мухаммада ибн Али и переход руководства призывом к Ибрахиму",
    "description": "В 125 г. х. Мухаммад ибн Али умер, поручив сыну Ибрахиму продолжить руководство аббасидским призывом.",
    "periodId": "early-schools",
    "start": {
      "hijri": "125 г. х.",
      "gregorian": "ок. 742–743 гг."
    },
    "sortOrder": 5,
    "participants": [],
    "sources": [
      {
        "title": "Аль-Маусу‘а аль-муяссара фи-т-тарих аль-ислями",
        "author": "Коллектив исследований и исламских наук; предисловие Рагиба ас-Сирджани",
        "volume": "1",
        "chapter": "Аббасидское движение в Мерве",
        "page": "241",
        "url": "https://turkistanilibrary.com/sites/default/files/elmewsuetul-muyessere-fi-tarih-islami.pdf#page=243"
      }
    ]
  },
  {
    "id": "umayyad-ibrahim-sends-abu-muslim",
    "title": "Ибрахим направляет Абу Муслима в Хорасан",
    "description": "В 128 г. х. Ибрахим ибн Мухаммад направил Абу Муслима аль-Хорасани в Хорасан для руководства аббасидским призывом.",
    "periodId": "early-schools",
    "start": {
      "hijri": "128 г. х.",
      "gregorian": "ок. 745–746 гг."
    },
    "sortOrder": 10,
    "participants": [],
    "sources": [
      {
        "title": "Аль-Маусу‘а аль-муяссара фи-т-тарих аль-ислями",
        "author": "Коллектив исследований и исламских наук; предисловие Рагиба ас-Сирджани",
        "volume": "1",
        "chapter": "Аббасидское движение в Мерве",
        "page": "241",
        "url": "https://turkistanilibrary.com/sites/default/files/elmewsuetul-muyessere-fi-tarih-islami.pdf#page=243"
      }
    ]
  },
  {
    "id": "umayyad-abu-muslim-public-call-merv",
    "title": "Абу Муслим открыто провозглашает призыв в Мерве",
    "description": "В 129 г. х., получив письмо Ибрахима с указанием открыто провозгласить аббасидский призыв, Абу Муслим сделал это в Мерве. В день Ид аль-Фитр он провёл праздничную молитву.",
    "periodId": "early-schools",
    "start": {
      "hijri": "129 г. х.",
      "gregorian": "ок. 746–747 гг."
    },
    "sortOrder": 15,
    "participants": [],
    "sources": [
      {
        "title": "Аль-Маусу‘а аль-муяссара фи-т-тарих аль-ислями",
        "author": "Коллектив исследований и исламских наук; предисловие Рагиба ас-Сирджани",
        "volume": "1",
        "chapter": "Аббасидское движение в Мерве",
        "page": "241",
        "url": "https://turkistanilibrary.com/sites/default/files/elmewsuetul-muyessere-fi-tarih-islami.pdf#page=243"
      }
    ]
  },
  {
    id: "abbasid-caliphate",
    title: "Переход власти к Аббасидам",
    description: "После победы сторонников Аббасидов в 132 г. х. в Куфе был провозглашён халифом Абу аль-Аббас ас-Саффах.",
    periodId: "early-schools",
    start: { hijri: "132 г. х.", gregorian: "749–750 гг." },
    sortOrder: 20,
    participants: [
      {
        personId: "abbasSaffah",
        role: "Первый халиф Аббасидов",
        sortOrder: 0,
        sources: [bookSource(245)]
      }
    ],
    sources: [bookSource(245)]
  },
  {
    id: "abu-muslim-killed",
    title: "Гибель Абу Муслима аль-Хурасани",
    description: "Аль-Мансур распорядился устранить Абу Муслима, сыгравшего важную роль в установлении власти Аббасидов.",
    periodId: "early-schools",
    start: { hijri: "137 г. х.", gregorian: "754–755 гг." },
    sortOrder: 30,
    participants: [
      {
        personId: "abbasMansur",
        role: "Отдал распоряжение об устранении Абу Муслима",
        sortOrder: 0,
        sources: [bookSource(247), siyarAbuMuslim]
      },
      {
        personId: "abuMuslim",
        role: "Погиб по приказу аль-Мансура",
        sortOrder: 10,
        sources: [bookSource(247), siyarAbuMuslim]
      }
    ],
    sources: [bookSource(247), siyarAbuMuslim]
  },
  {
    id: "muhammad-nafs-zakiyya-uprising",
    title: "Восстание Мухаммада ан-Нафс аз-Закийи",
    description: "В Медине началось восстание Мухаммада ибн Абдуллаха, известного как ан-Нафс аз-Закийя.",
    periodId: "early-schools",
    start: { hijri: "145 г. х.", gregorian: "762–763 гг." },
    sortOrder: 35,
    participants: [
      { personId: "muhammadNafsZakiyya", role: "Предводитель восстания", sortOrder: 0, sources: [bookSource(249)] },
      { personId: "abbasMansur", role: "Халиф, против которого выступили", sortOrder: 10, sources: [bookSource(249)] }
    ],
    sources: [bookSource(249)]
  },
  {
    id: "muhammad-nafs-zakiyya-killed",
    title: "Гибель Мухаммада ан-Нафс аз-Закийи",
    description: "Мухаммад ибн Абдуллах был убит в Медине в Рамадан 145 г. х.",
    periodId: "early-schools",
    start: { hijri: "Рамадан 145 г. х.", gregorian: "762–763 гг." },
    sortOrder: 36,
    participants: [
      { personId: "muhammadNafsZakiyya", role: "Погиб в ходе восстания", sortOrder: 0, sources: [bookSource(249)] }
    ],
    sources: [bookSource(249)]
  },
  {
    id: "baghdad-founded",
    title: "Начало строительства Багдада",
    description: "Аль-Мансур начал строительство новой столицы Аббасидского халифата на берегах Тигра.",
    periodId: "early-schools",
    start: { hijri: "146 г. х.", gregorian: "763–764 гг." },
    sortOrder: 40,
    participants: [
      {
        personId: "abbasMansur",
        role: "Основатель города",
        sortOrder: 0,
        sources: [bookSource(249)]
      }
    ],
    sources: [bookSource(249)]
  },
  {
    id: "mahdi-caliphate",
    title: "Правление аль-Махди",
    description: "После смерти аль-Мансура халифом стал его сын Мухаммад аль-Махди.",
    periodId: "early-schools",
    start: { hijri: "158 г. х.", gregorian: "775 г." },
    end: { hijri: "169 г. х.", gregorian: "785 г." },
    sortOrder: 50,
    participants: [
      {
        personId: "abbasMahdi",
        role: "Халиф Аббасидов",
        sortOrder: 0,
        sources: [bookSource(251)]
      }
    ],
    sources: [bookSource(251)]
  },
  {
    id: "fakhkh-uprising",
    title: "Сражение при Фаххе",
    description: "Восстание сторонников Алидов завершилось поражением у Фахха; его участники разошлись по разным областям.",
    periodId: "early-schools",
    start: { hijri: "169 г. х.", gregorian: "786 г." },
    sortOrder: 60,
    participants: [
      {
        personId: "abbasHadi",
        role: "Халиф во время восстания",
        sortOrder: 0,
        sources: [bookSource(253)]
      }
    ],
    sources: [bookSource(253)]
  },
  {
    id: "harun-caliphate",
    title: "Правление Харуна ар-Рашида",
    description: "После смерти аль-Хади власть перешла к Харуну ар-Рашиду. В 184 г. х. он назначил аль-Ма’муна следующим наследником после аль-Амина.",
    periodId: "early-schools",
    start: { hijri: "170 г. х.", gregorian: "786 г." },
    end: { hijri: "193 г. х.", gregorian: "809 г." },
    dateNote: "Назначение сыновей наследниками выделено в самостоятельную карточку.",
    sortOrder: 70,
    participants: [
      {
        personId: "harunRashid",
        role: "Халиф Аббасидов",
        sortOrder: 0,
        sources: [bookSource(255)]
      }
    ],
    sources: [bookSource(255)]
  },
  {
    id: "succession-sons",
    title: "Назначение сыновей Харуна наследниками",
    description: "Аль-Амин был назначен первым наследником, аль-Ма’мун — следующим; для него была определена область Хорасан.",
    periodId: "early-schools",
    start: { hijri: "184 г. х.", gregorian: "800 г." },
    sortOrder: 80,
    participants: [
      {
        personId: "harunRashid",
        role: "Установил порядок наследования",
        sortOrder: 0,
        sources: [bookSource(255)]
      },
      {
        personId: "abbasAmin",
        role: "Первый наследник",
        sortOrder: 10,
        sources: [bookSource(255)]
      },
      {
        personId: "abbasMamun",
        role: "Следующий наследник; получил управление Хорасаном",
        sortOrder: 20,
        sources: [bookSource(255)]
      }
    ],
    sources: [bookSource(255)]
  },
  {
    id: "aghlabid-autonomy",
    title: "Установление власти Аглабидов в Ифрикии",
    description: "Ибрахим ибн аль-Аглаб получил управление Ифрикией; династия сохраняла формальную связь с Аббасидским халифатом.",
    periodId: "early-schools",
    start: { hijri: "184 г. х.", gregorian: "800 г." },
    sortOrder: 90,
    participants: [],
    sources: [bookSource(259)]
  },
  {
    id: "barmakids-fall",
    title: "Падение семьи Бармакидов",
    description: "В 187 г. х. Харун ар-Рашид распорядился казнить Джафара ибн Яхью; влияние Бармакидов при дворе резко прекратилось.",
    periodId: "early-schools",
    start: { hijri: "187 г. х.", gregorian: "803 г." },
    sortOrder: 100,
    participants: [
      {
        personId: "harunRashid",
        role: "Отдал распоряжение",
        sortOrder: 0,
        sources: [bookSource(257)]
      }
    ],
    sources: [bookSource(257)]
  },
  {
    id: "harun-death",
    title: "Смерть Харуна ар-Рашида",
    description: "Харун ар-Рашид умер во время похода в Хорасан.",
    periodId: "early-schools",
    start: { hijri: "193 г. х.", gregorian: "809 г." },
    sortOrder: 110,
    participants: [
      {
        personId: "harunRashid",
        role: "Умер во время похода в Хорасан",
        sortOrder: 0,
        sources: [bookSource(271)]
      }
    ],
    sources: [bookSource(271)]
  },
  {
    id: "amin-caliphate",
    title: "Правление аль-Амина",
    description: "После смерти Харуна ар-Рашида халифом в Багдаде стал его сын аль-Амин.",
    periodId: "early-schools",
    start: { hijri: "193 г. х.", gregorian: "809 г." },
    end: { hijri: "198 г. х.", gregorian: "813 г." },
    sortOrder: 120,
    participants: [
      {
        personId: "abbasAmin",
        role: "Халиф в Багдаде",
        sortOrder: 0,
        sources: [bookSource(271)]
      }
    ],
    sources: [bookSource(271)]
  },
  {
    id: "amin-mamun-conflict",
    title: "Противостояние аль-Амина и аль-Ма’муна",
    description: "После смерти Харуна ар-Рашида между его сыновьями развернулась борьба за власть.",
    periodId: "early-schools",
    dateNote: "В главе конфликт изложен в рассказе о начале правления аль-Ма’муна; отдельная дата начала противостояния здесь не указана.",
    sortOrder: 130,
    participants: [
      {
        personId: "abbasAmin",
        role: "Халиф в Багдаде",
        sortOrder: 0,
        sources: [bookSource(271)]
      },
      {
        personId: "abbasMamun",
        role: "Противник аль-Амина",
        sortOrder: 10,
        sources: [bookSource(271)]
      }
    ],
    sources: [bookSource(271), bookSource(273)]
  },
  {
    id: "amin-death",
    title: "Гибель аль-Амина",
    description: "Во время борьбы за власть аль-Амин был убит в Багдаде.",
    periodId: "early-schools",
    start: { hijri: "198 г. х.", gregorian: "813 г." },
    sortOrder: 140,
    participants: [
      {
        personId: "abbasAmin",
        role: "Погиб в ходе борьбы за власть",
        sortOrder: 0,
        sources: [bookSource(271), bookSource(273)]
      }
    ],
    sources: [bookSource(271), bookSource(273)]
  },
  {
    id: "mamun-accession",
    title: "Переход власти к аль-Ма’муну",
    description: "После гибели аль-Амина халифом стал его брат Абдуллах аль-Ма’мун.",
    periodId: "early-schools",
    start: { hijri: "198 г. х.", gregorian: "813 г." },
    sortOrder: 150,
    participants: [
      {
        personId: "abbasMamun",
        role: "Стал халифом после гибели аль-Амина",
        sortOrder: 0,
        sources: [bookSource(271)]
      }
    ],
    sources: [bookSource(271)]
  }
];
