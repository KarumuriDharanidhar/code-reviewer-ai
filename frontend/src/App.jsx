import { useEffect, useState, useRef } from "react";
import socket from "./socket";

import { templates } from "./data/templates";

import Navbar from "./components/Navbar";
import LanguageSelector from "./components/LanguageSelector";
import CodeEditor from "./components/Editor";
import Buttons from "./components/Buttons";
import Output from "./components/Output";
import TerminalComponent from "./components/Terminal";

function App() {
  const [language, setLanguage] = useState("cpp");
  const [review, setReview] = useState("");
  const [code, setCode] = useState(templates.cpp);

  // Terminal reference
  const terminalRef = useRef(null);

  useEffect(() => {
    socket.on("connect", () => {
      console.log("Connected:", socket.id);
    });

    return () => {
      socket.off("connect");
    };
  }, []);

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
          terminalRef={terminalRef}
        />

        <Output review={review} />

        <div className="mt-6">
          <TerminalComponent ref={terminalRef} />
        </div>
      </div>
    </div>
  );
}

export default App;