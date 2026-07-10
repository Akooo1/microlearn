import type { Book } from '@/data/cards';

export const habitsBook: Book = {
  id: 'atomic-habits',
  topic: 'habits',
  title: { uz: 'Atom odatlar', ru: 'Атомные привычки', en: 'Atomic Habits' },
  author: { uz: 'Jeyms Klir', ru: 'Джеймс Клир', en: 'James Clear' },
  medium: 'book',
  description: {
    uz: 'Katta natijalar katta sakrashlardan emas, har kuni takrorlanadigan mayda qarorlardan tugʻiladi. Bu kitob odatlarni qurish va buzishning aniq tizimini beradi.',
    ru: 'Большие результаты рождаются не из рывков, а из мелких ежедневных решений. Эта книга даёт точную систему создания и разрушения привычек.',
    en: 'Big results come not from leaps but from small decisions repeated daily. This book lays out a precise system for building and breaking habits.',
  },
  chapters: [
    {
      id: 'atomic-habits-1',
      art: 0,
      title: {
        uz: 'Kichik oʻzgarishlarning kuchi',
        ru: 'Сила маленьких изменений',
        en: 'The Power of Tiny Changes',
      },
      ideas: [
        {
          id: 'atomic-habits-1-1',
          contentSource: 'admin',
          body: {
            uz: 'Har kuni atigi 1 foizga yaxshilansangiz, bir yilda 37 baravar oʻsasiz. Odatlar — foizga qoʻshilgan foiz: ular siz uchun ham, sizga qarshi ham ishlashi mumkin.',
            ru: 'Улучшаясь всего на 1 процент в день, за год вы вырастете в 37 раз. Привычки — это сложный процент: они могут работать и на вас, и против вас.',
            en: 'Improve by just one percent a day and you will be thirty-seven times better in a year. Habits are compound interest: they can work for you or against you.',
          },
        },
        {
          id: 'atomic-habits-1-2',
          contentSource: 'admin',
          body: {
            uz: 'Biz maqsadlarimiz darajasiga koʻtarilmaymiz — tizimlarimiz darajasiga tushamiz. Har kuni bajarish oson boʻlgan kichik tizim quring: natija oʻz-oʻzidan yigʻilib boradi.',
            ru: 'Мы не поднимаемся до уровня своих целей — мы опускаемся до уровня своих систем. Постройте настолько простую ежедневную систему, чтобы ей нельзя было не следовать.',
            en: "We don't rise to the level of our goals — we fall to the level of our systems. Build a daily system so small you can't say no to it, and let the results compound.",
          },
        },
        {
          id: 'atomic-habits-1-3',
          contentSource: 'admin',
          body: {
            uz: 'Muz −4 darajada ham erimaydi, lekin nolda birdan eriy boshlaydi. Odatlar ham shunday: natija koʻrinmagan kunlar behuda emas — siz shunchaki hali muhim nuqtaga yetmadingiz.',
            ru: 'Лёд не тает ни при −4, ни при −1, но при нуле вдруг начинает таять. Так и привычки: дни без видимого результата не потрачены зря — вы просто ещё не дошли до порога.',
            en: "Ice doesn't melt at 26 degrees, nor at 31 — then at 32 it suddenly does. Habits work the same way: the days with no visible result aren't wasted; you just haven't crossed the threshold yet.",
          },
        },
        {
          id: 'atomic-habits-1-4',
          contentSource: 'admin',
          body: {
            uz: 'Har bir harakat — boʻlishni istagan insoningizga berilgan ovoz. Maqsad kitob oʻqish emas, kitobxon boʻlish; yugurish emas, sportchi boʻlish. Odat — shaxsingizning dalili.',
            ru: 'Каждое действие — голос за того человека, которым вы хотите стать. Цель не прочитать книгу, а стать читателем; не пробежать, а стать бегуном. Привычка — доказательство личности.',
            en: 'Every action is a vote for the person you want to become. The goal is not to read a book but to become a reader; not to run once but to become a runner. Habits are evidence of identity.',
          },
        },
        {
          id: 'atomic-habits-1-5',
          contentSource: 'ai',
          body: {
            uz: 'Gʻoliblar ham, magʻlublar ham bir xil maqsad qoʻyadi — demak, farq maqsadda emas. Farq har kuni ishlaydigan tizimda. Maqsadni emas, jarayonni sevishni oʻrganing.',
            ru: 'И победители, и проигравшие ставят одни и те же цели — значит, дело не в целях. Разница в системе, работающей каждый день. Учитесь любить процесс, а не цель.',
            en: "Winners and losers have the same goals, so the goal can't be what makes the difference. The difference is the system that runs every day. Learn to love the process, not the target.",
          },
        },
      ],
    },
    {
      id: 'atomic-habits-2',
      art: 1,
      title: {
        uz: 'Odat qanday ishlaydi',
        ru: 'Как устроена привычка',
        en: 'How a Habit Works',
      },
      ideas: [
        {
          id: 'atomic-habits-2-1',
          contentSource: 'admin',
          body: {
            uz: 'Har bir odat toʻrt bosqichli halqa: turtki, istak, harakat, mukofot. Halqani koʻra olsangiz, uni boshqara olasiz — istalgan boʻgʻinini oʻzgartirish qoʻlingizda.',
            ru: 'Каждая привычка — петля из четырёх шагов: сигнал, желание, действие, награда. Если вы видите петлю, вы ею управляете — любое звено можно изменить.',
            en: 'Every habit is a four-step loop: cue, craving, response, reward. Once you can see the loop, you can steer it — any link in the chain is yours to change.',
          },
        },
        {
          id: 'atomic-habits-2-2',
          contentSource: 'admin',
          body: {
            uz: 'Iroda kuchiga emas, muhitga tayaning. Mevani stol ustiga, telefonni boshqa xonaga qoʻying. Yaxshi odat koʻzga koʻringan, yomoni koʻrinmas boʻlsin.',
            ru: 'Полагайтесь не на силу воли, а на среду. Положите фрукты на стол, а телефон — в другую комнату. Хорошая привычка должна быть на виду, плохая — невидима.',
            en: 'Rely on environment, not willpower. Put fruit on the counter and your phone in another room. Make the good habit visible and the bad one invisible.',
          },
        },
        {
          id: 'atomic-habits-2-3',
          contentSource: 'admin',
          body: {
            uz: 'Yangi odatni eskisiga ulang: «Ertalabki choydan keyin bir bet oʻqiyman». Mavjud odat yangisi uchun tabiiy turtki boʻladi — alohida eslatma kerak emas.',
            ru: 'Прикрепите новую привычку к старой: «После утреннего чая прочитаю одну страницу». Существующая привычка станет естественным сигналом для новой — напоминания не нужны.',
            en: "Stack the new habit on an old one: 'after my morning tea, I read one page.' The existing habit becomes a natural cue for the new one — no reminders needed.",
          },
        },
        {
          id: 'atomic-habits-2-4',
          contentSource: 'ai',
          body: {
            uz: '«Koʻproq shugʻullanaman» ishlamaydi. «Dushanba soat 7 da uy oldidagi bogʻda 20 daqiqa yuguraman» ishlaydi. Vaqt va joy aniq boʻlsa, qaror allaqachon qabul qilingan.',
            ru: '«Буду больше заниматься» не работает. Работает: «В понедельник в 7 утра пробегу 20 минут в парке у дома». Когда время и место названы, решение уже принято.',
            en: "'I'll exercise more' doesn't work. 'On Monday at 7 a.m. I'll run for 20 minutes in the park' does. When time and place are named, the decision is already made.",
          },
        },
        {
          id: 'atomic-habits-2-5',
          contentSource: 'ai',
          body: {
            uz: 'Qilishingiz shart boʻlgan ishni yoqtirganingiz bilan bogʻlang: sevimli podkastni faqat yurish paytida tinglang. Miya mukofotni kutib, odatni oʻzi soʻray boshlaydi.',
            ru: 'Свяжите нужное дело с приятным: любимый подкаст — только на прогулке. Мозг начнёт ждать награду и сам просить привычку.',
            en: 'Bundle what you must do with what you love: your favorite podcast plays only while you walk. The brain starts anticipating the reward and asking for the habit itself.',
          },
        },
      ],
    },
    {
      id: 'atomic-habits-3',
      art: 2,
      title: {
        uz: 'Odatni saqlab qolish',
        ru: 'Как удержать привычку',
        en: 'Making Habits Stick',
      },
      ideas: [
        {
          id: 'atomic-habits-3-1',
          contentSource: 'admin',
          body: {
            uz: 'Yangi odatni ikki daqiqagacha qisqartiring: «har kuni kitob oʻqish» — «bir bet oʻqish» boʻlsin. Avval paydo boʻlish odati mustahkamlanadi, hajm keyin oʻzi oʻsadi.',
            ru: 'Сожмите новую привычку до двух минут: не «читать каждый день», а «прочитать одну страницу». Сначала закрепляется привычка появляться, объём вырастет сам.',
            en: "Scale any new habit down to two minutes: 'read every day' becomes 'read one page.' First you master the habit of showing up; the volume grows on its own.",
          },
        },
        {
          id: 'atomic-habits-3-2',
          contentSource: 'admin',
          body: {
            uz: 'Odat qanchalik oson boshlansa, shunchalik uzoq yashaydi. Sport kiyimini kechqurundan tayyorlab qoʻying, gitarani gʻilofdan chiqarib qoʻying. Har bir olib tashlangan toʻsiq — gʻalaba.',
            ru: 'Чем легче начать, тем дольше живёт привычка. С вечера приготовьте форму, достаньте гитару из чехла. Каждое убранное препятствие — победа.',
            en: 'The easier a habit is to start, the longer it lives. Lay out your gym clothes the night before; take the guitar out of its case. Every bit of friction removed is a win.',
          },
        },
        {
          id: 'atomic-habits-3-3',
          contentSource: 'ai',
          body: {
            uz: 'Miya darhol keladigan mukofotni takrorlaydi. Yaxshi odatdan soʻng oʻzingizni kichik narsa bilan xursand qiling — muhimi, tugagan zahoti. Yoqimli tugagan ish qaytariladi.',
            ru: 'Мозг повторяет то, что вознаграждается сразу. После полезного дела порадуйте себя мелочью — главное, сразу. Что приятно закончилось, то повторится.',
            en: 'The brain repeats what is rewarded immediately. Give yourself a small treat right after the good habit — timing is everything. What ends pleasantly gets repeated.',
          },
        },
        {
          id: 'atomic-habits-3-4',
          contentSource: 'admin',
          body: {
            uz: 'Kalendarga har bajarilgan kun uchun belgi qoʻying va zanjirni uzmang — belgilar qatori oʻzi mukofotga aylanadi va sizni davom etishga undaydi.',
            ru: 'Отмечайте в календаре каждый выполненный день и не разрывайте цепочку — ряд отметок сам становится наградой и тянет продолжать.',
            en: "Mark every completed day on a calendar and don't break the chain — the row of marks becomes its own reward and pulls you forward.",
          },
        },
        {
          id: 'atomic-habits-3-5',
          contentSource: 'admin',
          body: {
            uz: 'Bir marta oʻtkazib yuborish — tasodif, ikki marta — yangi odatning boshlanishi. Qoida oddiy: hech qachon ketma-ket ikki marta qoldirmang. Mukammallik emas, qaytish muhim.',
            ru: 'Пропустить один раз — случайность, два подряд — начало новой привычки. Правило простое: никогда не пропускайте дважды подряд. Важно не совершенство, а возвращение.',
            en: "Missing once is an accident; missing twice is the start of a new habit. The rule is simple: never miss twice in a row. What matters isn't perfection but the comeback.",
          },
        },
      ],
    },
  ],
};
