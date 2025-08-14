// src/pages/Notes.tsx
import { useState } from "react";
import { ArrowDownTrayIcon, DocumentTextIcon } from "@heroicons/react/24/outline";
import { AiFillEye } from "react-icons/ai";

const YearOptions = ["1st Year", "2nd Year", "3rd Year", "4th Year"];
const BranchOptions = ["CSE", "Cyber", "IT", "ECE", "EIC", "Mechanical", "EE", "Civil"];
const SubjectOptions = ["Data Structures", "DBMS", "Operating Systems", "Networks", "Mathematics"];

export default function Notes() {
  const [year, setYear] = useState("");
  const [branch, setBranch] = useState("");
  const [subject, setSubject] = useState("");

  return (
    <section className="w-full min-h-screen px-4 sm:px-6 lg:px-8 py-28 bg-gradient-to-b from-neutral-950 to-black text-white">
      
      {/* Heading */}
      <div className="text-center mb-10">
        <h1 className="text-2xl sm:text-4xl font-extrabold mb-3">
          📚 Find Your Notes
        </h1>
        <p className="text-neutral-400 max-w-2xl mx-auto text-sm sm:text-base">
          Search notes by year, branch, subject, and exam type.  
          All resources are curated and uploaded by students like you.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 justify-center mb-8">
        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="w-full sm:w-auto bg-white/5 border border-white/10 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-yellow-400 transition"
        >
          <option value="">Select Year</option>
          {YearOptions.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>

        <select
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
          className="w-full sm:w-auto bg-white/5 border border-white/10 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-yellow-400 transition"
        >
          <option value="">Select Branch</option>
          {BranchOptions.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>

        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full sm:w-auto bg-white/5 border border-white/10 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-yellow-400 transition"
        >
          <option value="">Select Subject</option>
          {SubjectOptions.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="group bg-white/5 border border-white/10 rounded-xl p-6 flex flex-col justify-between hover:border-yellow-400 hover:shadow-lg hover:shadow-yellow-400/20 transition"
          >
            <div>
              <DocumentTextIcon className="w-10 h-10 text-yellow-500 mb-4" />
              <h3 className="font-semibold text-lg mb-2">Data Structures Notes</h3>
              <p className="text-sm text-neutral-400">
                Uploaded by: <span className="text-white">John Doe</span>
              </p>
              <p className="text-sm text-neutral-400">Year: 2nd | Branch: CSE</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <button className="flex items-center justify-center gap-2 px-4 py-2 rounded-md text-yellow-500 font-medium border border-yellow-500 hover:bg-yellow-500 hover:text-white transition">
                <ArrowDownTrayIcon className="w-4 h-4" />
                Download
              </button>
              <button className="flex items-center justify-center gap-2 px-4 py-2 rounded-md text-white bg-neutral-800 font-medium hover:bg-neutral-700 transition">
                <AiFillEye className="w-4 h-4" />
                Preview
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
