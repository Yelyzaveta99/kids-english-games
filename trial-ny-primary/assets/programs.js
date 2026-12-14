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
      publisher: "Cambridge University Press",
      edition: "2nd edition",
      level: "Рівень Pre-A1",
      badge: "Cambridge", /* коротка позначка на плитці курсу */
      about: "Яскравий курс від Cambridge University Press з історіями про команду супергероїв, піснями та фонікою. Дитина вчиться говорити, слухати, читати й писати перші речення англійською.",
      units: [
        { n: "Starter", title: "Friends", topic: "Знайомство й привітання, числа 1–10, кольори, алфавіт", grammar: "What's your name? · How old are you? · присвійний 's (Flash's bag)" },
        { n: "1", title: "At school", topic: "Шкільне приладдя", grammar: "Запитання й короткі відповіді · накази (Imperatives)" },
        { n: "2", title: "Let's play", topic: "Іграшки", grammar: "What's his / her …? · How old is he / she? · прикметники" },
        { n: "3", title: "Pet show", topic: "Тварини та домашні улюбленці", grammar: "Прийменники in, on, under · I like / I don't like …" },
        { n: "4", title: "Lunchtime", topic: "Їжа", grammar: "I've got / I haven't got … · Have you got any …?" },
        { n: "5", title: "Free time", topic: "Дні тижня, дозвілля та активності", grammar: "I (watch TV) on (Sundays). · Do you …? Yes, I do. / No, I don't." },
        { n: "6", title: "The old house", topic: "Дім: кімнати й меблі", grammar: "There's / There are … · Is / Are there …? · How many …?" },
        { n: "7", title: "Get dressed", topic: "Одяг", grammar: "Do you like this / these …? · Is he / she …ing? (Present Continuous)" },
        { n: "8", title: "The robot", topic: "Частини тіла та рухи", grammar: "can / can't (вміння) · Can you …?" },
        { n: "9", title: "At the beach", topic: "Канікули й відпочинок", grammar: "Пропозиції (Suggestions) · Where's / Where are …?" }
      ]
    }
  },

  /* Курс читання (Reading Course).
     Етапи нижче — приклад, який Єлизавета схвалила («курс читання, в принципі, добре»). */
  reading: {
    name: "Reading Course",
    title: "Курс читання",
    draft: false,
    about: "Окремий курс, який поєднується з основною програмою: допомагає дитині навчитися читати англійською крок за кроком або покращити навички читання.",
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

  /* Що отримує учень — на екрані уроку (лише ці 3 пункти) */
  benefits: [
    { icon: "💻", title: "Інтерактивна платформа", text: "Інтерактивна платформа з матеріалами уроків і домашніми завданнями." },
    { icon: "🔔", title: "Нагадування про уроки", text: "Нагадування про уроки приходять у чат-бот школи." },
    { icon: "📈", title: "Щомісячний звіт про прогрес", text: "5 числа кожного місяця в чат-бот приходить звіт про навчання дитини за попередній місяць." }
  ],

  /* «Що отримує учень» — ТІЛЬКИ у файлі програми для батьків (PDF / PNG).
     Групи карток: title — назва групи, icon — значок, items — короткі рядки. */
  benefitsDoc: {
    title: "Що отримує учень",
    intro: "Разом із програмою навчання батьки отримують усю інформацію про школу та зручний супровід навчання.",
    cards: [
      { icon: "💻", title: "Інтерактивна платформа", items: [
        "Купувати книжки не потрібно: ми забезпечуємо всіма матеріалами.",
        "Доступ до інтерактивної платформи з підручниками, яскравими розробками, іграми, картинками, піснями тощо." ] },
      { icon: "📊", title: "Прозорість навчання", highlight: true, items: [
        "Батьки отримують щомісячний звіт про прогрес: він складається з нотаток після кожного уроку і 5 числа автоматично приходить у бот." ] },
      { icon: "👤", title: "Особиста сторінка учня", items: [
        "Розклад уроків і посилання на урок завжди під рукою.",
        "Перенесення уроку самостійно в пару кліків: видно вільний час." ] },
      { icon: "🔔", title: "Нагадування (у чат-боті)", items: [
        "За годину до уроку — з посиланням на заняття.",
        "Нагадування про оплату.",
        "Сповіщення, якщо дитина не підключилася до уроку." ] },
      { icon: "💬", title: "Зв'язок зі школою", items: [
        "Аліна — ШІ-помічник школи, завжди на зв'язку в Telegram та Instagram / Messenger: перенесення уроків, запис на додаткові заняття, відповіді на питання.",
        "Складні питання передаються менеджеру." ] },
      { icon: "🎁", title: "Вигода", items: [
        "−10% за другу дитину.",
        "−10% за кожного активного запрошеного друга, поки він навчається.",
        "Разом — максимум до 30%." ] }
    ]
  }
};

