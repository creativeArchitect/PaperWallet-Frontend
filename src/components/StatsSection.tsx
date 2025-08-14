// src/components/StatsSection.tsx
import { DocumentTextIcon, ArrowDownTrayIcon, UserGroupIcon, StarIcon } from "@heroicons/react/24/outline";

const stats = [
  {
    icon: <DocumentTextIcon className="w-8 h-8 text-neutral-200" />,
    value: "10,000+",
    label: "Question Papers",
    subtext: "Across all branches",
  },
  {
    icon: <ArrowDownTrayIcon className="w-8 h-8 text-neutral-200" />,
    value: "50K+",
    label: "Downloads",
    subtext: "This month",
  },
  {
    icon: <UserGroupIcon className="w-8 h-8 text-neutral-200" />,
    value: "25K+",
    label: "Active Students",
    subtext: "Trust our platform",
  },
  {
    icon: <StarIcon className="w-8 h-8 text-neutral-200" />,
    value: "4.9",
    label: "User Rating",
    subtext: "From student reviews",
  },
];

const StatsSection = () => {
  return (
    <section className="w-full py-16 bg-gradient-to-b from-neutral-900 via-neutral-950 to-black text-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">
          Trusted by Students Everywhere
        </h2>
        <p className="text-neutral-300 max-w-2xl mx-auto mb-12">
          Join the thousands of students who have already improved their grades using our comprehensive collection.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item, idx) => (
            <div
              key={idx}
              className="bg-white/5 backdrop-blur-lg border border-neutral-700 rounded-xl p-6 flex flex-col items-center text-center hover:bg-white/10 transition"
            >
              <div className="bg-white/10 p-3 rounded-lg mb-4">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold">{item.value}</h3>
              <p className="text-yellow-500 font-medium">{item.label}</p>
              <span className="text-neutral-400 text-sm">{item.subtext}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
