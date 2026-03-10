"use client";

const skills = [
  {
    category: "Languages",
    items: ["Python", "SQL", "R"],
  },
  {
    category: "Data Systems",
    items: ["Presto", "Spark", "Hive", "MySQL", "Airflow"],
  },
  {
    category: "Analytics Engineering",
    items: ["Data Modeling", "Metrics Frameworks", "Self-serve Analytics", "Data Governance"],
  },
  {
    category: "AI & Agents",
    items: ["LLM Automation", "AI Agent Workflows", "Claude"],
  },
];

const community = [
  { role: "Keynote Speaker", org: "UC Davis — Privacy and Data Engineering", year: "Feb 2026" },
  { role: "Hackathon Judge", org: "Harvard / Duke / Georgia Tech", year: "2025" },
  { role: "Mentor", org: "Drexel & Kennesaw State", year: "Ongoing" },
];

const education = [
  { degree: "MS Business Analytics", school: "Drexel University" },
  { degree: "BS Engineering", school: "Amity University" },
  { degree: "Data Structures & Algorithms", school: "Udacity" },
];

export default function AboutPage() {
  return (
    <div className="page-enter pt-4">
      {/* Hero */}
      <section className="mb-10 sm:mb-16">
        <h1
          className="text-4xl sm:text-5xl leading-tight mb-4"
          style={{ fontFamily: "'DM Serif Display', serif", color: "#1a1816" }}
        >
          Data &amp; Analytics Engineer.
          <br />
          <em style={{ color: "#7a7670" }}>Systems thinker.</em>
        </h1>
        <p className="text-sm" style={{ color: "#7a7670", fontFamily: "'DM Mono', monospace" }}>
          8 years · Meta · Data Engineering, Analytics &amp; AI
        </p>
      </section>

      {/* Bio */}
      <section className="mb-10 sm:mb-16 space-y-4">
        <p style={{ color: "#1a1816" }}>
          Data &amp; Analytics Engineer with 6+ years building production-grade pipelines, scalable
          data models, and executive analytics infrastructure at Meta. An AI-first engineer, I&apos;ve
          delivered $14M in OPEX savings, pioneered cost measurement frameworks adopted org-wide, and
          engineered LLM-based automation that reduced audit turnaround by 70%.
        </p>
        <p style={{ color: "#1a1816" }}>
          I work within Meta&apos;s Privacy org, designing systems at the intersection of data
          reliability, regulatory compliance, and intelligent automation. Whether that&apos;s cutting
          pipeline runtimes, building self-serve metric layers, or wiring up AI agents to accelerate
          human workflows — I care most when the work creates leverage far beyond the immediate team.
        </p>
      </section>

      {/* Skills */}
      <section className="mb-10 sm:mb-16">
        <h2
          className="text-xs uppercase tracking-widest mb-6"
          style={{ color: "#7a7670", fontFamily: "'DM Mono', monospace" }}
        >
          Skills
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {skills.map(({ category, items }) => (
            <div key={category}>
              <p
                className="text-xs uppercase tracking-wider mb-2"
                style={{ color: "#c0392b", fontFamily: "'DM Mono', monospace" }}
              >
                {category}
              </p>
              <ul className="space-y-1">
                {items.map((item) => (
                  <li key={item} style={{ color: "#1a1816" }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Community */}
      <section className="mb-10 sm:mb-16">
        <h2
          className="text-xs uppercase tracking-widest mb-6"
          style={{ color: "#7a7670", fontFamily: "'DM Mono', monospace" }}
        >
          Community
        </h2>
        <ul className="space-y-3">
          {community.map(({ role, org, year }) => (
            <li key={org} className="flex items-start justify-between gap-4">
              <span style={{ color: "#1a1816" }}>
                {role} — <span style={{ color: "#7a7670" }}>{org}</span>
              </span>
              <span
                className="text-xs shrink-0 mt-1"
                style={{ color: "#7a7670", fontFamily: "'DM Mono', monospace" }}
              >
                {year}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Education */}
      <section className="mb-10 sm:mb-16">
        <h2
          className="text-xs uppercase tracking-widest mb-6"
          style={{ color: "#7a7670", fontFamily: "'DM Mono', monospace" }}
        >
          Education
        </h2>
        <ul className="space-y-3">
          {education.map(({ degree, school }) => (
            <li key={degree} className="flex items-start justify-between gap-4">
              <span style={{ color: "#1a1816" }}>{degree}</span>
              <span
                className="text-xs shrink-0 mt-1 text-right"
                style={{ color: "#7a7670", fontFamily: "'DM Mono', monospace" }}
              >
                {school}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
