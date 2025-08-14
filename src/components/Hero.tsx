
import React from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

const HeroSection: React.FC = () => {
  return (
    <section className="flex flex-col items-center justify-center text-center py-20 px-4 bg-gradient-to-b from-neutral-900 via-neutral-900/95 to-neutral-900 text-white">
      {/* Small Badge */}
      <div className="relative inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-white/10 backdrop-blur-md text-sm mt-20 animated-border">
        <svg viewBox="0 0 300 40" preserveAspectRatio="none">
          <path d="M20 2 H280 a18 18 0 0 1 18 18 v0 a18 18 0 0 1 -18 18 H20 a18 18 0 0 1 -18 -18 v0 a18 18 0 0 1 18 -18 z"/>
        </svg>
        <span className="text-yellow-400">✨</span>
        <span className="text-neutral-200">Your Exam Survival Kit</span>
      </div>


      {/* Main Heading */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
        Find Every <br className="hidden sm:block" /> Exam Paper You Need
      </h1>

      {/* Subheading */}
      <p className="mt-4 max-w-2xl text-neutral-300 text-base sm:text-lg">
        Access thousands of previous year question papers from top universities.
        Study smart, perform better, and achieve academic excellence.
      </p>

      {/* Search Bar */}
      <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 w-full max-w-2xl">
        <div className="flex items-center bg-white/10 backdrop-blur-lg rounded-lg px-4 py-2 w-full sm:w-auto flex-grow">
          <MagnifyingGlassIcon className="w-5 h-5 text-neutral-300 mr-2" />
          <input
            type="text"
            placeholder="Search by subject, branch, or year..."
            className="bg-transparent border-none outline-none w-full text-white placeholder-neutral-400"
          />
        </div>
        <button className="bg-yellow-500 text-neutral-900 font-semibold px-6 py-2 rounded-md hover:cursor-pointer hover:bg-yellow-600 transition-colors">
          Search Papers
        </button>
      </div>

      {/* Popular Searches */}
      <div className="mt-6 text-sm text-neutral-400">
        Popular searches:
        <div className="flex flex-wrap justify-center gap-2 mt-2">
          {["Computer Science", "Mathematics", "Physics", "Engineering", "Mid Term"].map(
            (item) => (
              <span
                key={item}
                className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-neutral-200 hover:bg-white/20 cursor-pointer transition"
              >
                {item}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
