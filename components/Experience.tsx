"use client";

const education = [
  {
    title: "B.Tech in Artificial Intelligence & Machine Learning",
    place: "Ramachandra College of Engineering, Eluru",
    years: "2023 – 2027",
    score: "CGPA 8.18/10",
  },
  {
    title: "Intermediate",
    place: "Narayana Junior College, Vijayawada",
    years: "2021 – 2023",
    score: "77%",
  },
  {
    title: "SSC",
    place: "Sri Chaitanya English Medium School, Mylavaram",
    years: "2020 – 2021",
    score: "98%",
  },
];

const activities = [
  "Shortlisted in the top 4 at HackNow 2026 by ServiceNow and Accenture",
  "Competed in a national-level 24-hour hackathon",
  "Completed a six-day workshop on web development with AI",
  "Took part in WOW 2026 by Google Developer Groups (GDG)",
  "Worked on the college magazine's editorial and organizing team for two years",
  "Handled digital promotions for the college fest",
];

const cardClass = "border border-gray-200 bg-gray-50/50 rounded-2xl p-6 md:p-8 shadow-sm";
const labelClass = "font-display text-xl font-bold text-gray-900 mb-4";

export default function Experience() {
  return (
    <section
      id="experience"
      data-theme="light"
      className="py-24 px-6 md:px-12 bg-white text-gray-900 theme-transition border-b border-gray-100"
    >
      <div className="max-w-7xl mx-auto w-full">
        <span className="font-mono text-xs text-[var(--color-accent)] font-semibold uppercase tracking-widest block mb-2">
          04 . Background
        </span>
        <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-12">
          Experience &amp; Education
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="flex flex-col gap-10">
            <div>
              <h3 className={labelClass}>Experience</h3>
              <div className={cardClass}>
                <p className="font-mono text-xs text-gray-500 mb-2">Oct 2025 – Dec 2025 · Remote</p>
                <h4 className="font-display text-lg font-bold">AI/ML Virtual Intern</h4>
                <p className="font-body text-sm text-[var(--color-accent)] font-semibold mb-4">
                  Google for Developers and AICTE-Eduskills
                </p>
                <ul className="list-disc pl-5 space-y-2 font-body text-sm text-gray-600 leading-relaxed">
                  <li>
                    Built and evaluated four machine learning models, including Decision Trees and
                    Logistic Regression, using Python, scikit-learn, pandas and NumPy.
                  </li>
                  <li>
                    Completed a 10-week program on data preprocessing, model training and evaluation.
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className={labelClass}>Leadership &amp; Activities</h3>
              <ul className="list-disc pl-5 space-y-2 font-body text-sm text-gray-600 leading-relaxed">
                {activities.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className={labelClass}>Education</h3>
            <div className="flex flex-col gap-4">
              {education.map((e) => (
                <div key={e.title} className={cardClass}>
                  <p className="font-mono text-xs text-gray-500 mb-2">
                    {e.years} · {e.score}
                  </p>
                  <h4 className="font-display text-lg font-bold">{e.title}</h4>
                  <p className="font-body text-sm text-gray-600">{e.place}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
