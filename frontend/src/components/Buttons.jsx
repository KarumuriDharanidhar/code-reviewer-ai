import {
  clearTerminal,
  writelnToTerminal,
  writeToTerminal,
} from "../services/terminalService";
import API from "../services/api";

function Buttons({ code, language, setReview }) {

  const handleReview = async () => {
    try {
      const res = await API.post("/api/review", {
        code,
        language,
      });

      setReview(res.data.review);
    } catch (err) {
      console.error(err);
      alert("Review failed!");
    }
  };

  const handleExplain = async () => {
    try {
      const res = await API.post("/api/explain", {
        code,
        language,
      });

      setReview(res.data.explanation);
    } catch (err) {
      console.error(err);
      alert("Explanation failed!");
    }
  };

  const handleOptimize = async () => {
    try {
      const res = await API.post("/api/optimize", {
        code,
        language,
      });

      setReview(res.data.optimized);
    } catch (err) {
      console.error(err);
      alert("Optimization failed!");
    }
  };
  const handleRun = async () => {
  try {
    clearTerminal();

    writelnToTerminal("=====================================");
    writelnToTerminal("        CodeSense AI Terminal");
    writelnToTerminal("=====================================");
    writelnToTerminal("");
    writelnToTerminal("▶ Running...");
    writelnToTerminal("");

    const res = await API.post("/api/run", {
      code,
      language,
    });

    writelnToTerminal("Program Output:");
    writelnToTerminal("-------------------------------------");
    writelnToTerminal(res.data.output);
    writelnToTerminal("");
    writeToTerminal("$ ");
  } catch (err) {
    console.error(err);

    writelnToTerminal("");
    writelnToTerminal("❌ Execution Failed");
    writelnToTerminal(err.message);

    alert("Run failed!");
  }
};
  return (
    <div className="flex gap-4 mt-5 mb-5">

      <button
        onClick={handleReview}
        className="bg-cyan-500 hover:bg-cyan-600 text-white px-5 py-2 rounded-lg"
      >
        🔍 Review Code
      </button>

      <button
        onClick={handleExplain}
        className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg"
      >
        💡 Explain Code
      </button>

      <button
        onClick={handleOptimize}
        className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg"
      >
        ⚡ Optimize Code
      </button>
      <button
  onClick={handleRun}
  className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg"
>
  ▶️ Run Code
</button>

    </div>
  );
}

export default Buttons;