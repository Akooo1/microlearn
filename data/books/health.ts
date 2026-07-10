import type { Book } from '@/data/cards';

export const healthBook: Book = {
  id: 'why-we-sleep',
  topic: 'health',
  title: { uz: 'Nega uxlaymiz', ru: 'Зачем мы спим', en: 'Why We Sleep' },
  author: { uz: 'Metyu Uoker', ru: 'Мэттью Уокер', en: 'Matthew Walker' },
  medium: 'book',
  description: {
    uz: 'Uyqu — tabiat bergan eng kuchli dori. Neyrobiolog uyquning xotira, immunitet va uzoq umrga taʼsirini ochib beradi.',
    ru: 'Сон — самое сильное лекарство, данное природой. Нейробиолог показывает, как сон управляет памятью, иммунитетом и долголетием.',
    en: 'Sleep is the most powerful medicine nature gives us. A neuroscientist reveals how sleep governs memory, immunity, and lifespan.',
  },
  chapters: [
    {
      id: 'why-we-sleep-1',
      art: 0,
      title: { uz: 'Uyqu nima beradi', ru: 'Что даёт сон', en: 'What Sleep Does' },
      ideas: [
        {
          id: 'why-we-sleep-1-1',
          contentSource: 'admin',
          body: {
            uz: 'Uyqu — yoʻqotilgan vaqt emas: aynan uyquda miya xotirani tartiblaydi, tana oʻzini tiklaydi. Sakkiz soat uyquni bekor qilib boʻlmaydigan uchrashuv kabi rejalashtiring.',
            ru: 'Сон — не потерянное время: именно во сне мозг сортирует память, а тело восстанавливается. Планируйте восемь часов сна как встречу, которую нельзя отменить.',
            en: 'Sleep is not lost time — it is when the brain files memories and the body repairs itself. Schedule your eight hours like a meeting you are not allowed to cancel.',
          },
        },
        {
          id: 'why-we-sleep-1-2',
          contentSource: 'admin',
          body: {
            uz: 'Tush koʻriladigan uyqu — tungi psixoterapiya. U ogʻriqli xotiralarning zahrini yuvib, ertalab ularga xotirjam qarash imkonini beradi.',
            ru: 'Сон со сновидениями — ночная психотерапия. Он смывает яд с болезненных воспоминаний, позволяя утром смотреть на них спокойно.',
            en: 'REM sleep is overnight therapy. It washes the sting out of painful memories so that by morning you can look at them calmly.',
          },
        },
        {
          id: 'why-we-sleep-1-3',
          contentSource: 'admin',
          body: {
            uz: 'Chuqur uyquda miya oʻzini yuvadi: kunduzi toʻplangan chiqindilar, jumladan Altsgeymer bilan bogʻliq oqsillar chiqarib tashlanadi. Uyqusiz tun — tozalanmagan miya.',
            ru: 'В глубоком сне мозг промывает себя: выводятся накопленные за день отходы, включая белки, связанные с Альцгеймером. Ночь без сна — непромытый мозг.',
            en: "In deep sleep the brain rinses itself, clearing the day's waste — including the proteins linked to Alzheimer's. A sleepless night is a brain left unwashed.",
          },
        },
        {
          id: 'why-we-sleep-1-4',
          contentSource: 'admin',
          body: {
            uz: 'Oʻrganishdan oldingi uyqu miyani yangi bilimga tayyorlaydi, keyingisi esa uni muhrlaydi. Imtihon oldidan tunni bedor oʻtkazish — oʻz mehnatini oʻchirish.',
            ru: 'Сон до учёбы готовит мозг к новому, сон после — закрепляет выученное. Бессонная ночь перед экзаменом стирает собственный труд.',
            en: 'Sleep before learning prepares the brain to absorb; sleep after learning seals it in. Pulling an all-nighter before an exam erases your own work.',
          },
        },
        {
          id: 'why-we-sleep-1-5',
          contentSource: 'admin',
          body: {
            uz: 'Tushda miya uzoq gʻoyalarni bir-biriga ulaydi — Mendeleyev jadvalini tushida koʻrgani bejiz emas. «Uxlab olib hal qilaman» — ilmiy jihatdan toʻgʻri maslahat.',
            ru: 'Во сне мозг связывает далёкие идеи — не случайно Менделеев увидел свою таблицу во сне. «Утро вечера мудренее» — научно точный совет.',
            en: "In dreams the brain links distant ideas — Mendeleev saw his periodic table in a dream. 'Sleep on it' is scientifically sound advice.",
          },
        },
      ],
    },
    {
      id: 'why-we-sleep-2',
      art: 1,
      title: { uz: 'Uyqusizlikning narxi', ru: 'Цена недосыпа', en: 'The Cost of Sleep Loss' },
      ideas: [
        {
          id: 'why-we-sleep-2-1',
          contentSource: 'admin',
          body: {
            uz: 'Oʻn kun davomida olti soatdan uxlagan odam bir kecha umuman uxlamagandek ishlaydi — va buni oʻzi sezmaydi. «Menga olti soat yetadi» — eng keng tarqalgan xato.',
            ru: 'Десять дней по шесть часов сна — и человек работает как после бессонной ночи, сам того не замечая. «Мне хватает шести часов» — самое частое заблуждение.',
            en: "Ten days of six-hour nights leaves you performing as if you hadn't slept at all — without noticing it. 'Six hours is enough for me' is the most common self-deception.",
          },
        },
        {
          id: 'why-we-sleep-2-2',
          contentSource: 'admin',
          body: {
            uz: 'Uyqusiz miya soniyalik «mikrouyqu»larga tushadi: koʻz ochiq, lekin hech narsani koʻrmaydi. Rulda bu — halokat. Charchagan haydovchi mastdan ham xavfliroq boʻlishi mumkin.',
            ru: 'Невыспавшийся мозг проваливается в секундные «микросны»: глаза открыты, но ничего не видят. За рулём это катастрофа. Уставший водитель бывает опаснее пьяного.',
            en: 'A sleep-deprived brain slips into second-long microsleeps: eyes open, seeing nothing. At the wheel this is catastrophic — a drowsy driver can be more dangerous than a drunk one.',
          },
        },
        {
          id: 'why-we-sleep-2-3',
          contentSource: 'admin',
          body: {
            uz: 'Bir kecha toʻrt soat uxlash tabiiy qotil hujayralar — organizmning saratonga qarshi qoʻshinini keskin kamaytiradi. Uyqu — immunitetning tungi smenasi.',
            ru: 'Одна ночь по четыре часа резко сокращает число естественных киллеров — противоопухолевого войска организма. Сон — ночная смена иммунитета.',
            en: "A single four-hour night sharply cuts your natural killer cells — the body's anti-cancer force. Sleep is the immune system's night shift.",
          },
        },
        {
          id: 'why-we-sleep-2-4',
          contentSource: 'ai',
          body: {
            uz: 'Kam uxlagan odam koʻp yeydi: ochlik gormoni koʻtarilib, toʻqlik gormoni pasayadi. Har qanday parhez uyqudan boshlanadi.',
            ru: 'Недоспавший человек ест больше: гормон голода растёт, а гормон сытости падает. Любая диета начинается со сна.',
            en: 'Short sleep makes you eat more: the hunger hormone rises while the fullness hormone falls. Every diet starts with sleep.',
          },
        },
        {
          id: 'why-we-sleep-2-5',
          contentSource: 'ai',
          body: {
            uz: 'Uyqu bankka oʻxshamaydi: qarzni dam olish kuni toʻlab boʻlmaydi. Yoʻqotilgan uyquning bir qismi butunlay qaytmaydi — yagona yoʻl qarz orttirmaslik.',
            ru: 'Сон — не банк: долг не вернёшь отсыпанием в выходные. Часть потерянного сна не возвращается вовсе — единственный путь не копить долг.',
            en: "Sleep is not a bank: you can't repay the debt by sleeping in on Saturday. Part of lost sleep never comes back — the only strategy is not to borrow.",
          },
        },
      ],
    },
    {
      id: 'why-we-sleep-3',
      art: 2,
      title: { uz: 'Yaxshi uyqu sanʼati', ru: 'Искусство хорошего сна', en: 'The Art of Good Sleep' },
      ideas: [
        {
          id: 'why-we-sleep-3-1',
          contentSource: 'admin',
          body: {
            uz: 'Barcha maslahatlarning eng muhimi — bir xillik: har kuni, hatto dam olish kunlari ham, bir vaqtda yotib, bir vaqtda turing. Miya barqarorlikni sevadi.',
            ru: 'Главный из всех советов — регулярность: ложитесь и вставайте в одно время каждый день, даже в выходные. Мозг любит постоянство.',
            en: 'The single most important rule is regularity: go to bed and wake at the same time every day, weekends included. The brain loves consistency.',
          },
        },
        {
          id: 'why-we-sleep-3-2',
          contentSource: 'admin',
          body: {
            uz: 'Kofeinning yarim yemirilish davri — olti soat: tushdan keyingi qahvaning yarmi yarim tunda ham miyangizda. Bugungi uyqu uchun kurash tushlikdan boshlanadi.',
            ru: 'Период полураспада кофеина — шесть часов: половина послеобеденного кофе всё ещё в мозге к полуночи. Борьба за сегодняшний сон начинается с обеда.',
            en: "Caffeine's half-life is about six hours: half of that afternoon coffee is still in your brain at midnight. The fight for tonight's sleep starts at lunch.",
          },
        },
        {
          id: 'why-we-sleep-3-3',
          contentSource: 'admin',
          body: {
            uz: 'Spirtli ichimlik uyquga «yordam» bermaydi: u behushlikka yaqin holat berib, tush koʻriladigan uyquni parchalaydi. Tinchlantiradi, lekin tiklamaydi.',
            ru: 'Алкоголь не «помогает уснуть»: он даёт состояние ближе к наркозу и дробит фазу сновидений. Успокаивает, но не восстанавливает.',
            en: "Alcohol doesn't 'help you sleep': it sedates you into something closer to anesthesia and fragments dream sleep. It calms, but it does not restore.",
          },
        },
        {
          id: 'why-we-sleep-3-4',
          contentSource: 'admin',
          body: {
            uz: 'Uxlash uchun tana harorati taxminan bir darajaga tushishi kerak. Salqin, qorongʻi, ekranlarsiz xona — eng samarali «uyqu dorisi».',
            ru: 'Чтобы уснуть, температура тела должна упасть примерно на градус. Прохладная тёмная комната без экранов — самое действенное «снотворное».',
            en: 'To fall asleep, your core temperature needs to drop about a degree. A cool, dark, screen-free room is the most effective sleeping pill there is.',
          },
        },
        {
          id: 'why-we-sleep-3-5',
          contentSource: 'admin',
          body: {
            uz: 'Yigirma daqiqada uxlay olmadingizmi — turing, xira yorugʻlikda tinch ish qiling, uyqu kelganda qayting. Miya yotoqni bedorlik bilan emas, uyqu bilan bogʻlashi kerak.',
            ru: 'Не уснули за двадцать минут — встаньте, займитесь тихим делом при тусклом свете и вернитесь, когда потянет в сон. Мозг должен связывать постель со сном, а не с бодрствованием.',
            en: "Can't sleep after twenty minutes? Get up, do something quiet in dim light, and return only when sleepy. The brain must associate the bed with sleep, not with lying awake.",
          },
        },
      ],
    },
  ],
};
