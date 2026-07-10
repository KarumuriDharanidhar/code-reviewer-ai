import { FaCode } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-slate-900 border-b border-slate-700">

      <div className="flex items-center gap-3">
        <FaCode className="text-cyan-400 text-3xl" />
        <h1 className="text-white text-2xl font-bold">
          CodeSense AI
        </h1>
      </div>

      <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-5 py-2 rounded-lg transition">
        Get Started
      </button>

    </nav>
  );
}

export default Navbar;