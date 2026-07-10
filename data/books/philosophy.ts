import type { Book } from '@/data/cards';

export const philosophyBook: Book = {
  id: 'meditations',
  topic: 'philosophy',
  title: { uz: 'Tafakkurlar', ru: 'Размышления', en: 'Meditations' },
  author: { uz: 'Mark Avreliy', ru: 'Марк Аврелий', en: 'Marcus Aurelius' },
  medium: 'book',
  description: {
    uz: 'Rim imperatorining oʻziga yozgan kundaligi. Ikki ming yildan beri odamlarga xotirjamlik, sabr va burchni oʻrgatib kelayotgan kitob.',
    ru: 'Дневник римского императора, писавшийся для себя. Книга, уже две тысячи лет учащая спокойствию, терпению и долгу.',
    en: "A Roman emperor's private journal to himself. For two thousand years it has taught calm, patience, and duty.",
  },
  chapters: [
    {
      id: 'meditations-1',
      art: 0,
      title: { uz: 'Ichki qalʼa', ru: 'Внутренняя крепость', en: 'The Inner Citadel' },
      ideas: [
        {
          id: 'meditations-1-1',
          contentSource: 'admin',
          body: {
            uz: 'Hodisalar ustidan emas, faqat oʻz fikrlaringiz ustidan hukmingiz bor. Buni anglagan odam kuch topadi: toʻsiqning oʻzi xarakterni quradigan xomashyoga aylanadi.',
            ru: 'Вы властны над своим разумом, а не над событиями. Осознайте это — и найдёте силу: само препятствие станет материалом, из которого строится характер.',
            en: 'You have power over your mind, not over events. Realize this, and you will find strength: the obstacle itself becomes the raw material your character is built from.',
          },
        },
        {
          id: 'meditations-1-2',
          contentSource: 'admin',
          body: {
            uz: 'Yoʻlga toʻsiq boʻlgan narsa yoʻlning oʻziga aylanadi. Olov oʻziga tashlangan narsadan kuchayganidek, irodali aql har toʻsiqni oʻsish materialiga aylantiradi.',
            ru: 'Препятствие на пути становится самим путём. Как огонь разгорается от того, что в него бросили, так волевой разум обращает любую преграду в материал для роста.',
            en: 'What stands in the way becomes the way. As a fire grows from whatever is thrown into it, a determined mind turns every obstacle into material for growth.',
          },
        },
        {
          id: 'meditations-1-3',
          contentSource: 'admin',
          body: {
            uz: 'Oʻtmish endi yoʻq, kelajak hali sizniki emas. Inson faqat hozirgi lahzada yashaydi — va faqat shu lahzani yoʻqotishi mumkin. Bugunni toʻliq yashang.',
            ru: 'Прошлого уже нет, будущее вам ещё не принадлежит. Человек живёт только в настоящем мгновении — и только его может потерять. Проживайте сегодня полностью.',
            en: 'The past is gone and the future is not yet yours. A person lives only in the present moment — and only that moment can be lost. Live today completely.',
          },
        },
        {
          id: 'meditations-1-4',
          contentSource: 'admin',
          body: {
            uz: 'Odamlar togʻu dengizdan orom izlaydi. Holbuki eng tinch chekinish joyi — oʻz qalbingiz. Istalgan payt oʻzingizga qaytib, tartibga tushishingiz mumkin.',
            ru: 'Люди ищут покоя в горах и у моря. Между тем самое тихое убежище — собственная душа. В любой миг можно вернуться в себя и прийти в порядок.',
            en: 'People seek retreats in mountains and by the sea. Yet the quietest refuge is your own soul. At any moment you can withdraw into yourself and restore order.',
          },
        },
        {
          id: 'meditations-1-5',
          contentSource: 'admin',
          body: {
            uz: 'Bizni narsalar emas, ular haqidagi hukmlarimiz bezovta qiladi. Hukmni oʻzgartirish qoʻlingizda — demak, xotirjamlik ham qoʻlingizda.',
            ru: 'Нас тревожат не вещи, а наши суждения о них. Изменить суждение в вашей власти — значит, в вашей власти и спокойствие.',
            en: 'It is not things that disturb us but our judgments about them. The judgment is yours to change — which means the calm is yours to keep.',
          },
        },
      ],
    },
    {
      id: 'meditations-2',
      art: 1,
      title: { uz: 'Odamlar orasida', ru: 'Среди людей', en: 'Living with Others' },
      ideas: [
        {
          id: 'meditations-2-1',
          contentSource: 'admin',
          body: {
            uz: 'Tongda oʻzingizga ayting: bugun qoʻpol, noshukr, hasadgoʻy odamlarni uchratasiz. Ular yomonlikni bilmasdan qiladi. Sizning ishingiz — ularga oʻxshab qolmaslik.',
            ru: 'Утром скажите себе: сегодня встретятся грубые, неблагодарные, завистливые. Они творят дурное по незнанию. Ваше дело — не уподобиться им.',
            en: 'Tell yourself at dawn: today I will meet the rude, the ungrateful, the envious. They do wrong without knowing it. Your task is simply not to become like them.',
          },
        },
        {
          id: 'meditations-2-2',
          contentSource: 'admin',
          body: {
            uz: 'Eng yaxshi qasos — xafa qilganga oʻxshamaslik. Yomonlikka yomonlik bilan javob bergan odam ikkinchi yomonlikni oʻziga qiladi.',
            ru: 'Лучшая месть — не быть похожим на своего обидчика. Отвечая злом на зло, человек второе зло причиняет уже себе.',
            en: 'The best revenge is to be unlike the one who did the harm. Answering wrong with wrong, you inflict the second wrong on yourself.',
          },
        },
        {
          id: 'meditations-2-3',
          contentSource: 'admin',
          body: {
            uz: 'Biz hamkorlik uchun yaratilganmiz — oyoqlar, qoʻllar, koʻz qovoqlari kabi. Bir-biriga qarshi ishlash tabiatga zid; gina saqlash ham qarshilikning bir turi.',
            ru: 'Мы созданы для взаимодействия, как ноги, руки, веки. Действовать друг против друга — противно природе; и затаённая обида — тоже противодействие.',
            en: 'We are made for cooperation, like feet, like hands, like eyelids. To work against one another is contrary to nature — and resentment is a way of working against.',
          },
        },
        {
          id: 'meditations-2-4',
          contentSource: 'ai',
          body: {
            uz: 'Gʻazabning oqibatlari uni keltirib chiqargan sabablardan ogʻirroq boʻladi. Achchiqlanishdan oldin soʻrang: bu narsa chindan gʻazabimga arziydimi?',
            ru: 'Последствия гнева всегда тяжелее его причин. Прежде чем вспылить, спросите себя: стоит ли это моего гнева?',
            en: 'The consequences of anger are heavier than its causes. Before you flare up, ask yourself: is this actually worth my anger?',
          },
        },
        {
          id: 'meditations-2-5',
          contentSource: 'admin',
          body: {
            uz: 'Samimiy mehr yengilmasdir. Riyosiz, taʼnasiz mehr eng qattiq odamni ham qurolsizlantiradi. Kuch nasihatda emas, namunada.',
            ru: 'Искренняя доброта непобедима. Без притворства и упрёка она обезоруживает даже самого чёрствого. Сила не в поучении, а в примере.',
            en: 'Genuine kindness is invincible. Without pretense or lecture, it disarms even the hardest person. The power is in the example, not the sermon.',
          },
        },
      ],
    },
    {
      id: 'meditations-3',
      art: 2,
      title: { uz: 'Oʻtkinchilik va maqsad', ru: 'Быстротечность и цель', en: 'Impermanence and Purpose' },
      ideas: [
        {
          id: 'meditations-3-1',
          contentSource: 'admin',
          body: {
            uz: 'Hoziroq hayotdan ketishingiz mumkin edi — shu oʻy har bir ishingiz, soʻzingiz va fikringizni belgilasin. Oʻlim yodda boʻlsa, mayda narsaga vaqt qolmaydi.',
            ru: 'Ты мог бы уйти из жизни прямо сейчас — пусть эта мысль определяет каждое дело, слово и помысел. Помня о смерти, не тратишь время на мелкое.',
            en: 'You could leave life right now — let that thought shape what you do, say, and think. With death in mind, there is no time left for the trivial.',
          },
        },
        {
          id: 'meditations-3-2',
          contentSource: 'admin',
          body: {
            uz: 'Shon-shuhrat ham unutiladi: eslaydiganlar ham, eslanadiganlar ham oʻtkinchi. Nomingiz ustida emas, xarakteringiz ustida ishlang.',
            ru: 'Слава тоже забывается: смертны и те, кто помнит, и те, кого помнят. Работайте над характером, а не над именем.',
            en: 'Even fame is forgotten: those who remember are as mortal as the remembered. Work on your character, not on your name.',
          },
        },
        {
          id: 'meditations-3-3',
          contentSource: 'admin',
          body: {
            uz: 'Qiladigan va aytadigan ishlarimizning koʻpi shart emas. «Bu zarurmi?» deb soʻrashni odat qiling — kamroq, lekin yaxshiroq qiling, xotirjamlik oʻzi keladi.',
            ru: 'Большинство наших дел и слов не необходимы. Возьмите в привычку спрашивать: «Это нужно?» Делайте меньше, но лучше — и придёт спокойствие.',
            en: "Most of what we do and say is not necessary. Make a habit of asking, 'Is this essential?' Do less, better — and tranquility follows.",
          },
        },
        {
          id: 'meditations-3-4',
          contentSource: 'admin',
          body: {
            uz: 'Tongda turish ogʻir kelsa, oʻzingizga ayting: men inson ishini qilish uchun uygʻonyapman. Chumoli ham, asalari ham oʻz ishi bilan band — inson oʻzinikidan bosh tortadimi?',
            ru: 'Когда тяжело вставать, скажите себе: я просыпаюсь, чтобы делать дело человека. Муравей и пчела заняты своим — неужели человек откажется от своего?',
            en: 'When rising is hard, say: I am waking to do the work of a human being. The ant and the bee are busy with their tasks — will a person refuse theirs?',
          },
        },
        {
          id: 'meditations-3-5',
          contentSource: 'ai',
          body: {
            uz: 'Xarakter komilligi — har kunni soʻnggi kundek yashash: shoshmasdan, loqaydliksiz, riyosiz. Buyuk hayot alohida buyuk kunlardan emas, ana shunday kunlardan yigʻiladi.',
            ru: 'Совершенство характера — прожить каждый день как последний: без спешки, без равнодушия, без притворства. Великая жизнь складывается из таких дней.',
            en: 'Perfection of character is to live each day as if it were your last — without haste, without apathy, without pretense. A great life is assembled from such days.',
          },
        },
      ],
    },
  ],
};
