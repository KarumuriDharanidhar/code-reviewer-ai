import API from "../services/api";

function Buttons({ code, language, setReview, terminalRef }) {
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
    const terminal = terminalRef.current;

    try {
      terminal.clear();

      terminal.writeln("=====================================");
      terminal.writeln("      CodeSense AI Terminal");
      terminal.writeln("=====================================");
      terminal.writeln("");

      const stdin = await terminal.requestInput("Enter program input: ");
      console.log("STDIN:", JSON.stringify(stdin));
      terminal.writeln("");
      terminal.writeln("Running...");
      terminal.writeln("");

      const res = await API.post("/api/run", {
        code,
        language,
        stdin,
      });

      terminal.writeln("Program Output");
      terminal.writeln("-------------------------------------");
      terminal.writeln(res.data.output);
      terminal.writeln("");
      terminal.write("$ ");
    } catch (err) {
      console.error(err);

      terminal.writeln("");
      terminal.writeln("Execution Failed");
      terminal.writeln(err.response?.data?.message || err.message);
      terminal.writeln("");
      terminal.write("$ ");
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