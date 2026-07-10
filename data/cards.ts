import type { Language } from '@/i18n';

export const TOPICS = ['habits', 'money', 'leadership', 'philosophy', 'health'] as const;
export type Topic = (typeof TOPICS)[number];

export interface IdeaCard {
  id: string;
  topic: Topic;
  source: {
    title: string;
    author: string;
  };
  idea: Record<Language, string>;
  /** "admin" = curated by editors, "ai" = drafted by the AI pipeline (hybrid pipeline comes later). */
  contentSource: 'admin' | 'ai';
}

export const cards: IdeaCard[] = [
  // #odatlar / habits
  {
    id: 'habits-1',
    topic: 'habits',
    source: { title: 'Atomic Habits', author: 'James Clear' },
    idea: {
      uz: 'Biz maqsadlarimiz darajasiga koʻtarilmaymiz — tizimlarimiz darajasiga tushamiz. Har kuni bajarish oson boʻlgan kichik tizim quring: natija oʻz-oʻzidan yigʻilib boradi.',
      ru: 'Мы не поднимаемся до уровня своих целей — мы опускаемся до уровня своих систем. Постройте настолько простую ежедневную систему, чтобы ей нельзя было не следовать.',
      en: "We don't rise to the level of our goals — we fall to the level of our systems. Build a daily system so small you can't say no to it, and let the results compound.",
    },
    contentSource: 'admin',
  },
  {
    id: 'habits-2',
    topic: 'habits',
    source: { title: 'The Power of Habit', author: 'Charles Duhigg' },
    idea: {
      uz: 'Har bir odat halqa boʻylab ishlaydi: turtki, harakat, mukofot. Yomon odatni yengish uchun turtki va mukofotni qoldirib, faqat harakatni almashtiring — halqa siz uchun ishlay boshlaydi.',
      ru: 'Каждая привычка — это петля: сигнал, действие, награда. Чтобы победить вредную привычку, сохраните сигнал и награду, но замените само действие — петля начнёт работать на вас.',
      en: 'Every habit runs on a loop: cue, routine, reward. To beat a bad habit, keep the cue and the reward but swap the routine — the loop starts working for you instead of against you.',
    },
    contentSource: 'admin',
  },
  {
    id: 'habits-3',
    topic: 'habits',
    source: { title: 'Tiny Habits', author: 'BJ Fogg' },
    idea: {
      uz: 'Yangi odatni mavjudiga bogʻlang: «Ertalabki choydan keyin bir bet kitob oʻqiyman». Iroda kuchiga tayanish shart emas — bogʻlash va kichik gʻalabani nishonlash yetarli.',
      ru: 'Привяжите новую привычку к уже существующей: «После утреннего чая читаю одну страницу». Якорь работает лучше силы воли, а маленький праздник сразу после — закрепляет её.',
      en: "Attach a tiny new habit to one you already have: 'after my morning tea, I read one page.' Anchoring beats willpower, and celebrating right after locks the habit in.",
    },
    contentSource: 'ai',
  },

  // #pul / money
  {
    id: 'money-1',
    topic: 'money',
    source: { title: 'The Psychology of Money', author: 'Morgan Housel' },
    idea: {
      uz: 'Boylik — koʻzga koʻrinmaydigan narsa: sotib olinmagan mashina, qilinmagan chiqimlar. Pulingiz borligini koʻrsatish uchun pul sarflash — uni yoʻqotishning eng tez yoʻli.',
      ru: 'Богатство — это то, чего не видно: некупленная машина, несделанные траты. Тратить деньги, чтобы показать, что они у вас есть, — самый быстрый способ их лишиться.',
      en: "Wealth is what you don't see: the car not bought, the upgrades skipped. Spending money to show people you have money is the fastest way to have less of it.",
    },
    contentSource: 'admin',
  },
  {
    id: 'money-2',
    topic: 'money',
    source: { title: 'Rich Dad Poor Dad', author: 'Robert Kiyosaki' },
    idea: {
      uz: 'Boylar aktiv sotib oladi, qolganlar esa aktivga oʻxshagan narsalarni. Har xariddan oldin soʻrang: bu narsa choʻntagimga pul olib keladimi yoki undan pul olib chiqadimi?',
      ru: 'Богатые покупают активы, остальные — вещи, похожие на активы. Перед любой покупкой спросите себя: это будет приносить деньги в мой карман или забирать их?',
      en: 'The rich buy assets; everyone else buys things that look like assets. Before any purchase, ask: will this put money into my pocket every month, or take it out?',
    },
    contentSource: 'admin',
  },
  {
    id: 'money-3',
    topic: 'money',
    source: { title: 'Your Money or Your Life', author: 'Vicki Robin' },
    idea: {
      uz: 'Pul — bu hayot energiyasi: har bir xarid uni topish uchun sarflagan soatlaringizga teng. Narxlarni hayot soatlarida oʻlchab koʻring — «arzon» soʻzi butunlay boshqacha jaranglaydi.',
      ru: 'Деньги — это жизненная энергия: каждая покупка стоит часов, потраченных на заработок. Измеряйте цены в часах своей жизни — и слово «доступно» зазвучит совсем иначе.',
      en: "Money is life energy: every purchase costs the hours you spent earning it. Price things in hours of your life, and 'affordable' suddenly takes on a much stricter meaning.",
    },
    contentSource: 'ai',
  },

  // #liderlik / leadership
  {
    id: 'leadership-1',
    topic: 'leadership',
    source: { title: 'Leaders Eat Last', author: 'Simon Sinek' },
    idea: {
      uz: 'Haqiqiy lider oxirida yeydi: oʻz qulayligini jamoasining xotirjamligiga almashadi. Ichkarida himoyalangan jamoa bor kuchini ichki qoʻrquvga emas, tashqi maqsadga sarflaydi.',
      ru: 'Настоящий лидер ест последним: он меняет свой комфорт на безопасность команды. Команда, защищённая изнутри, тратит силы на внешнюю задачу, а не на внутренние страхи.',
      en: 'Great leaders eat last: they trade their own comfort for the safety of their people. A team that feels protected inside spends its energy on the outside challenge, not on fear.',
    },
    contentSource: 'admin',
  },
  {
    id: 'leadership-2',
    topic: 'leadership',
    source: { title: 'Extreme Ownership', author: 'Jocko Willink' },
    idea: {
      uz: 'Toʻliq masʼuliyat: jamoangiz xato qildimi — ayb sizda. Bahona ham, aybdor qidirish ham yoʻq. Lider har bir natijaga javob bersa, jamoa ham oʻz ishiga egalik qila boshlaydi.',
      ru: 'Полная ответственность: если команда ошиблась — виноваты вы. Без оправданий и поиска виновных. Когда лидер отвечает за каждый результат, команда начинает отвечать за свой.',
      en: 'Extreme ownership: when your team fails, the fault is yours — no excuses, no blaming. The moment a leader owns every outcome, everyone below starts owning theirs too.',
    },
    contentSource: 'admin',
  },
  {
    id: 'leadership-3',
    topic: 'leadership',
    source: { title: 'How to Win Friends and Influence People', author: 'Dale Carnegie' },
    idea: {
      uz: 'Tanqiddan odam kamdan-kam oʻzgaradi — u oʻzini himoya qiladi. Avval samimiy eʼtirof bilan boshlang: insonning yaxshi tomonini ayting, qolganini u oʻzi astoydil toʻgʻrilaydi.',
      ru: 'Критика редко меняет людей — они начинают защищаться. Начните с искреннего признания: отметьте, что человек делает хорошо, и остальное он захочет исправить сам.',
      en: 'People rarely change under criticism — they defend themselves. Lead with honest appreciation: name what someone does well, and they will fix the rest on their own.',
    },
    contentSource: 'ai',
  },

  // #falsafa / philosophy
  {
    id: 'philosophy-1',
    topic: 'philosophy',
    source: { title: 'Meditations', author: 'Marcus Aurelius' },
    idea: {
      uz: 'Hodisalar ustidan emas, faqat oʻz fikrlaringiz ustidan hukmingiz bor. Buni anglagan odam kuch topadi: toʻsiqning oʻzi xarakterni quradigan xomashyoga aylanadi.',
      ru: 'Вы властны над своим разумом, а не над событиями. Осознайте это — и найдёте силу: само препятствие станет материалом, из которого строится характер.',
      en: 'You have power over your mind, not over events. Realize this, and you will find strength: the obstacle itself becomes the raw material your character is built from.',
    },
    contentSource: 'admin',
  },
  {
    id: 'philosophy-2',
    topic: 'philosophy',
    source: { title: 'On the Shortness of Life', author: 'Seneca' },
    idea: {
      uz: 'Umr qisqa emas — biz uning koʻp qismini behuda sarflaymiz. Vaqtni puldek asrang: hech kim hamyonini begonaga bermaydi, ammo vaqtini deyarli hammaga ulashib yuradi.',
      ru: 'Жизнь не коротка — мы просто растрачиваем большую её часть. Берегите часы, как деньги: кошелёк незнакомцу не отдаст никто, а время раздают почти каждому.',
      en: 'Life is not short — we waste most of it. Guard your hours like money: no one would hand a stranger their wallet, yet people hand almost anyone their time.',
    },
    contentSource: 'admin',
  },
  {
    id: 'philosophy-3',
    topic: 'philosophy',
    source: { title: "Man's Search for Meaning", author: 'Viktor Frankl' },
    idea: {
      uz: 'Turtki va javob orasida kichik oraliq bor. Erkinligingiz ana shu yerda: javobni tanlash qudrati. Har kuni takrorlangan shu tanlov — sizning kimligingizni belgilaydi.',
      ru: 'Между стимулом и реакцией есть пространство, и в нём — ваша свобода: сила выбирать свой ответ. Этот выбор, повторённый изо дня в день, и определяет, кем вы становитесь.',
      en: 'Between stimulus and response there is a space, and in that space lies your freedom: the power to choose your answer. That daily choice is who you become.',
    },
    contentSource: 'ai',
  },

  // #salomatlik / health
  {
    id: 'health-1',
    topic: 'health',
    source: { title: 'Why We Sleep', author: 'Matthew Walker' },
    idea: {
      uz: 'Uyqu — yoʻqotilgan vaqt emas: aynan uyquda miya xotirani tartiblaydi, tana oʻzini tiklaydi. Sakkiz soat uyquni bekor qilib boʻlmaydigan uchrashuv kabi rejalashtiring.',
      ru: 'Сон — не потерянное время: именно во сне мозг сортирует память, а тело восстанавливается. Планируйте восемь часов сна как встречу, которую нельзя отменить.',
      en: 'Sleep is not lost time — it is when the brain files memories and the body repairs itself. Schedule your eight hours like a meeting you are not allowed to cancel.',
    },
    contentSource: 'admin',
  },
  {
    id: 'health-2',
    topic: 'health',
    source: { title: 'Spark', author: 'John J. Ratey' },
    idea: {
      uz: 'Jismoniy harakat avvalo miyaga dori, keyin tanaga mashq: yigirma daqiqa tez yurishning oʻzi kayfiyatni koʻtaradi, diqqatni oʻtkirlashtiradi va xotirani mustahkamlaydi.',
      ru: 'Движение — это лекарство для мозга, а уже потом тренировка тела: двадцать минут быстрой ходьбы поднимают настроение, обостряют внимание и укрепляют память.',
      en: 'Exercise is medicine for the brain before it is training for the body: twenty minutes of brisk walking lifts your mood, sharpens focus, and strengthens memory.',
    },
    contentSource: 'admin',
  },
  {
    id: 'health-3',
    topic: 'health',
    source: { title: 'Breath', author: 'James Nestor' },
    idea: {
      uz: 'Qanday nafas olishingiz qanday his qilishingizni belgilaydi: burun orqali, daqiqasiga olti marta sekin nafas oling — tana buni «xavf oʻtdi» degan signal deb qabul qiladi.',
      ru: 'То, как вы дышите, определяет то, как вы себя чувствуете: дышите медленно, через нос, около шести вдохов в минуту — тело поймёт это как сигнал «опасность миновала».',
      en: "How you breathe shapes how you feel: slow down to about six breaths a minute, in and out through the nose, and the body reads it as a signal that the danger has passed.",
    },
    contentSource: 'ai',
  },
];
