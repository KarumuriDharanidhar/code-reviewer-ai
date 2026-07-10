function Output({ review }) {
  return (
    <div className="bg-slate-900 text-white p-5 rounded-xl mt-6">

      <h2 className="text-2xl font-bold text-cyan-400 mb-4">
        AI Review
      </h2>

      <pre className="whitespace-pre-wrap">
        {review || "Click Review Code to start AI analysis..."}
      </pre>

    </div>
  );
}

export default Output;