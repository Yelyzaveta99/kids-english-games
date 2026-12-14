/* =====================================================================
   MovaLand · Програми навчання (дані для екрана «Обери програму навчання»)
   Редагуйте тексти тут. Кожен курс: ready:true — програма заповнена;
   ready:false — плитка показується сірою з позначкою «Скоро».
   ===================================================================== */
window.MOVA_PROGRAMS = {
  school: "MovaLand",
  /* Групи курсів (порядок = порядок на екрані) */
  groups: [
    { name: "Pre-School", courses: [ { id: "pre", label: "Pre-School", ready: false } ] },
    { name: "Little Stars", courses: [ { id: "ls1", label: "1", ready: false }, { id: "ls2", label: "2", ready: false } ] },
    { name: "Super Minds", courses: [ { id: "sm1", label: "1", ready: true }, { id: "sm2", label: "2", ready: false }, { id: "sm3", label: "3", ready: false }, { id: "sm4", label: "4", ready: false } ] },
    { name: "My Disney Stars and Heroes", courses: [ { id: "mdsh1", label: "1", ready: false }, { id: "mdsh2", label: "2", ready: false }, { id: "mdsh3", label: "3", ready: false }, { id: "mdsh4", label: "4", ready: false }, { id: "mdsh5", label: "5", ready: false } ] },
    { name: "Wider World", courses: [ { id: "wws", label: "Starter", ready: false }, { id: "ww1", label: "1", ready: false }, { id: "ww2", label: "2", ready: false } ] }
  ],

  /* Заповнені програми курсів */
  courses: {
    sm1: {
      name: "Super Minds 1",
      publisher: "Cambridge University Press · 2nd edition",
      level: "Рівень Pre-A1 · для молодших школярів",
      about: "Яскравий курс з історіями про команду супергероїв, піснями, фонікою та міні-проєктами. Дитина вчиться говорити, слухати, читати й писати перші речення англійською.",
      units: [
        { n: "Starter", title: "Friends", topic: "Знайомство й привітання, числа 1–10, кольори, алфавіт", grammar: "What's your name? · How old are you? · присвійний 's (Flash's bag)", phonics: "" },
        { n: "1", title: "At school", topic: "Шкільне приладдя; органи чуття (Science)", grammar: "Запитання й короткі відповіді · накази (Imperatives)", phonics: "звук a" },
        { n: "2", title: "Let's play", topic: "Іграшки; геометричні фігури (Maths)", grammar: "What's his / her …? · How old is he / she? · прикметники", phonics: "звук e" },
        { n: "3", title: "Pet show", topic: "Тварини та домашні улюбленці; природа", grammar: "Прийменники in, on, under · I like / I don't like …", phonics: "звук i" },
        { n: "4", title: "Lunchtime", topic: "Їжа; звідки береться їжа (Science)", grammar: "I've got / I haven't got … · Have you got any …?", phonics: "звук o" },
        { n: "5", title: "Free time", topic: "Дні тижня, дозвілля та активності", grammar: "I (watch TV) on (Sundays). · Do you …? Yes, I do. / No, I don't.", phonics: "звук u" },
        { n: "6", title: "The old house", topic: "Дім: кімнати й меблі; житло в різних країнах", grammar: "There's / There are … · Is / Are there …? · How many …?", phonics: "звук h" },
        { n: "7", title: "Get dressed", topic: "Одяг; візерунки (Art and design)", grammar: "Do you like this / these …? · Is he / she …ing? (Present Continuous)", phonics: "звуки sp, st" },
        { n: "8", title: "The robot", topic: "Частини тіла та рухи", grammar: "can / can't (вміння) · Can you …?", phonics: "звук g" },
        { n: "9", title: "At the beach", topic: "Канікули й відпочинок; природні ландшафти", grammar: "Пропозиції (Suggestions) · Where's / Where are …?", phonics: "звуки ee, ea" }
      ]
    }
  },

  /* Курс читання (Reading Course).
     draft:true — на екрані й у файлі показується позначка «Приклад — уточнюється».
     ЦЕ ПРИКЛАД: справжні звуки й теми уроків треба взяти з Reading Course на readyto.net. */
  reading: {
    name: "Reading Course",
    title: "Курс читання",
    draft: true,
    draftLabel: "Приклад — уточнюється",
    about: "Окремий курс, який вчить дитину читати англійською крок за кроком — від звуків до перших речень. Можна поєднувати з будь-якою основною програмою.",
    stages: [
      { title: "Letters & Sounds", topic: "Літери алфавіту та звуки, які вони передають" },
      { title: "Short words", topic: "Злиття звуків у короткі слова (cat, dog, sun)" },
      { title: "Digraphs", topic: "Буквосполучення sh, ch, th" },
      { title: "Long vowels", topic: "Довгі голосні: ee, ai, oa, oo, a_e" },
      { title: "Reading", topic: "Читання речень і коротких текстів" }
    ],
    how: [
      "Пісня або чант для кожного звуку",
      "Слова-картинки на новий звук",
      "Злиття звуків у слова (blending)",
      "Спочатку читаємо слова, потім — речення",
      "Ігри та інтерактивні вправи на платформі"
    ]
  },

  /* Що отримує учень */
  benefits: [
    { icon: "💻", title: "Інтерактивна платформа", text: "Доступ до онлайн-платформи з матеріалами кожного уроку та цікавими інтерактивними домашніми завданнями." },
    { icon: "🤖", title: "Чат-бот школи", text: "Нагадування про урок за 1 годину, нагадування про оплату та новини школи — усе в одному місці." },
    { icon: "📞", title: "Щомісячний звіт про прогрес", text: "Раз на місяць — дзвінок із батьками та звіт: що дитина вже вивчила, що вдається найкраще і як рухаємося далі." }
  ]
};
