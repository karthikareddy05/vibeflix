function LanguageSelector({ language, setLanguage }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >
        <option value="en">English</option>
        <option value="hi">हिंदी</option>
      </select>
    </div>
  );
}

export default LanguageSelector;
