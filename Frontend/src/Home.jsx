import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-black via-zinc-950 to-black text-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 md:px-12 py-6 backdrop-blur-md bg-black/40 border-b border-zinc-800 sticky top-0 z-50">
        <h1 className="text-2xl font-bold tracking-wide">
          <span className="text-red-500">AI</span> Movie Insight
        </h1>

        <div className="flex gap-4 items-center">
          <Link
            to="/login"
            className="text-gray-300 hover:text-white transition duration-200"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-red-600 px-5 py-2 rounded-md hover:bg-red-700 transition duration-200 shadow-lg shadow-red-600/30"
          >
            Register
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center text-center px-6 max-w-6xl mx-auto">

        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Build Movie Intelligence
          <span className="block mt-3 bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">
            Using Artificial Intelligence
          </span>
        </h1>

        <p className="text-gray-400 mt-6 max-w-2xl text-lg">
          AI Movie Insight Builder helps you analyze movies, discover
          patterns, generate summaries and explore cinematic insights
          using powerful modern AI models.
        </p>

        <div className="flex gap-6 mt-10 flex-wrap justify-center">
          <Link
            to="/register"
            className="bg-red-600 px-8 py-3 rounded-lg hover:bg-red-700 transition duration-200 shadow-lg shadow-red-600/40"
          >
            Get Started
          </Link>

          <Link
            to="/login"
            className="border border-zinc-600 px-8 py-3 rounded-lg hover:border-white hover:bg-zinc-900 transition duration-200"
          >
            Login
          </Link>
        </div>

      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-8 px-6 md:px-12 pb-20 max-w-6xl mx-auto">

        <div className="bg-zinc-900/70 backdrop-blur-md p-8 rounded-xl border border-zinc-800 hover:border-red-500/40 transition duration-300 hover:scale-105">
          <h3 className="text-xl text-red-500 font-semibold mb-3">
            AI Analysis
          </h3>
          <p className="text-gray-400">
            Analyze movie themes, sentiment, and storytelling patterns using
            advanced AI models.
          </p>
        </div>

        <div className="bg-zinc-900/70 backdrop-blur-md p-8 rounded-xl border border-zinc-800 hover:border-red-500/40 transition duration-300 hover:scale-105">
          <h3 className="text-xl text-red-500 font-semibold mb-3">
            Smart Insights
          </h3>
          <p className="text-gray-400">
            Generate intelligent summaries and deep cinematic insights
            instantly.
          </p>
        </div>

        <div className="bg-zinc-900/70 backdrop-blur-md p-8 rounded-xl border border-zinc-800 hover:border-red-500/40 transition duration-300 hover:scale-105">
          <h3 className="text-xl text-red-500 font-semibold mb-3">
            Fast Processing
          </h3>
          <p className="text-gray-400">
            Lightning fast AI pipelines deliver movie insights in seconds.
          </p>
        </div>

      </div>

    </div>
  );
};

export default Home;