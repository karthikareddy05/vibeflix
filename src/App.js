import { useState } from "react";
import Header from "./components/Header";
import LanguageSelector from "./components/LanguageSelector";
import MoodSelector from "./components/MoodSelector";
import Recommendation from "./components/Recommendation";
import "./styles/app.css";

function App() {
  const [language, setLanguage] = useState("en");
  const [mood, setMood] = useState("");

  return (
    <div className="app">
      <Header />

      <LanguageSelector
        language={language}
        setLanguage={setLanguage}
      />

      <MoodSelector
        setMood={setMood}
        language={language}
      />

      <Recommendation
        mood={mood}
        language={language}
      />
    </div>
  );
}

export default App;
