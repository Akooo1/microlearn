import type { Book } from '@/data/cards';

export const moneyBook: Book = {
  id: 'psychology-of-money',
  topic: 'money',
  title: { uz: 'Pul psixologiyasi', ru: 'Психология денег', en: 'The Psychology of Money' },
  author: { uz: 'Morgan Xauzel', ru: 'Морган Хаузел', en: 'Morgan Housel' },
  medium: 'book',
  description: {
    uz: 'Pul bilan muvaffaqiyat aql emas, xulq masalasidir. Kitob boylikka olib boradigan — va undan mahrum qiladigan — koʻrinmas odatlar haqida.',
    ru: 'Успех с деньгами — вопрос поведения, а не интеллекта. Книга о невидимых привычках, которые ведут к богатству — или лишают его.',
    en: 'Doing well with money is about behavior, not intelligence. A book about the invisible habits that build wealth — or quietly destroy it.',
  },
  chapters: [
    {
      id: 'psychology-of-money-1',
      art: 0,
      title: { uz: 'Pul va xulq', ru: 'Деньги и поведение', en: 'Money and Behavior' },
      ideas: [
        {
          id: 'psychology-of-money-1-1',
          contentSource: 'admin',
          body: {
            uz: 'Moliyaviy muvaffaqiyat — bilim emas, xulq. Sabrli oddiy odam dahodan boyroq boʻlishi mumkin: pul masalasida aql emas, asablar hal qiladi.',
            ru: 'Финансовый успех — это поведение, а не знания. Терпеливый обычный человек может стать богаче гения: в деньгах решают не мозги, а нервы.',
            en: "Financial success is behavior, not knowledge. A patient ordinary person can end up richer than a genius: with money it's nerves, not brains, that decide.",
          },
        },
        {
          id: 'psychology-of-money-1-2',
          contentSource: 'admin',
          body: {
            uz: 'Pul haqida hech kim aqldan ozgan emas: har kim oʻz davri va tajribasidan kelib chiqib qaror qiladi. Sizga gʻalati tuyulgan tanlov — boshqa hayotning mantiqiy xulosasi.',
            ru: 'В отношении денег никто не сумасшедший: каждый решает исходя из своей эпохи и опыта. Странный для вас выбор — логичный вывод из чужой жизни.',
            en: 'No one is crazy with money: everyone decides based on their own era and experience. A choice that looks odd to you is a logical conclusion drawn from a different life.',
          },
        },
        {
          id: 'psychology-of-money-1-3',
          contentSource: 'admin',
          body: {
            uz: 'Har bir natijada omad va tavakkalning ulushi bor. Shuning uchun odamni — va oʻzingizni — faqat natijaga qarab baholamang; jarayonga qarang.',
            ru: 'В каждом результате есть доля удачи и риска. Поэтому не судите о людях — и о себе — только по итогу; смотрите на процесс.',
            en: 'Luck and risk sit inside every outcome. So never judge anyone — including yourself — purely by results; look at the process instead.',
          },
        },
        {
          id: 'psychology-of-money-1-4',
          contentSource: 'admin',
          body: {
            uz: 'Eng qiyin moliyaviy mahorat — «yetarli»ni his qilish. Chegara siljiyversa, hech qanday summa qoniqtirmaydi: oʻyin sizni yutib yuboradi.',
            ru: 'Самый сложный финансовый навык — почувствовать «достаточно». Если планка всё время сдвигается, не хватит никакой суммы: игра поглотит вас.',
            en: "The hardest financial skill is getting the goalpost to stop moving. If 'enough' keeps sliding, no amount will ever satisfy — the game will swallow you.",
          },
        },
        {
          id: 'psychology-of-money-1-5',
          contentSource: 'admin',
          body: {
            uz: 'Baffet boyligining siri yuqori daromadda emas, muddatda: u oʻn yoshidan beri sarmoya kiritadi. Foizga qoʻshilgan foizning asosiy yoqilgʻisi — vaqt.',
            ru: 'Секрет состояния Баффета не в доходности, а в сроке: он инвестирует с десяти лет. Главное топливо сложного процента — время.',
            en: "Buffett's secret isn't spectacular returns but time: he has been investing since he was ten. The main fuel of compounding is simply staying in the game.",
          },
        },
      ],
    },
    {
      id: 'psychology-of-money-2',
      art: 1,
      title: { uz: 'Koʻrinmas boylik', ru: 'Невидимое богатство', en: 'Invisible Wealth' },
      ideas: [
        {
          id: 'psychology-of-money-2-1',
          contentSource: 'admin',
          body: {
            uz: 'Boylik — koʻzga koʻrinmaydigan narsa: sotib olinmagan mashina, qilinmagan chiqimlar. Pulingiz borligini koʻrsatish uchun pul sarflash — uni yoʻqotishning eng tez yoʻli.',
            ru: 'Богатство — это то, чего не видно: некупленная машина, несделанные траты. Тратить деньги, чтобы показать, что они у вас есть, — самый быстрый способ их лишиться.',
            en: "Wealth is what you don't see: the car not bought, the upgrades skipped. Spending money to show people you have money is the fastest way to have less of it.",
          },
        },
        {
          id: 'psychology-of-money-2-2',
          contentSource: 'ai',
          body: {
            uz: 'Daromad koʻrinadi, boylik esa yoʻq. Qimmat mashina — pul sarflanganining belgisi, pul borligining emas. Haqiqiy boylik — hali sarflanmagan imkoniyat.',
            ru: 'Доход видно, богатство — нет. Дорогая машина — знак потраченных денег, а не их наличия. Настоящее богатство — ещё не потраченная возможность.',
            en: 'Income is visible; wealth is not. An expensive car is proof that money was spent, not that money exists. Real wealth is optionality not yet spent.',
          },
        },
        {
          id: 'psychology-of-money-2-3',
          contentSource: 'admin',
          body: {
            uz: 'Jamgʻarma darajangiz daromaddan ham, investitsiya foizidan ham muhimroq — chunki u toʻliq oʻz qoʻlingizda. Kamtarona xarajat — bozorni ishonchli yengadigan yagona «strategiya».',
            ru: 'Норма сбережений важнее дохода и доходности — потому что она полностью в ваших руках. Скромность в тратах — единственная «стратегия», надёжно обыгрывающая рынок.',
            en: "Your savings rate matters more than your income or your returns — because it is fully in your control. Frugality is the one 'strategy' that reliably beats the market.",
          },
        },
        {
          id: 'psychology-of-money-2-4',
          contentSource: 'admin',
          body: {
            uz: 'Pulning eng katta dividendi — vaqtingizni boshqarish erkinligi. Istagan paytda, istagan odam bilan, istagan ishni qilish — boylik beradigan eng oliy foyda shu.',
            ru: 'Высший дивиденд денег — свобода распоряжаться своим временем. Делать что хочешь, когда хочешь и с кем хочешь — вот главная выплата богатства.',
            en: "The highest dividend money pays is control over your time. Doing what you want, when you want, with whom you want — that is wealth's real payout.",
          },
        },
        {
          id: 'psychology-of-money-2-5',
          contentSource: 'ai',
          body: {
            uz: 'Siz mashinangiz bilan taassurot qoldirmoqchisiz, lekin odamlar mashinani koʻrib, rulda sizni emas, oʻzini tasavvur qiladi. Maqtov uchun xarid — hech narsa bermaydigan soliq.',
            ru: 'Вы хотите впечатлить машиной, но люди, глядя на неё, представляют за рулём не вас, а себя. Покупка ради чужого восхищения — налог, который ничего не покупает.',
            en: 'You want the car to impress people, but when they see it they imagine themselves in the driver’s seat, not you. Buying for admiration is a tax that buys nothing.',
          },
        },
      ],
    },
    {
      id: 'psychology-of-money-3',
      art: 2,
      title: { uz: 'Uzoq oʻyin', ru: 'Долгая игра', en: 'The Long Game' },
      ideas: [
        {
          id: 'psychology-of-money-3-1',
          contentSource: 'admin',
          body: {
            uz: 'Reja rejaga koʻra ketmasligini rejalashtiring. Zaxira — zaiflik emas: xato uchun joy qoldirgan odamgina oʻyinda gʻalabaga yetguncha qola oladi.',
            ru: 'Планируйте, что план пойдёт не по плану. Запас — не слабость: только тот, кто оставил место для ошибки, остаётся в игре до победы.',
            en: 'Plan on the plan not going according to plan. Margin isn’t weakness: only those who leave room for error stay in the game long enough to win.',
          },
        },
        {
          id: 'psychology-of-money-3-2',
          contentSource: 'admin',
          body: {
            uz: 'Natijalarning katta qismini sanoqli hodisalar hal qiladi. Yuz qarordan beshtasi taqdirni belgilaydi — qolganlarida omon qolishning oʻzi kifoya.',
            ru: 'Львиную долю результатов решают немногие события. Из ста решений судьбу определяют пять — в остальных достаточно просто уцелеть.',
            en: 'A handful of events drive most results. Out of a hundred decisions, five will define the outcome — in the rest, simply surviving is enough.',
          },
        },
        {
          id: 'psychology-of-money-3-3',
          contentSource: 'admin',
          body: {
            uz: 'Qogʻozda mukammal strategiya emas, siz amal qila oladigani yutadi. Uzoqqa eng oqilona reja emas, koʻtara oladigan reja olib boradi.',
            ru: 'Выигрывает не идеальная на бумаге стратегия, а та, которой вы способны следовать. Далеко уводит не самый рациональный план, а посильный.',
            en: 'The strategy that wins isn’t the one that’s perfect on paper but the one you can actually stick with. Reasonable and sustainable beats rational and abandoned.',
          },
        },
        {
          id: 'psychology-of-money-3-4',
          contentSource: 'ai',
          body: {
            uz: 'Pessimizm doim dono eshitiladi, optimizm esa soddadillik tuyuladi. Lekin tarix — hal qilingan muammolar tarixi. Uzoq muddatda odatda optimistlar haq chiqadi.',
            ru: 'Пессимизм всегда звучит умно, а оптимизм кажется наивным. Но история — это история решённых проблем. На длинной дистанции обычно правы оптимисты.',
            en: 'Pessimism always sounds smart, and optimism sounds naive. Yet history is a record of problems getting solved. Over the long run, the optimists are usually right.',
          },
        },
        {
          id: 'psychology-of-money-3-5',
          contentSource: 'ai',
          body: {
            uz: 'Jamgʻarish uchun sabab shart emas. Eng qimmat xarajatlar — oldindan koʻrib boʻlmaydiganlari. Maqsadsiz jamgʻarma — nomaʼlum kelajakka qoʻyilgan eng aqlli tikish.',
            ru: 'Для сбережений не нужна причина. Самые дорогие расходы — те, что нельзя предвидеть. Сбережения без цели — самая умная ставка на непредсказуемое будущее.',
            en: 'You don’t need a reason to save. The most expensive events are the ones no one sees coming. Saving without a goal is the smartest bet on an unknowable future.',
          },
        },
      ],
    },
  ],
};
