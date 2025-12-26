import languages from "../data/languages";

function MoodSelector({ setMood, language }) {
  const text = languages[language];

  return (
    <div>
      <h2>{text.selectMood}</h2>

      <button onClick={() => setMood("happy")}>😊 {text.happy}</button>
      <button onClick={() => setMood("sad")}>😢 {text.sad}</button>
      <button onClick={() => setMood("chill")}>😌 {text.chill}</button>
      <button onClick={() => setMood("energetic")}>⚡ {text.energetic}</button>
      <button onClick={() => setMood("romantic")}>❤️ {text.romantic}</button>
    </div>
  );
}

export default MoodSelector;
