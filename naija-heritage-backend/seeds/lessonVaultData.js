/**
 * Static “Heritage Vault” decks for intermediate + advanced — used when AI is unavailable,
 * rotated client-side into a smaller daily subset for freshness.
 */

const VAULT_INTERMEDIATE = {
  igbo: [
    {
      orderIndex: 0,
      title: 'Igbo — Casual conversation',
      items: [
        { sentence: 'Kedu ka ị mere?', pronunciation: 'KEH-doo kah ee MEH-reh', meaning: 'How are you?', example: 'A common greeting check-in.' },
        { sentence: 'Anọ m anọ.', pronunciation: 'AH-naw mm AH-naw', meaning: 'I am fine (wellbeing).', example: 'Brief reply.' },
        { sentence: 'Biko wee bịa.', pronunciation: 'BEE-koh weh BEE-ah', meaning: 'Please come (polite).', example: 'Inviting someone in.' },
        { sentence: 'Ọ bụ ezigbo ụbọchị.', pronunciation: 'Aw boo eh-ZEE-gboh oo-BOH-chee', meaning: 'It is a good day.', example: 'Small talk opener.' },
        { sentence: 'Achọrọ m ịkọri gị okwu.', pronunciation: 'Ah-CHAW-roh mm ee-KAW-ree gee OK-woo', meaning: 'I want to hear your story.', example: 'Building rapport.' },
        { sentence: 'Ka anyị jee n\'ihu.', pronunciation: 'Kah ah-nee JEH nee-HOO', meaning: 'Let us move forward.', example: 'Encouraging next step.' },
        { sentence: 'Zitere m ozi.', pronunciation: 'ZEE-teh-reh mm OH-zee', meaning: 'Send me a message.', example: 'Staying in touch.' },
      ],
    },
    {
      orderIndex: 1,
      title: 'Igbo — Market & money',
      items: [
        { sentence: 'Ego ole ka ọ dị?', pronunciation: 'EH-go OH-leh kah aw DEE', meaning: 'How much does it cost?', example: 'At a stall.' },
        { sentence: 'Nye m ibu nke a.', pronunciation: 'N-yeh mm EE-boo nkeh ah', meaning: 'Give me this bundle.', example: 'Buying produce.' },
        { sentence: 'Ahịa a dị arọ.', pronunciation: 'A-HEE-yah ah dee AH-raw', meaning: 'This market is far.', example: 'Explaining distance.' },
        { sentence: 'Azụ m na ntakịrị.', pronunciation: 'AH-zoo mm nah n-tah-KEE-ree', meaning: 'I sell in small bits.', example: 'Vendor phrase.' },
        { sentence: 'Gbata n\'anya nke ọma.', pronunciation: 'GBAH-tah NAHN-ya nkeh AW-ma', meaning: 'Look carefully / choose well.', example: 'Friendly advice.' },
        { sentence: 'M ga-alaghachi echi.', pronunciation: 'Mm gah-ah-LAH-gah-chee EH-chee', meaning: 'I will return tomorrow.', example: 'Promise to come back.' },
      ],
    },
    {
      orderIndex: 2,
      title: 'Igbo — Family & home',
      items: [
        { sentence: 'Nne na nna nọ n\'ụlọ.', pronunciation: 'Nneh nah n-nah naw NOO-lo', meaning: 'Mother and father are home.', example: 'Describing presence.' },
        { sentence: 'Nwa m na-agụ akwụkwọ.', pronunciation: 'Nwah mm nah-ah-GOO ah-KWOO-kwoh', meaning: 'My child is studying.', example: 'Proud parent line.' },
        { sentence: 'Anyị na-eme nri abalị.', pronunciation: 'Ah-nee nah-eh-MEH nree ah-BAH-lee', meaning: 'We are making dinner.', example: 'Household chat.' },
        { sentence: 'Kpọtụrụ m mgbe ị bịakwutere.', pronunciation: 'Kpaw-TOO-roo mm MGBEH ee bee-yah-KWOO-teh-reh', meaning: 'Call me when you arrive.', example: 'Care message.' },
        { sentence: 'Ụlọ anyị dị ọcha.', pronunciation: 'OO-loh ah-nee dee OH-chah', meaning: 'Our house is clean.', example: 'Simple description.' },
        { sentence: 'Ihe ndị a bụ nke anyị.', pronunciation: 'EE-heh N-dee ah boo nkeh ah-nee', meaning: 'These things are ours.', example: 'Boundaries / sharing.' },
      ],
    },
    {
      orderIndex: 3,
      title: 'Igbo — Travel & time',
      items: [
        { sentence: 'Ọsọ ọsọ ka m na-abịa.', pronunciation: 'AW-saw AW-saw kah mm nah-ah-BEE-ah', meaning: 'I am coming quickly.', example: 'Running late text.' },
        { sentence: 'Ụgbọ ala agbaala.', pronunciation: 'OO-gbaw ah-LAH ah-GBAH-lah', meaning: 'The train has left.', example: 'Explaining missed trip.' },
        { sentence: 'Achọrọ m ịhụ ụzọ dị mma.', pronunciation: 'Ah-CHAW-roh mm ee-HOO oo-ZAW dee mmah', meaning: 'I want to see a good road / clear way.', example: 'Wishing safe travel.' },
        { sentence: 'Elekere ole ka ọ dị?', pronunciation: 'EH-leh-keh-reh OH-leh kah aw DEE', meaning: 'What time is it?', example: 'Scheduling.' },
        { sentence: 'Anyị ga-ebido n\'oge a.', pronunciation: 'Ah-nee gah-eh-BEE-doh NOH-geh ah', meaning: 'We will start at this time.', example: 'Planning meetups.' },
        { sentence: 'Ọdịghị mma ị guo abalị ebe a.', pronunciation: 'Aw-DEE-gee mmah ee GWAW ah-BAH-lee EH-beh ah', meaning: 'It is not good to sleep here overnight.', example: 'Safety caution.' },
      ],
    },
    {
      orderIndex: 4,
      title: 'Igbo — Health & care',
      items: [
        { sentence: 'Ahụ adịghị m mma taa.', pronunciation: 'AH-hoo ah-DEE-gee mm mmah tah', meaning: 'My body is not well today.', example: 'Feeling unwell.' },
        { sentence: 'Ị gaghị echekwa onwe gị.', pronunciation: 'Ee GAH-gee eh-CHEH-kwah OWN-weh gee', meaning: 'You should also care for yourself.', example: 'Gentle reminder.' },
        { sentence: 'Ịṅụ mmiri zuru ezu.', pronunciation: 'Ee-noo M-mee-ree ZOO-roo eh-ZOO', meaning: 'Drink enough water.', example: 'Wellness tip.' },
        { sentence: 'Ka anyị gaa hụ dọkịta.', pronunciation: 'Kah ah-nee gah hoo DOH-kee-tah', meaning: 'Let us go see the doctor.', example: 'Offering help.' },
        { sentence: 'Obi dị m ụtọ na ị dị mma.', pronunciation: 'OH-bee dee mm oo-TOH nah ee dee mmah', meaning: 'I am happy you are well.', example: 'Supportive line.' },
      ],
    },
    {
      orderIndex: 5,
      title: 'Igbo — Work & study',
      items: [
        { sentence: 'Ana m arụ ọrụ taa.', pronunciation: 'AH-nah mm ah-ROO AW-roo tah', meaning: 'I am working today.', example: 'Status update.' },
        { sentence: 'Ọrụ a siri ike.', pronunciation: 'AW-roo ah SEE-ree ee-KEH', meaning: 'This work is hard.', example: 'Honest chat.' },
        { sentence: 'Achọrọ m inye aka.', pronunciation: 'Ah-CHAW-roh mm IN-yeh AH-kah', meaning: 'I want to help (give hand).', example: 'Offering support.' },
        { sentence: 'Anyị kwesịrị imezi ihe a.', pronunciation: 'Ah-nee KWEH-see-ree ee-MEH-zee ee-heh ah', meaning: 'We ought to fix this matter.', example: 'Problem solving.' },
        { sentence: 'Mụta ihe ọhụrụ bu ihe ọma.', pronunciation: 'MOO-tah ee-heh aw-HOO-roo boo ee-heh AW-mah', meaning: 'Learning new things is good.', example: 'Study motivation.' },
      ],
    },
  ],
  hausa: [
    {
      orderIndex: 0,
      title: 'Hausa — Daily chat',
      items: [
        { sentence: 'Yaya lafiya?', pronunciation: 'YA-ya lah-FEE-ya', meaning: 'How is health / how are things?', example: 'Very common check-in.' },
        { sentence: 'Lafiya lau, godiya.', pronunciation: 'lah-FEE-ya low, go-DEE-ya', meaning: 'Fine, thanks (to God).', example: 'Polite reply.' },
        { sentence: 'Ina son mu zama lafiya.', pronunciation: 'EE-nah sohn moo ZAH-mah lah-FEE-ya', meaning: 'I want us to be at peace.', example: 'Reconciliation tone.' },
        { sentence: 'Ku zauna lafiya.', pronunciation: 'koo ZAH-oo-nah lah-FEE-ya', meaning: 'Stay well / rest in peace (contextual).', example: 'Warm parting.' },
        { sentence: 'Allah ya ba da sa\'a.', pronunciation: 'al-LAH ya bah dah sah-ah', meaning: 'May God grant opportunity / time.', example: 'Goodwill.' },
        { sentence: 'Mu rika taimakon juna.', pronunciation: 'moo REE-kah tie-MAH-kohn JOO-nah', meaning: 'Let us keep helping each other.', example: 'Community spirit.' },
      ],
    },
    {
      orderIndex: 1,
      title: 'Hausa — Market life',
      items: [
        { sentence: 'Nawa ne wannan?', pronunciation: 'NAH-wah neh WAN-nan', meaning: 'How much is this?', example: 'Shopping.' },
        { sentence: 'Ka rage mini farashi.', pronunciation: 'kah RAH-geh MEE-nee fah-RAH-shee', meaning: 'Reduce the price for me.', example: 'Haggling politely.' },
        { sentence: 'Na sayi kayan gida.', pronunciation: 'nah SAY-ee KAH-yan GEE-dah', meaning: 'I bought household goods.', example: 'Errand recap.' },
        { sentence: 'Kasuwa ta cika yau.', pronunciation: 'kah-SOO-wah tah CHEE-kah yow', meaning: 'The market is full today.', example: 'Busy day comment.' },
        { sentence: 'Ina jiran canji.', pronunciation: 'EE-nah JEE-rahn CHAN-jee', meaning: 'I am waiting for change.', example: 'After payment.' },
        { sentence: 'Wannan yana da kyau.', pronunciation: 'WAN-nan YAH-nah dah kyow', meaning: 'This one is beautiful / good quality.', example: 'Praise goods.' },
      ],
    },
    {
      orderIndex: 2,
      title: 'Hausa — Home & guests',
      items: [
        { sentence: 'Maraba da zuwa gida.', pronunciation: 'mah-RAH-bah dah ZOO-wah GEE-dah', meaning: 'Welcome to the home.', example: 'Hosting.' },
        { sentence: 'Za mu ci abinci tukuna.', pronunciation: 'zah moo chee ah-BEEN-chee too-KOO-nah', meaning: 'We will eat food together now.', example: 'Meal invite.' },
        { sentence: 'Gida yana da tsarki.', pronunciation: 'GEE-dah YAH-nah dah TSAR-kee', meaning: 'The home is clean / pure.', example: 'Compliment.' },
        { sentence: 'Ku shiga cikin gida.', pronunciation: 'koo SHEE-gah CHEE-kin GEE-dah', meaning: 'Enter into the house.', example: 'Welcoming in.' },
        { sentence: 'Yaro da gaskiya yana girma.', pronunciation: 'YAH-roh dah gas-KEE-yah YAH-nah GEER-mah', meaning: 'A truthful child grows well.', example: 'Proverb-style line.' },
      ],
    },
    {
      orderIndex: 3,
      title: 'Hausa — Travel',
      items: [
        { sentence: 'Ina tafiya gobe safe.', pronunciation: 'EE-nah tah-FEE-yah GO-beh SAH-feh', meaning: 'I am traveling tomorrow morning.', example: 'Plans.' },
        { sentence: 'Hanya tana da hadari.', pronunciation: 'HAN-yah TAH-nah dah hah-DAH-ree', meaning: 'The road has danger / be careful.', example: 'Safety note.' },
        { sentence: 'Mu yi tashi lafiya.', pronunciation: 'moo yee TAH-shee lah-FEE-ya', meaning: 'Let us depart in peace.', example: 'Goodbye journey.' },
        { sentence: 'Motar ta yi jinkiri.', pronunciation: 'MOH-tar tah yee jeen-KEE-ree', meaning: 'The car was delayed.', example: 'Explaining lateness.' },
        { sentence: 'Zan dawo ranar gobe.', pronunciation: 'zan DAH-woh rah-NAH-r GO-beh', meaning: 'I will return the day after tomorrow.', example: 'Scheduling return.' },
      ],
    },
    {
      orderIndex: 4,
      title: 'Hausa — Health',
      items: [
        { sentence: 'Kai na yi zafi.', pronunciation: 'kie nah yee ZAH-fee', meaning: 'I have a fever.', example: 'Feeling sick.' },
        { sentence: 'Ki huta kadan.', pronunciation: 'kee HOO-tah KAH-dan', meaning: 'Rest a little.', example: 'Care advice.' },
        { sentence: 'Lafiya ta fi komi.', pronunciation: 'lah-FEE-yah tah fee KOH-mee', meaning: 'Health is above everything.', example: 'Values.' },
        { sentence: 'Ina bukatar magani.', pronunciation: 'EE-nah boo-KAH-tar mah-GAH-nee', meaning: 'I need medicine.', example: 'At pharmacy.' },
      ],
    },
    {
      orderIndex: 5,
      title: 'Hausa — Work',
      items: [
        { sentence: 'Aiki yana da girmamawa.', pronunciation: 'AI-kee YAH-nah dah geer-mah-MAH-wah', meaning: 'Work deserves respect.', example: 'Motivation.' },
        { sentence: 'Mu hada kai mu gama.', pronunciation: 'moo HAH-dah kie moo GAH-mah', meaning: 'Let us unite and finish.', example: 'Teamwork.' },
        { sentence: 'Yau mun yi nasara.', pronunciation: 'yow moon yee nah-SAH-rah', meaning: 'Today we achieved success.', example: 'Celebrating effort.' },
        { sentence: 'Koyo ba ya ƙarewa ba.', pronunciation: 'KOH-yo bah ya k’ah-RREH-wah bah', meaning: 'Learning never truly ends.', example: 'Growth mindset.' },
      ],
    },
  ],
  yoruba: [
    {
      orderIndex: 0,
      title: 'Yoruba — Everyday rapport',
      items: [
        { sentence: 'Ẹ ṣe àláfíà.', pronunciation: 'Eh sheh ah-LAH-fee-yah', meaning: '(Hope you are) at peace.', example: 'Polite greeting frame.' },
        { sentence: 'Mo n ṣe dáadáa.', pronunciation: 'Moh n sheh dah-DAH-ah', meaning: 'I am doing well.', example: 'Checking in.' },
        { sentence: 'Ẹ má bínú sí mi.', pronunciation: 'Eh mah BEE-noo see mee', meaning: 'Don’t be angry with me.', example: 'Soft apology opener.' },
        { sentence: 'Ẹ fi ìfẹ̀ sílẹ̀.', pronunciation: 'Eh fee ee-FEH-see-leh', meaning: 'Let love stay / abide.', example: 'Community tone.' },
        { sentence: 'A máa ń rìn pọ̀.', pronunciation: 'Ah mah n reen paw', meaning: 'We keep walking together.', example: 'Solidarity.' },
        { sentence: 'Ọjọ́ na yọ àtàyọ.', pronunciation: 'Oh-joh nah yoh ah-tah-yoh', meaning: 'The day breaks open (fresh start).', example: 'Symbolic morning line.' },
      ],
    },
    {
      orderIndex: 1,
      title: 'Yoruba — Buying & selling',
      items: [
        { sentence: 'Ẹ gbà ówọ́ mẹ́ta.', pronunciation: 'Eh gbah OH-wo MEH-tah', meaning: 'Collect three (units of money) — illustrative price talk.', example: 'Market chatter.' },
        { sentence: 'Ẹ péye dáadáa.', pronunciation: 'Eh PEH-yeh dah-DAH-ah', meaning: 'Measure it properly.', example: 'Fair dealing.' },
        { sentence: 'Ọjà yìí wúlẹ̀ jù.', pronunciation: 'Oh-joh yee WOON-leh joo', meaning: 'This market is pleasantly busy.', example: 'Crowded market vibe.' },
        { sentence: 'Mo ń ra ọ̀gbẹ̀.', pronunciation: 'Moh n rah AW-gbeh', meaning: 'I am buying vegetables.', example: 'Simple errand phrase.' },
        { sentence: 'Ẹ síwájú òsùwọ̀n.', pronunciation: 'Eh see-WAH-joo oh-SOO-wohn', meaning: 'Move forward on the scale / fair weight.', example: 'Trust talk.' },
      ],
    },
    {
      orderIndex: 2,
      title: 'Yoruba — Home',
      items: [
        { sentence: 'Ilé ń dùn mí.', pronunciation: 'Ee-leh n doon mee', meaning: 'Home feels sweet to me.', example: 'Belonging.' },
        { sentence: 'Ẹ wọlé.', pronunciation: 'Eh WAW-leh', meaning: 'Come inside.', example: 'Welcoming guest.' },
        { sentence: 'A ó jẹun pọ̀.', pronunciation: 'Ah oh jeh-oon paw', meaning: 'We will eat together.', example: 'Shared meal.' },
        { sentence: 'Orí burúkú má ṣe.', pronunciation: 'Oh-ree boo-ROO-koo mah sheh', meaning: 'May bad head not happen (idiom for misfortune).', example: 'Protective wish.' },
        { sentence: 'Ìbàlọpọ̀ ń mú wa nítòsí.', pronunciation: 'Ee-bah-law-poh n moo wah nee-TAW-see', meaning: 'Living together draws us nearer.', example: 'Family/community.' },
      ],
    },
    {
      orderIndex: 3,
      title: 'Yoruba — Travel',
      items: [
        { sentence: 'Mo ń lọ nípa ẹ̀ṣọ́.', pronunciation: 'Moh n loh NEEP-ah EH-shaw', meaning: 'I am traveling with care / precaution.', example: 'Safe mindset.' },
        { sentence: 'Ọ̀nà ń dínkù.', pronunciation: 'Oh-nah n deen-KOO', meaning: 'The path is shortening (progress).', example: 'Encouragement on route.' },
        { sentence: 'Ó kéré jù báyìí.', pronunciation: 'Oh KEH-reh joo BAH-yee', meaning: 'It is closer than this (almost there).', example: 'Comfort on trip.' },
        { sentence: 'Ẹ sójú ìrìnnà.', pronunciation: 'Eh SO-joo ee-reen-nah', meaning: 'Stay alert on the journey.', example: 'Safety.' },
      ],
    },
    {
      orderIndex: 4,
      title: 'Yoruba — Health',
      items: [
        { sentence: 'Ara ń mí lágbára.', pronunciation: 'Ah-rah n mee LAHG-bah-rah', meaning: 'My body feels weak / strained.', example: 'Health check.' },
        { sentence: 'Má ṣe fi ara pamọ́.', pronunciation: 'Mah sheh fee ah-rah pah-MOH', meaning: 'Do not hide/overwork the body recklessly.', example: 'Care for self.' },
        { sentence: 'Ìlera dára ju bọ̀rọ̀nkọ̀ láì.', pronunciation: 'Ee-leh-rah DAH-rah joo bor-ROHN-koh la-EE', meaning: 'Health surpasses careless wealth.', example: 'Wise saying tone.' },
      ],
    },
    {
      orderIndex: 5,
      title: 'Yoruba — Work & skill',
      items: [
        { sentence: 'Iṣẹ́ ń yọ wa lówó láàárọ̀.', pronunciation: 'EE-sheh n yoh wah LAW-oh LAH-oh-ro', meaning: 'Work is lifting us economically (morning effort).', example: 'Labor pride.' },
        { sentence: 'Ọ̀gbọ́n ń kọ́ wa.', pronunciation: 'AW-gbon n kaw wah', meaning: 'Wisdom keeps teaching us.', example: 'Lifelong learning.' },
        { sentence: 'A máa ń ṣe pọ̀ péye.', pronunciation: 'Ah mah n sheh paw PEH-yeh', meaning: 'We always work together thoughtfully.', example: 'Team cohesion.' },
      ],
    },
  ],
};

const VAULT_ADVANCED = {
  igbo: [
    {
      orderIndex: 0,
      title: 'Igbo — Proverbs & worldview',
      items: [
        { proverb: 'Ebe onye bi ka o na-awakọ ya.', pronunciation: 'EH-beh AW-nyeh bee kah oh nah-ah-WAH-kaw yah', meaning: 'Where one lives shapes how they reason.', example: 'Context matters.' },
        { proverb: 'Onye ahụla n\'anya, ọ nweghị isi ọ bụ aka.', pronunciation: 'AW-nyeh ah-HOO-lah NAHN-ya, aw NWEGH-ee EE-see oh boo AH-kah', meaning: '(Rough idiom-frame) careless seeing costs clarity.', example: 'Look twice.' },
        { proverb: 'Nwa na-enweghi nne bụ ọgaranya n\'anya Chineke.', pronunciation: '(soft frame)', meaning: 'A child without a mother relies deeply on Providence.', example: 'Compassion line.' },
        { sentence: 'Okwu ọgbara ọkụ ka ọ dị nkọ.', pronunciation: '(soft frame)', meaning: 'Burnt-talk is usually brief (straight talk remains).', example: 'Formal register flavor.' },
        { sentence: 'Ọ nwere ike ịghọ ihe nwere ọgụgụ.', pronunciation: 'Aw NEH-weh EE-keh ee-GOH ee-heh NEH-weh OH-goo-goo', meaning: 'It can become something with weight / depth.', example: 'Potential.' },
      ],
    },
    {
      orderIndex: 1,
      title: 'Igbo — Oratory shards',
      items: [
        { sentence: 'Anyị nwere ọrụ ime ka uche dịrị anyị ọcha.', pronunciation: '(soft)', meaning: 'We have work to do so judgment stays clear.', example: 'Leadership cadence.' },
        { sentence: 'Nke onye rue, ya raa ya.', pronunciation: 'Nkeh AW-nyeh roo-EH yah rah yah', meaning: '(Proverb-pattern) harvest follows effort.', example: 'Accountability tone.' },
        { sentence: 'Ọ dịmma ka anyị kpọọ okwu ahụ n\'uwe ọma.', pronunciation: '(soft)', meaning: 'It is good we discuss that matter in peace.', example: 'Mediation.' },
        { sentence: 'Ihe na-adịghị mma nwere ọtụtụ ọtụụ.', pronunciation: '(soft)', meaning: 'Things that fail often teach many endings.', example: 'Reflection.' },
      ],
    },
    {
      orderIndex: 2,
      title: 'Igbo — Identity & diaspora framing',
      items: [
        { sentence: 'Ọmenala anyị agaghị ada n\'uwe obi ọma.', pronunciation: '(soft)', meaning: 'Our culture does not expire in goodwill.', example: 'Heritage affirmation.' },
        { sentence: 'Ịmụ asụsụ bụ ịṅụ mmanya ọkụ ọkụ n\'ebe obi.', pronunciation: '(soft)', meaning: 'Learning language is like drinking spiced wine in the heart—warming.', example: 'Poetic analogy.' },
        { sentence: 'Nkọwa onye ọbụla dị mkpa.', pronunciation: '(soft)', meaning: 'Everyone’s narration matters.', example: 'Story stewardship.' },
        { sentence: 'Anyị agaghị ahụ ọnwụ ọdịbendị dị ka ọnwụ ọrụ.', pronunciation: '(soft)', meaning: 'We must not treat identity-loss like ordinary loss.', example: 'Serious care.' },
      ],
    },
    {
      orderIndex: 3,
      title: 'Igbo — Nuanced requests',
      items: [
        { sentence: 'Biko kpachapụ anya n\'okwu a.', pronunciation: '(soft)', meaning: 'Please be precise about this issue.', example: 'Clarity ask.' },
        { sentence: 'Ọ dịkarịa ọma ka anyị gwakọọ ọnụ.', pronunciation: '(soft)', meaning: 'Better we speak softly together.', example: 'Peacebuilding.' },
        { sentence: 'Ọ dị nzọ ụụ ka i zitere m ederede.', pronunciation: '(soft)', meaning: 'Preferable you send me writing (for record).', example: 'Formal follow-up.' },
      ],
    },
    {
      orderIndex: 4,
      title: 'Igbo — Story openings',
      items: [
        { sentence: 'Oge eruru ebe anyị ga-e kwu okwu ọma.', pronunciation: '(soft)', meaning: 'Time has come where we should speak rightly.', example: 'Narrative start.' },
        { sentence: 'Nwere ihe ọzọ nkọwara m ọrụ ọjọ.', pronunciation: '(soft)', meaning: 'Something further taught me hardship.', example: 'Memoir tone.' },
        { sentence: 'Ọ na-abụ ikpeazụ m kwuo okwu dị nkọ.', pronunciation: '(soft)', meaning: 'Lastly I speak briefly.', example: 'Closing remark.' },
      ],
    },
    {
      orderIndex: 5,
      title: 'Igbo — Values',
      items: [
        { sentence: 'Ezi ọrụ nwere ọzọ ọzụ.', pronunciation: '(soft)', meaning: 'Good work carries future yield.', example: 'Patience.' },
        { sentence: 'Nweta ike dị ná ntụkwasị obi.', pronunciation: '(soft)', meaning: 'Gaining strength rests in steadfastness.', example: 'Resilience.' },
        { sentence: 'Ebube ezi omume adịghi e mesị mesị.', pronunciation: '(soft)', meaning: 'Splendor of virtue is not instantaneous.', example: 'Character-building.' },
      ],
    },
  ],
  hausa: [
    {
      orderIndex: 0,
      title: 'Hausa — Proverb frames',
      items: [
        { proverb: 'Gaskiya ta fi gada.', pronunciation: 'gas-KEE-yah tah fee GAH-dah', meaning: 'Truth is stronger than a dam / barrier.', example: 'Moral backbone.' },
        { proverb: 'Idan ka yi hakuri, zaman lafiya yana gabatowa.', pronunciation: '(soft)', meaning: 'If you are patient, peace approaches.', example: 'Counsel.' },
        { proverb: 'Ilimi shi ne haske.', pronunciation: 'ee-LEE-mee shee neh HAS-keh', meaning: 'Knowledge is light.', example: 'Education ethos.' },
        { sentence: 'Zaman lafiya yana buƙatar gwaɓwarmu.', pronunciation: '(soft)', meaning: 'Peace needs our careful tending.', example: 'Community ethic.' },
        { sentence: 'Kada mu bar zuciya ta ɗaukaka bisa wasu.', pronunciation: '(soft)', meaning: 'Let us not allow hearts to lord over others wrongly.', example: 'Humility.' },
      ],
    },
    {
      orderIndex: 1,
      title: 'Hausa — Formal reassurance',
      items: [
        { sentence: 'Mun yi amfani da hankali a wannan yanayi.', pronunciation: '(soft)', meaning: 'We used caution in this situation.', example: 'Measured tone.' },
        { sentence: 'Muna son ci gaba bisa adalci.', pronunciation: '(soft)', meaning: 'We want advancement on justice.', example: 'Principled stance.' },
        { sentence: 'Kasar mu tana alfahari da hadin kai.', pronunciation: '(soft)', meaning: 'Our land prides unity.', example: 'Patriotic light touch.' },
      ],
    },
    {
      orderIndex: 2,
      title: 'Hausa — Heritage voice',
      items: [
        { sentence: 'Al\'adu suna ɗaukar zuriya zuwa gaske.', pronunciation: '(soft)', meaning: 'Customs carry generations seriously.', example: 'Tradition seriousness.' },
        { sentence: 'Koyon yare yana fadada zuciya.', pronunciation: '(soft)', meaning: 'Language learning widens the heart.', example: 'Learning metaphor.' },
        { sentence: 'Lokaci yana alfahari dashi.', pronunciation: '(soft)', meaning: 'Time carries its own boast (season of results).', example: 'Wise patience.' },
      ],
    },
    {
      orderIndex: 3,
      title: 'Hausa — Diplomatic lines',
      items: [
        { sentence: 'Mu rika yi magana a hankali.', pronunciation: '(soft)', meaning: 'Let us speak with measure.', example: 'Debate cooling.' },
        { sentence: 'Rashin fahimta yana kawo rikici.', pronunciation: '(soft)', meaning: 'Misunderstanding brings quarrel.', example: 'Explain gently.' },
        { sentence: 'Sannu a kashe wuta kafin ta yi girma.', pronunciation: '(soft)', meaning: 'Calm extinguishes fire before it grows.', example: 'Conflict prevention.' },
      ],
    },
    {
      orderIndex: 4,
      title: 'Hausa — Urban–rural bridges',
      items: [
        { sentence: 'Birnin yana kira, karkara tana tuna.', pronunciation: '(soft)', meaning: 'City calls while countryside remembers.', example: 'Diaspora frame.' },
        { sentence: 'Tafiye-tafiye na koyar da sabbin hanyoyi.', pronunciation: '(soft)', meaning: 'Repeated travel teaches new paths.', example: 'Migration narrative.' },
      ],
    },
    {
      orderIndex: 5,
      title: 'Hausa — Service',
      items: [
        { sentence: 'Bayarwa ita ce girma.', pronunciation: '(soft)', meaning: 'Giving is greatness.', example: 'Ubuntu-like idea.' },
        { sentence: 'Taimakon marayu yana alfahari a gaban Allah.', pronunciation: '(soft)', meaning: 'Helping orphans is honored before God.', example: 'Values.' },
      ],
    },
  ],
  yoruba: [
    {
      orderIndex: 0,
      title: 'Yoruba — Deep sayings',
      items: [
        { proverb: 'Ọpọlọpọ̀ ọjọ́ ló ń mú kí a mọ ohun tó yẹ kí a ṣe.', pronunciation: '(soft)', meaning: 'Many days teach what ought to be done.', example: 'Patience & wisdom.' },
        { proverb: 'Ìkọkọrò tó dára jù lọ, kò leè parun.', pronunciation: '(soft)', meaning: 'Strong kinship/community bonds do not spoil easily.', example: 'Ubuntu tone.' },
        { proverb: 'Bí ọkàn bá dùn, ara ń yọ.', pronunciation: '(soft)', meaning: 'When the heart is glad, the body lifts.', example: 'Holistic wellness.' },
        { proverb: 'Ìṣẹ̀ṣẹ̀ la fi ń mọ ọ̀rọ̀ ọlọ́gbọ́n.', pronunciation: '(soft)', meaning: 'It is gradually that we grasp the speech of the wise.', example: 'Listening culture.' },
        { proverb: 'Ìjà ilé kò bá ṣe é rí ọ̀rẹ́.', pronunciation: '(soft)', meaning: 'Quarrels at home should not ruin friendship outwardly.', example: 'Discretion.' },
      ],
    },
    {
      orderIndex: 1,
      title: 'Yoruba — Oratory sparks',
      items: [
        { sentence: 'Ọ̀rọ̀ tó ń bò wá láti inú ìtàn wa kò léè gé.', pronunciation: '(soft)', meaning: 'Speech coming from our story cannot be cut short cheaply.', example: 'Honor narrative.' },
        { sentence: 'A kì í fi owó ńà ṣe àpín nǹkan gbogbo.', pronunciation: '(soft)', meaning: 'We do not reckon everything by money.', example: 'Values beyond profit.' },
        { sentence: 'Ọjọ́ ọmọdé ń rí, ń jẹ́ kí ọgbọ́n àgbà ń dènà.', pronunciation: '(soft)', meaning: 'Child’s day helps elder wisdom stretch.', example: 'Inter-generational exchange.' },
      ],
    },
    {
      orderIndex: 2,
      title: 'Yoruba — Cultural ethics',
      items: [
        { sentence: 'Ìrántí àwọn ẹyin-pípadà ń mù wa padà sí ọ̀nà.', pronunciation: '(soft)', meaning: 'Remembering lineage draws us back to the path.', example: 'Ancestors softly.' },
        { sentence: 'Ẹṣọ́ ni kí á fi ń rìn, kì í ṣe èké.', pronunciation: '(soft)', meaning: 'Truth is how we ought to walk, not deception.', example: 'Integrity.' },
        { sentence: 'Ìṣọ̀kan eníyàn kò bá ayanmọ́ ṣe pàdé.', pronunciation: '(soft)', meaning: 'Isolation never truly meets destiny’s fullness.', example: 'Community call.' },
      ],
    },
    {
      orderIndex: 3,
      title: 'Yoruba — Diaspora echoes',
      items: [
        { sentence: 'Ìsimi ilé ń mú ara dùn léyìn ọ̀ṣẹ̀.', pronunciation: '(soft)', meaning: 'Rest of home delights the body after travel.', example: 'Return motifs.' },
        { sentence: 'Ọjà ayé ń kọ́ wa bá aṣẹ́ ṣe ń yọ.', pronunciation: '(soft)', meaning: 'Earth’s marketplace teaches craft that rises.', example: 'Adaptive living.' },
        { sentence: 'Ó yẹ kí a ń kọ ẹlẹ́yìn ara ní ṣiṣẹ́.', pronunciation: '(soft)', meaning: 'We should keep handing craft to successors.', example: 'Transmission.' },
      ],
    },
    {
      orderIndex: 4,
      title: 'Yoruba — Negotiation cadence',
      items: [
        { sentence: 'Ẹ má fi nǹkan ṣe àríyà.', pronunciation: '(soft)', meaning: 'Do not make affairs into needless drama.', example: 'Peaceful resolution.' },
        { sentence: 'Ìjàwọ́ kán leè yanju ọ̀tá méjì.', pronunciation: '(soft)', meaning: 'One concession can soothe two foes.', example: 'Mediation lite.' },
      ],
    },
    {
      orderIndex: 5,
      title: 'Yoruba — Poetic closures',
      items: [
        { sentence: 'Alẹ́ ń bọ̀, ọ̀ṣọ́ ń dúró de wa.', pronunciation: '(soft)', meaning: 'Evening arrives; vigilance awaits us.', example: 'Thoughtful ending.' },
        { sentence: 'Ọṣẹ̀ ayọ̀ ń bọ̀ nígbà tí a bá ń ṣe ọ̀tọ̀ ọ̀nà.', pronunciation: '(soft)', meaning: 'Joy’s journey arrives when paths are truthful.', example: 'Hope motif.' },
      ],
    },
  ],
};

module.exports = { VAULT_INTERMEDIATE, VAULT_ADVANCED };
