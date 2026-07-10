import { templates } from "../data/templates";

function LanguageSelector({ language, setLanguage, code, setCode }) {

  const handleChange = (e) => {
    const newLanguage = e.target.value;

    if (
      code.trim() !== "" &&
      code.trim() !== templates[language].trim()
    ) {
      const confirmChange = window.confirm(
        "Changing the language will replace your current code. Continue?"
      );

      if (!confirmChange) return;
    }

    setLanguage(newLanguage);
    setCode(templates[newLanguage]);
  };

  return (
    <div className="mb-4">
      <label className="text-white mr-3 font-medium">
        Language:
      </label>

      <select
        value={language}
        onChange={handleChange}
        className="bg-slate-800 text-white px-4 py-2 rounded-lg border border-slate-600"
      >
        <option value="cpp">C++</option>
        <option value="c">C</option>
        <option value="java">Java</option>
        <option value="python">Python</option>
        <option value="javascript">JavaScript</option>
      </select>
    </div>
  );
}

export default LanguageSelector;