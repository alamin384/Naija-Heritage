import React, { useState, useMemo } from "react";
import { useLocation,  useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const tribeLang = {
  igbo: "en-GB",
  hausa: "ha",
  yoruba: "yo",
};

const LearnTribePage = () => {
  const { tribe } = useParams();
  const { isAuthenticated } = useAuth();
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const level = params.get("level") || "beginner";
  const navigate = useNavigate();

  const lessonsData = {
    igbo: {
      beginner: [
        { word: "Nnoo", pronunciation: "N-noo", meaning: "Welcome", example: "Nnoo! How are you?" },
        { word: "Ezigbo", pronunciation: "E-zee-gbo", meaning: "Good/Excellent", example: "Ọ bụ ezigbo mmadụ." },
        { word: "Afo", pronunciation: "A-fo", meaning: "Month", example: "Afo nke a dị mma." },
        { word: "Ụlọ", pronunciation: "Oo-lo", meaning: "House", example: "Ana m eje ụlọ." },
        { word: "Ọkụ", pronunciation: "Oh-koo", meaning: "Fire", example: "Ọkụ a na-ekpo ọkụ." },
      ],
      intermediate: [
        { sentence: "Kedu ka ị mere?", pronunciation: "Kay-doo ka ee meh-reh?", meaning: "How are you?", proverb: "Onye kwe, chi ya ekwe." },
        { sentence: "Aga m azụ ahịa", pronunciation: "Ah-ga m a-zoo ah-hia", meaning: "I will go to the market.", proverb: "Akwụkwọ anaghị atụ egwu mmiri." },
        { sentence: "Ị ga-abịa echi?", pronunciation: "Ee ga a-bee-a eh-chee?", meaning: "Will you come tomorrow?", proverb: "Eji m obi, ekweghị m okwu." },
        { sentence: "Ọtụtụ mmadụ bịara n'ahịa.", pronunciation: "Oh-too-too m-ma-doo bee-ra n'ah-hia", meaning: "Many people came to the market.", proverb: "Aja nke na-apụ n'anya adịghị mma." },
        { sentence: "Ndị enyi m niile bịara ụlọ m.", pronunciation: "Ndee en-yee mee n-lee bee-ra oo-lo m", meaning: "All my friends came to my house.", proverb: "Onye na-achọ mma, aghaghị ịzụ ụzụ." },
      ],
      advanced: [
        { proverb: "Akwụkwọ anaghị atụ egwu mmiri.", meaning: "A book fears no flood.", example: "Ọ bụ ezigbo akwụkwọ." },
        { proverb: "Eji m obi, ekweghị m okwu.", meaning: "I use my heart, not just words.", example: "Ọ bụ eziokwu." },
        { proverb: "Onye kwe, chi ya ekwe.", meaning: "If one agrees, his spirit agrees.", example: "Ị ga-aga?" },
        { proverb: "Aja nke na-apụ n'anya adịghị mma.", meaning: "Hidden dirt is still dirt.", example: "Cheta ihe a mgbe niile." },
        { proverb: "Onye na-achọ mma, aghaghị ịzụ ụzụ.", meaning: "One who desires excellence must train.", example: "Ọ bụ ezi ndụmọdụ." },
      ],
    },
    hausa: {
      beginner: [
        { word: "Sannu", pronunciation: "San-noo", meaning: "Hello/Hi", example: "Sannu! How are you?" },
        { word: "Lafiya", pronunciation: "La-fee-ya", meaning: "Health/Wellbeing", example: "Lafiya lau." },
        { word: "Gida", pronunciation: "Gee-da", meaning: "House", example: "Ina gida." },
        { word: "Abinci", pronunciation: "A-bin-chee", meaning: "Food", example: "Na ci abinci." },
        { word: "Ruwa", pronunciation: "Roo-wa", meaning: "Water", example: "Ruwa na da tsabta." },
      ],
      intermediate: [
        { sentence: "Ina kwana?", pronunciation: "Ee-na kwa-na?", meaning: "Good morning!", proverb: "Komai nisan jifa, ƙasa zai dawo." },
        { sentence: "Zan je kasuwa", pronunciation: "Zan je ka-soo-wa", meaning: "I will go to the market.", proverb: "Ruwa ba ya tsaya a wuri guda." },
        { sentence: "Ka ci abinci?", pronunciation: "Ka chee a-bin-chee?", meaning: "Have you eaten?", proverb: "In ba ka ji ba, to sai ka gani." },
        { sentence: "Yau rana ce mai kyau.", pronunciation: "Ya-u ra-na che mai kyau.", meaning: "Today is a good day.", proverb: "Duk mai aiki yana girma." },
        { sentence: "Mun yi tafiya mai nisa.", pronunciation: "Mun yi ta-fi-ya mai ni-sa.", meaning: "We had a long journey.", proverb: "Duk wanda ya yi hakuri ya ci riba." },
      ],
      advanced: [
        { proverb: "Komai nisan jifa, ƙasa zai dawo.", meaning: "No matter how far the throw, it will return.", example: "Kada ka manta wannan." },
        { proverb: "Ruwa ba ya tsaya a wuri guda.", meaning: "Water never stays in one place.", example: "Ka lura da wannan." },
        { proverb: "In ba ka ji ba, to sai ka gani.", meaning: "If you don’t hear it, you must see it.", example: "Yi hankali." },
        { proverb: "Duk mai aiki yana girma.", meaning: "Everyone who works grows.", example: "Ka yi aiki tukuru." },
        { proverb: "Duk wanda ya yi hakuri ya ci riba.", meaning: "Whoever is patient gains.", example: "Hakuri yana da amfani." },
      ],
    },
    yoruba: {
      beginner: [
        { word: "Bawo", pronunciation: "Ba-wo", meaning: "Hello", example: "Bawo! How are you?" },
        { word: "Ope", pronunciation: "O-peh", meaning: "Thanks", example: "Ope fun iranlọwọ rẹ." },
        { word: "Ile", pronunciation: "Ee-leh", meaning: "House", example: "Mo n lọ si ile." },
        { word: "Ounje", pronunciation: "Oon-jeh", meaning: "Food", example: "Mo jẹ ounje." },
        { word: "Omi", pronunciation: "Oh-mee", meaning: "Water", example: "Mo mu omi." },
      ],
      intermediate: [
        { sentence: "Bawo ni o se wa?", pronunciation: "Ba-wo ni o se wa?", meaning: "How are you?", proverb: "Ọmọ tí a kò kọ́, ni yóò gbẹ́." },
        { sentence: "Mo n lọ si ile-iwe", pronunciation: "Mo n lo si ile-eh-weh", meaning: "I am going to school.", proverb: "Igi imu rẹ̀ ń bẹ lágbà." },
        { sentence: "Ṣe o ti jẹun?", pronunciation: "She o ti je-un?", meaning: "Have you eaten?", proverb: "A kì í mọ ẹ̀kọ́ títí a ó fi dé ibùdó." },
        { sentence: "Mo fẹ́ ra nkan tuntun.", pronunciation: "Mo fe ra nkan tuntun.", meaning: "I want to buy something new.", proverb: "Ẹni tí kò mọ iye owo, kì í mọ iye ohun." },
        { sentence: "Ó dájú pé mo ti kọ́ ẹ̀kọ́.", pronunciation: "O daju pe mo ti ko eko.", meaning: "I have definitely learned.", proverb: "Ojú kan ki i wo gbogbo." },
      ],
      advanced: [
        { proverb: "Ọmọ tí a kò kọ́, ni yóò gbẹ́.", meaning: "The child not taught will suffer later.", example: "Ma kọ ọmọ rẹ daradara." },
        { proverb: "Igi imu rẹ̀ ń bẹ lágbà.", meaning: "A nose tree grows in maturity.", example: "Kí ni itumọ rẹ?" },
        { proverb: "A kì í mọ ẹ̀kọ́ títí a ó fi dé ibùdó.", meaning: "One does not master knowledge until reaching its source.", example: "Ṣe o ye ọ?" },
        { proverb: "Ẹni tí kò mọ iye owo, kì í mọ iye ohun.", meaning: "One who doesn’t know money doesn’t know value.", example: "Ṣe o ye ọ?" },
        { proverb: "Ojú kan ki i wo gbogbo.", meaning: "One eye cannot see everything.", example: "Ṣọra fun gbogbo nkan." },
      ],
    },
  };

  const tribeNameCapitalized = tribe?.charAt(0).toUpperCase() + tribe?.slice(1);
  const lessons = lessonsData[tribe]?.[level] || [];
  const [answers, setAnswers] = useState({});

  if (!lessons.length) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-red-600">Oops!</h1>
        <p className="mt-4 text-gray-700">No lessons found for this tribe or level.</p>
      </div>
    );
  }

  const handleSpeak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = tribeLang[tribe] || "en-GB";
    window.speechSynthesis.speak(utterance);
  };

  const handleAnswer = (index, value) => {
    setAnswers({ ...answers, [index]: value });
  };


  const quizQuestions = useMemo(
    () =>
      lessons
        .map((l) => ({
          question: l.word || l.sentence || l.proverb,
          answer: l.meaning || l.proverb || l.word,
        }))
        .slice(0, 5),
    [lessons]
  );


 
  const handleAdvancedClick = () => {
    const redirectPath = `/advanced/${tribe.toLowerCase()}`;
    if (!isAuthenticated) {
      navigate(`/login?redirect=${encodeURIComponent(redirectPath)}`);
    } else {
      navigate(redirectPath);
    }
  };



  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4 text-green-700">
        Learning {tribeNameCapitalized}
      </h1>
      <p className="mb-6 text-gray-700">
        Level: <strong>{level}</strong>
      </p>
 <button
      className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition mb-6"
      onClick={handleAdvancedClick}
    >
      🚀 Advanced Class
    </button>

           <ul className="space-y-4">
        {lessons.map((item, i) => (
          <li key={i} className="bg-white shadow-md rounded-2xl p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex-1">
              {item.word && <p><strong>Word:</strong> {item.word}</p>}
              {item.sentence && <p><strong>Sentence:</strong> {item.sentence}</p>}
              {item.proverb && <p><strong>Proverb:</strong> {item.proverb}</p>}
            </div>

            <div className="flex-1">
              {item.pronunciation && <p><strong>Pronunciation:</strong> {item.pronunciation}</p>}
              {item.meaning && <p><strong>Meaning:</strong> {item.meaning}</p>}
            </div>

            <div className="flex-1">
              {item.example && <p><strong>Example:</strong> {item.example}</p>}
            </div>

            <div className="flex-shrink-0">
              <button
                className="px-4 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600 transition"
                onClick={() => handleSpeak(item.word || item.sentence || item.proverb)}
              >
                🔊 Play
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Quiz Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-4 text-green-700">Quick Quiz</h2>
        <p className="mb-4 text-gray-700">Test your knowledge:</p>

        {quizQuestions.map((q, i) => {
          const distractors = lessons
            .filter((l) => (l.meaning || l.proverb || l.word) !== q.answer)
            .map((l) => l.meaning || l.proverb || l.word)
            .sort(() => 0.5 - Math.random())
            .slice(0, 3);

          const options = [q.answer, ...distractors].sort(() => 0.5 - Math.random());

          return (
            <div key={i} className="bg-gray-50 p-4 rounded-xl mb-4 shadow">
              <p className="mb-2 font-medium">
                Q{i + 1}: {q.question} ?
              </p>
              <ul className="list-disc list-inside text-gray-700">
                {options.map((opt, j) => (
                  <li key={j}>
                    <label className="cursor-pointer">
                      <input
                        type="radio"
                        name={`q${i}`}
                        value={opt}
                        className="mr-2"
                        checked={answers[i] === opt}
                        onChange={() => handleAnswer(i, opt)}
                      />
                      {opt}
                    </label>
                  </li>
                ))}
              </ul>
              {answers[i] && (
                <p className={`mt-2 font-semibold ${
                  answers[i] === q.answer ? "text-green-600" : "text-red-600"
                }`}>
                  {answers[i] === q.answer ? "Correct!" : `Wrong! Correct answer: ${q.answer}`}
                </p>


              )}
            </div>
          );
        })}
      </div>
    </div>



  );
};

export default LearnTribePage;
