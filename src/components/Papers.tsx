// src/components/RecentlyAddedPapers.tsx
import { Link } from "react-router-dom";
import { CalendarIcon, EyeIcon, ArrowDownTrayIcon } from "@heroicons/react/24/outline";

interface Paper {
  id: number;
  title: string;
  year: string;
  subject: string;
  branch: string;
  tags: string[];
  date: string;
  downloads: number;
}

const papers: Paper[] = [
  {
    id: 1,
    title: "Thermodynamics End Term Examination",
    year: "2024",
    subject: "Thermodynamics",
    branch: "Mechanical Engineering",
    tags: ["end term", "heat_engines", "entropy"],
    date: "Aug 8",
    downloads: 67,
  },
  {
    id: 2,
    title: "Data Structures and Algorithms Mid Term Examination",
    year: "2024",
    subject: "Data Structures",
    branch: "Computer Science",
    tags: ["mid term", "algorithms", "trees"],
    date: "Aug 8",
    downloads: 145,
  },
  {
    id: 3,
    title: "Digital Electronics Quiz Paper",
    year: "2024",
    subject: "Digital Electronics",
    branch: "Electronics & Communication",
    tags: ["quiz", "logic_gates", "boolean_algebra"],
    date: "Aug 8",
    downloads: 54,
  },
  {
    id: 4,
    title: "Database Management Systems End Term Paper",
    year: "2024",
    subject: "Database Systems",
    branch: "Computer Science",
    tags: ["end term", "sql", "normalization"],
    date: "Aug 8",
    downloads: 98,
  },
  {
    id: 5,
    title: "Linear Algebra Mid Term Exam",
    year: "2024",
    subject: "Linear Algebra",
    branch: "Mathematics",
    tags: ["mid term", "matrices", "vectors"],
    date: "Aug 8",
    downloads: 76,
  },
  {
    id: 6,
    title: "Organic Chemistry Lab Assignment",
    year: "2024",
    subject: "Organic Chemistry",
    branch: "Chemistry",
    tags: ["assignment", "synthesis", "reactions"],
    date: "Aug 8",
    downloads: 32,
  },
];

const RecentlyAddedPapers = () => {
  return (
    <section className="w-full py-16 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold">
            Recently Added Papers
          </h2>
          <p className="text-neutral-400 mt-2">
            Fresh question papers uploaded by students, for students. Stay
            updated with the latest exam materials.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {papers.map((paper) => (
            <div
              key={paper.id}
              className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 flex flex-col justify-between hover:border-neutral-700 transition"
            >
              <div>
                {/* Title */}
                <h3 className="text-lg font-semibold leading-tight">
                  {paper.title}{" "}
                  <span className="text-yellow-500 font-bold">{paper.year}</span>
                </h3>
                <p className="text-neutral-400 text-sm mt-1">
                  {paper.subject} • {paper.branch}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {paper.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="text-xs px-2 py-1 rounded-full bg-neutral-800 text-neutral-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="mt-4 flex items-center justify-between text-sm text-neutral-400">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <CalendarIcon className="w-4 h-4" />
                    {paper.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <ArrowDownTrayIcon className="w-4 h-4" />
                    {paper.downloads}
                  </div>
                </div>
                <Link
                  to={`/papers/${paper.id}`}
                  className="flex items-center gap-1 px-3 py-1 rounded-md bg-yellow-500 text-black font-medium hover:bg-yellow-600 transition"
                >
                  <EyeIcon className="w-4 h-4" />
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentlyAddedPapers;
