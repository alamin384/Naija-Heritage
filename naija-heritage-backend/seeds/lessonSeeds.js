const Lesson = require('../models/Lesson');
const { VAULT_INTERMEDIATE, VAULT_ADVANCED } = require('./lessonVaultData');

/** Core starter vocabulary (lesson 0) */
const CORE = {
  igbo: [
    { word: 'Nnoo', pronunciation: 'N-noo', meaning: 'Welcome', example: 'Nnoo! Ka ị mere?' },
    { word: 'Ezigbo', pronunciation: 'E-zee-gbo', meaning: 'Good / excellent', example: 'Ọ bụ ezigbo mmadụ.' },
    { word: 'Afo', pronunciation: 'A-fo', meaning: 'Month', example: 'Afo nke a dị mma.' },
    { word: 'Ụlọ', pronunciation: 'Oo-lo', meaning: 'House', example: 'Ana m eje ụlọ.' },
    { word: 'Ọkụ', pronunciation: 'Oh-koo', meaning: 'Fire', example: 'Ọkụ a na-ekpo ọkụ.' },
  ],
  hausa: [
    { word: 'Sannu', pronunciation: 'San-noo', meaning: 'Hello / hi', example: 'Sannu! Ina kwana?' },
    { word: 'Lafiya', pronunciation: 'La-fee-ya', meaning: 'Health / wellbeing', example: 'Lafiya lau.' },
    { word: 'Gida', pronunciation: 'Gee-da', meaning: 'House', example: 'Ina gida.' },
    { word: 'Abinci', pronunciation: 'A-bin-chee', meaning: 'Food', example: 'Na ci abinci.' },
    { word: 'Ruwa', pronunciation: 'Roo-wa', meaning: 'Water', example: 'Ruwa na da tsabta.' },
  ],
  yoruba: [
    { word: 'Bawo', pronunciation: 'Ba-wo', meaning: 'Hello', example: 'Bawo ni o se wa?' },
    { word: 'Ope', pronunciation: 'O-peh', meaning: 'Thanks', example: 'Ope fun iranlọwọ rẹ.' },
    { word: 'Ile', pronunciation: 'Ee-leh', meaning: 'House', example: 'Mo n lọ si ile.' },
    { word: 'Ounje', pronunciation: 'Oon-jeh', meaning: 'Food', example: 'Mo jẹ ounje.' },
    { word: 'Omi', pronunciation: 'Oh-mee', meaning: 'Water', example: 'Mo mu omi.' },
  ],
};

/** Extra beginner modules merged into the learner feed (sorted by orderIndex). */
const EXTENSION_MODULES = {
  igbo: [
    {
      orderIndex: 1,
      title: 'Igbo — Greetings & people',
      items: [
        { word: 'Kedu', pronunciation: 'Ke-du', meaning: 'How (are things)?', example: 'Kedu ka ị mere?' },
        { word: 'Nno', pronunciation: 'N-noh', meaning: 'Father (honorific sense in context)', example: 'Nno, daalụ.' },
        { word: 'Nne', pronunciation: 'N-neh', meaning: 'Mother', example: 'Nne mere ezigbo ọrụ.' },
        { word: 'Chineke', pronunciation: 'Chee-neh-keh', meaning: 'God', example: 'Chineke nna gozie gị.' },
        { word: 'Imela', pronunciation: 'Ee-meh-la', meaning: 'Thank you (deep thanks)', example: 'Imela maka nlekọta!' },
        { word: 'Biko', pronunciation: 'Bee-koh', meaning: 'Please', example: 'Biko, kwuo ọzọ.' },
        { word: 'Kachifo', pronunciation: 'Ka-chi-fo', meaning: 'Good night', example: 'Kachifo, kwa ịhụ echi.' },
        { word: 'Ọ ga-adi mma', pronunciation: 'Aw gah AH-dee mma', meaning: 'It will be well', example: 'Ọ ga-adi mma.' },
      ],
    },
    {
      orderIndex: 2,
      title: 'Igbo — Market & everyday',
      items: [
        { word: 'Ego', pronunciation: 'Eh-go', meaning: 'Money', example: 'Ọnwụ ego adịghị egwu.' },
        { word: 'Ahịa', pronunciation: 'A-hee-ya', meaning: 'Market', example: 'Lee ihe na ahịa.' },
        { word: 'Nkịta', pronunciation: 'In-kee-tah', meaning: 'Dog', example: 'Nkịta ọ bụ ọrụ ọzọ.' },
        { word: 'Anụ', pronunciation: 'Ah-noo', meaning: 'Meat', example: 'Anụ sitere n\'ehi mere ka ọ dị ọcha.' },
        { word: 'Mmiri', pronunciation: 'M-mee-ree', meaning: 'Water / liquid', example: 'Miri dị ọcha.' },
        { word: 'Ọnwụ', pronunciation: 'Oon-whoo', meaning: 'Death (solemn)', example: 'Ọnwụ ọ bụ isi njedebe.' },
        { word: 'Ọgwụ', pronunciation: 'Oh-gwoo', meaning: 'Medicine', example: 'Were ọgwụ a ka ọ dị ọcha.' },
        { word: 'Ọbara', pronunciation: 'Oh-bah-ra', meaning: 'Blood', example: 'Ọbara ọ bụ ndụ.' },
      ],
    },
  ],
  hausa: [
    {
      orderIndex: 1,
      title: 'Hausa — Greetings & respect',
      items: [
        { word: 'Sannu da zuwa', pronunciation: 'San-noo dah zoo-wah', meaning: 'Welcome (you have come well)', example: 'Sannu da zuwa gida!' },
        { word: 'Yaya kake', pronunciation: 'Ya-ya kah-keh', meaning: 'How are you (to male)?', example: 'Yaya kake? Lafiya lau.' },
        { word: 'Yaya kinki', pronunciation: 'Ya-ya keen-kee', meaning: 'How are you (to female)?', example: 'Yaya kinki dai?' },
        { word: 'Na gode', pronunciation: 'Nah go-deh', meaning: 'Thank you', example: 'Na gode sosai.' },
        { word: 'Allah ya kiyaye', pronunciation: 'Al-la ya kee-ya-yeh', meaning: 'May God protect (parting goodwill)', example: 'Allah ya kiyaye.' },
        { word: 'Ku zo lafiya', pronunciation: 'Koo zoh lah-fee-ya', meaning: 'Come in peace', example: 'Ku zo lafiya, zauna.' },
        { word: 'Ji ma ma', pronunciation: 'Jee ma ma', meaning: 'Listen attentively', example: 'Ji ma ma mana.' },
      ],
    },
    {
      orderIndex: 2,
      title: 'Hausa — Home & errands',
      items: [
        { word: 'Tashi', pronunciation: 'Tah-shee', meaning: 'To rise / depart (safe journey)', example: 'Yi tashi lafiya.' },
        { word: 'Kwano', pronunciation: 'Kwah-noh', meaning: 'Basket / bowl', example: 'Saka kayan cikin kwano.' },
        { word: 'Mota', pronunciation: 'Moh-tah', meaning: 'Car', example: 'Mota ta tsaya a gefe.' },
        { word: 'Kasuwa', pronunciation: 'Kah-soo-wah', meaning: 'Market', example: 'Zan tafi kasuwa gobe.' },
        { word: 'Mallam', pronunciation: 'Mal-lam', meaning: 'Teacher / learned person', example: 'Malam ya koya mini.' },
        { word: 'Yaro', pronunciation: 'Ya-roh', meaning: 'Boy / young person', example: 'Yaro ya zo da safe.' },
        { word: 'Mace', pronunciation: 'Mah-cheh', meaning: 'Woman', example: 'Mace dai ta ba da yarda.' },
        { word: 'Salla', pronunciation: 'Sal-la', meaning: 'Prayer', example: 'Lokacin salla yana gabatowa.' },
      ],
    },
  ],
  yoruba: [
    {
      orderIndex: 1,
      title: 'Yoruba — Respect & greetings',
      items: [
        { word: 'Ẹ kú àárọ̀', pronunciation: 'Eh koo ah-oh-ro', meaning: 'Good morning (respect)', example: 'Ẹ kú àárọ̀, ṣe àláfíà?' },
        { word: 'Ẹ kú ìrọ̀lẹ́', pronunciation: 'Eh koo ee-ro-leh', meaning: 'Good evening', example: 'Ẹ kú ìrọ̀lẹ́, ẹ bọ̀ wọlé.' },
        { word: 'Ẹ sé', pronunciation: 'Eh sheh', meaning: 'Greeting to elder (contextual)', example: 'Ẹ sé, ma binu si mi.' },
        { word: 'Ọṣé', pronunciation: 'Oh-sheh', meaning: 'Thanks', example: 'Ọṣé pupọ.' },
        { word: 'Ẹ ṣeun', pronunciation: 'Eh sheh-oon', meaning: 'Thank you (often to elder)', example: 'Ẹ ṣeun fun iranlọwọ.' },
        { word: 'Bí ọjọ́ ọ́ bá à', pronunciation: 'Bee oh-joh aw bah ah', meaning: 'If rain falls / proverb frame', example: 'Bí ọjọ́ bá à, ọ̀ràn ń dínkù.' },
        { word: 'Ẹ̀mí', pronunciation: 'Eh-mee', meaning: 'Spirit / life-breath', example: 'Ẹ̀mí ni ó ń fún wa ní agbára.' },
      ],
    },
    {
      orderIndex: 2,
      title: 'Yoruba — Market & chores',
      items: [
        { word: 'Òjà', pronunciation: 'Oh-jah', meaning: 'Market', example: 'Mo lọ òjà láàárọ̀.' },
        { word: 'Owó', pronunciation: 'Oh-whoh', meaning: 'Money', example: 'Owó ń la kiri.' },
        { word: 'Iná', pronunciation: 'Ee-nah', meaning: 'Fire', example: 'Ó máa ṣe àkíyèsí iná.' },
        { word: 'Ìjà', pronunciation: 'Ee-jah', meaning: 'Fight / dispute', example: 'A fi ògbọn dópin ìjà.' },
        { word: 'Ìṣẹ̀', pronunciation: 'Ee-she', meaning: 'Farm / farmland', example: 'Aláìmọ̀ ń rìn ni íṣẹ́ àgbẹ̀.' },
        { word: 'Ìrìn-àjo', pronunciation: 'Ee-reen ah-joh', meaning: 'Journey', example: 'Ìrìn-àjó rẹ̀ kùrú sí i.' },
        { word: 'Tọọ́ọ̀', pronunciation: 'Toh-ro', meaning: 'Exactly / rightly', example: 'Ó sọ ọ̀rọ̀ tọọ́ọ̀.' },
        { word: 'Ilé', pronunciation: 'Ee-leh', meaning: 'House (again, common noun)', example: 'Ilé tútù dùn dídùn.' },
      ],
    },
  ],
};

async function seedBeginnerLessons() {
  for (const tribe of Object.keys(CORE)) {
    const countStarter = await Lesson.countDocuments({
      tribe,
      level: 'beginner',
      source: 'static',
      orderIndex: 0,
    });
    if (countStarter === 0) {
      await Lesson.create({
        tribe,
        level: 'beginner',
        orderIndex: 0,
        title: `${tribe.charAt(0).toUpperCase() + tribe.slice(1)} — Starter words`,
        items: CORE[tribe],
        source: 'static',
      });
    }

    const extra = EXTENSION_MODULES[tribe] || [];
    for (const mod of extra) {
      const exists = await Lesson.findOne({
        tribe,
        level: 'beginner',
        source: 'static',
        orderIndex: mod.orderIndex,
      });
      if (exists) continue;
      await Lesson.create({
        tribe,
        level: 'beginner',
        orderIndex: mod.orderIndex,
        title: mod.title,
        items: mod.items,
        source: 'static',
      });
    }
  }
}

/**
 * Large static pools for intermediate/advanced — used when AI is down; client rotates subsets daily.
 */
async function seedVaultLevels() {
  const levels = [
    { level: 'intermediate', packs: VAULT_INTERMEDIATE },
    { level: 'advanced', packs: VAULT_ADVANCED },
  ];

  for (const { level, packs } of levels) {
    for (const tribe of Object.keys(packs)) {
      const modules = packs[tribe] || [];
      for (const mod of modules) {
        const exists = await Lesson.findOne({
          tribe,
          level,
          source: 'static',
          orderIndex: mod.orderIndex,
        });
        if (exists) continue;
        await Lesson.create({
          tribe,
          level,
          orderIndex: mod.orderIndex,
          title: mod.title,
          items: mod.items,
          source: 'static',
        });
      }
    }
  }
}

async function seedAllStaticLessons() {
  await seedBeginnerLessons();
  await seedVaultLevels();
}

module.exports = { seedBeginnerLessons, seedVaultLevels, seedAllStaticLessons };
