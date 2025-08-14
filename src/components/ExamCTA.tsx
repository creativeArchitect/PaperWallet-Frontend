// src/components/ExamCTA.tsx
import { ArrowRightIcon } from "@heroicons/react/24/solid";
import { Link } from "react-router-dom";

const ExamCTA = () => {
  return (
    <section className="w-full py-16 px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center text-white mb-5 rounded-2xl shadow-lg">
      
      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-3 leading-snug">
        Ready to Ace Your Exams?
      </h2>

      {/* Subtitle */}
      <p className="text-neutral-400 max-w-2xl mb-8 text-sm sm:text-base">
        Join thousands of students who already use{" "}
        <span className="font-semibold text-white ">PaperWallet </span> 
        to prepare smarter with previous year papers, notes, and resources — all in one place.
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
        {/* Browse Button */}
        <Link
          to="/all-papers"
          className="flex items-center justify-center gap-2 px-5 py-3 
            bg-yellow-500 hover:bg-yellow-600 hover:cursor-pointer text-black font-medium rounded-lg 
            transition-all duration-200 shadow-md"
        >
          Browse All Papers
          <ArrowRightIcon className="w-5 h-5" />
        </Link>
      </div>
    </section>
  );
};

export default ExamCTA;
