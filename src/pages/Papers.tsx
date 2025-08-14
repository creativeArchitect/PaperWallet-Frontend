import { useState } from "react";
import { FiGrid } from "react-icons/fi";
import { FaEye, FaDownload } from "react-icons/fa";
import { FaCalendarAlt } from "react-icons/fa";
import { AiFillEye } from "react-icons/ai";
import { ArrowDownTrayIcon } from "@heroicons/react/24/outline";

interface Paper {
  id: number;
  title: string;
  year: number;
  category: string;
  branch: string;
  tags: { label: string; color: string }[];
  date: string;
  views: number;
  downloads: number;
}

const papers: Paper[] = [
  {
    id: 1,
    title: "Database Management Systems End Term Paper",
    year: 2024,
    category: "Database Systems",
    branch: "Computer Science",
    tags: [
      { label: "end term", color: "bg-red-700" },
      { label: "sql", color: "bg-neutral-700" },
      { label: "normalization", color: "bg-neutral-700" },
    ],
    date: "Aug 8",
    views: 98,
    downloads: 0,
  },
  {
    id: 2,
    title: "Digital Electronics Quiz Paper",
    year: 2024,
    category: "Digital Electronics",
    branch: "Electronics & Communication",
    tags: [
      { label: "quiz", color: "bg-green-700" },
      { label: "logic_gates", color: "bg-neutral-700" },
      { label: "boolean_algebra", color: "bg-neutral-700" },
    ],
    date: "Aug 8",
    views: 54,
    downloads: 0,
  },
  {
    id: 3,
    title: "Linear Algebra Mid Term Exam 2024",
    year: 2024,
    category: "Linear Algebra",
    branch: "Mathematics",
    tags: [
      { label: "mid term", color: "bg-blue-700" },
      { label: "matrices", color: "bg-neutral-700" },
      { label: "vectors", color: "bg-neutral-700" },
    ],
    date: "Aug 8",
    views: 76,
    downloads: 0,
  },
  {
    id: 4,
    title: "Database Management Systems End Term Paper",
    year: 2024,
    category: "Database Systems",
    branch: "Computer Science",
    tags: [
      { label: "end term", color: "bg-red-700" },
      { label: "sql", color: "bg-neutral-700" },
      { label: "normalization", color: "bg-neutral-700" },
    ],
    date: "Aug 8",
    views: 98,
    downloads: 0,
  },
  {
    id: 5,
    title: "Digital Electronics Quiz Paper",
    year: 2024,
    category: "Digital Electronics",
    branch: "Electronics & Communication",
    tags: [
      { label: "quiz", color: "bg-green-700" },
      { label: "logic_gates", color: "bg-neutral-700" },
      { label: "boolean_algebra", color: "bg-neutral-700" },
    ],
    date: "Aug 8",
    views: 54,
    downloads: 0,
  },
  {
    id: 6,
    title: "Linear Algebra Mid Term Exam 2024",
    year: 2024,
    category: "Linear Algebra",
    branch: "Mathematics",
    tags: [
      { label: "mid term", color: "bg-blue-700" },
      { label: "matrices", color: "bg-neutral-700" },
      { label: "vectors", color: "bg-neutral-700" },
    ],
    date: "Aug 8",
    views: 76,
    downloads: 0,
  },
];

const AllPapers = ()=>{
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const yearOptions = ["2024", "2023", "2022", "2021"];

  const branchOptions = [
    "CSE",
    "Cyber",
    "IT",
    "ECE",
    "EIC",
    "Mechanical",
    "Electrical",
    "Civil"
  ];
  
  const subjectOptions = [
    "Database Management Systems",
    "Digital Electronics",
    "Linear Algebra",
    "Operating Systems",
    "Thermodynamics"
  ];
  
  const examTypeOptions = [
    "End Term",
    "Mid Term",
    "Quiz",
    "Practical",
    "Viva"
  ];

  return (
    <div className="py-40 md:px-20 px-6 bg-black min-h-screen text-white">
      <h1 className="text-3xl font-bold">Exam Papers Collection</h1>
      <p className="text-neutral-400 mt-1">
        Browse through our comprehensive collection of previous year question papers
      </p>

      {/* Search + View Toggle */}
      <div className="flex items-center gap-2 mt-6">
        <input
          type="text"
          placeholder="Search papers by title, subject, or branch..."
          className="flex-1 bg-neutral-900 text-white rounded-lg px-4 py-2 focus:outline-none"
        />
        <button
          onClick={() => setViewMode("grid")}
          className={`p-2 rounded-lg ${
            viewMode === "grid" && "text-yellow-500"
          }`}
        >
          <FiGrid size={20} />
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mt-4">
        <select className="bg-neutral-900 px-2.5 py-2 rounded-lg">
          {yearOptions.map(d => (
            <option key={d}> {d} </option>
          ))}
        </select>
        <select className="bg-neutral-900 px-3 py-2 rounded-lg">
            {branchOptions.map(d => (
                <option key={d}> {d} </option>
            ))}
        </select>
        <select className="bg-neutral-900 px-3 py-2 rounded-lg">
            {subjectOptions.map(d => (
                <option key={d}> {d} </option>
            ))}
        </select>
        <select className="bg-neutral-900 px-3 py-2 rounded-lg">
            {examTypeOptions.map(d => (
                <option key={d}> {d} </option>
            ))}
        </select>
      </div>

      {/* Showing Count */}
      <p className="text-neutral-400 mt-6">
        Showing {papers.length} of {papers.length} papers
      </p>

      {/* Papers Grid */}
      <div
        className={`mt-4 gap-4 ${
          viewMode === "grid"
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            : "flex flex-col"
        }`}
      >
        {papers.map((paper) => (
          <div key={paper.id} className="bg-neutral-900 rounded-lg p-4 flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-semibold">{paper.title}</h2>
              <p className="text-sm text-neutral-400">
                {paper.category} • {paper.branch}
              </p>
              <span className="text-yellow-500 font-bold">{paper.year}</span>
              <div className="flex flex-wrap gap-2 mt-3">
                {paper.tags.map((tag, i) => (
                  <span
                    key={i}
                    className={`${tag.color} text-white text-xs px-2 py-1 rounded-sm`}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-4 text-neutral-400 text-sm">
                <span className="flex items-center gap-1">
                  <FaCalendarAlt size={14} /> {paper.date}
                </span>
                <span className="flex items-center gap-1">
                  <FaEye size={14} /> {paper.views}
                </span>
                <span className="flex items-center gap-1">
                  <FaDownload size={14} /> {paper.downloads}
                </span>
              </div>
              <button className="flex items-center justify-center gap-2 px-2 py-1 rounded-md text-yellow-500 font-medium border border-yellow-500 hover:bg-yellow-500 hover:text-white transition hover:cursor-pointer">
                <ArrowDownTrayIcon className="w-4 h-4" />
                Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


export default AllPapers;