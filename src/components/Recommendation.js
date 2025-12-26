import moodData from "../data/moodData";
import languages from "../data/languages";

function Recommendation({ mood, language }) {
  if (!mood) return null;

  const text = languages[language];

  return (
    <div>
      <h3>{text.movies}</h3>
      <ul>
        {moodData[mood].movies.map((movie, i) => (
          <li key={i}>{movie}</li>
        ))}
      </ul>

      <h3>{text.music}</h3>
      <ul>
        {moodData[mood].music.map((song, i) => (
          <li key={i}>{song}</li>
        ))}
      </ul>
    </div>
  );
}

export default Recommendation;
