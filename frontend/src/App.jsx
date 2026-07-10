import { useState } from "react";
import {templates} from "./data/templates";
import Navbar from "./components/Navbar";
import LanguageSelector from "./components/LanguageSelector";
import CodeEditor from "./components/Editor";
import Buttons from "./components/Buttons";
import Output from "./components/Output";

function App() {
  const [language, setLanguage] = useState("cpp");
  const [review, setReview]=useState("");
  const [code, setCode] = useState(templates.cpp);

  return (
    <div className="min-h-screen bg-[#0f172a]">

      <Navbar />

      <div className="p-8">

        <h2 className="text-4xl font-bold text-white mb-6">
          AI Code Reviewer
        </h2>

        <LanguageSelector
          language={language}
          setLanguage={setLanguage}
           code={code}
          setCode={setCode}

        />

        <CodeEditor
          code={code}
          setCode={setCode}
          language={language}
        />

        <Buttons 
        code={code}
        language={language}
        setReview={setReview}
        />

        <Output review={review}/>

      </div>

    </div>
  );
}

export default App;