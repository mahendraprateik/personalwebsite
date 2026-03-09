"use client";

import { useState } from "react";

const jobs = [
  {
    company: "Meta",
    role: "Data Engineer, Privacy",
    period: "2022 – Present",
    location: "Menlo Park, CA",
    bullets: [
      <>Platform migration completed in <Stat>9 months</Stat> vs. projected <Stat>18 months</Stat> — delivered <Stat>$14M</Stat> in OPEX savings, recognized as Risk org&apos;s <Stat>Top 10 Wins</Stat></>,
      <>Built LLM-based automation generating assessor reports — cut turnaround by <Stat>70%</Stat>, enabling faster <Stat>regulatory audit</Stat> responses</>,
      <>Designed cross-org productivity metric + self-serve analytics layer — saved <Stat>13 engineering weeks</Stat>, drove <Stat>10% efficiency lift</Stat>, adopted as monthly exec metric</>,
      <>Conducted bottleneck analysis across Privacy Infrastructure — directly informed <Stat>H2 AI investment priorities</Stat> for exec leadership</>,
      <>Engineered cross-app soft match detection pipelines — reduced runtime by <Stat>73%</Stat>, prevents <Stat>multi-million-dollar regulatory exposure</Stat></>,
      <>Mentored <Stat>5</Stat> engineers, authored DE docs, <Stat>200+</Stat> code reviews, <Stat>30</Stat> technical screens</>,
    ],
  },
  {
    company: "Deloitte / Facebook",
    role: "Data Engineer (Contract)",
    period: "2019 – 2022",
    location: "Menlo Park, CA",
    bullets: [
      <>Scaled pipelines for <a href="https://tech.facebook.com/engineering/2021/7/population-density-maps/" target="_blank" rel="noopener noreferrer" style={{ color: "#c0392b" }} className="hover:opacity-60">Population Density Maps</a> across <Stat>200+</Stat> geographies — supporting humanitarian &amp; public health planning</>,
      <>Automated geospatial uploads to <Stat>AWS</Stat> — enabled <Stat>1M+</Stat> downloads for humanitarian relief organizations</>,
      <>Ingested <Stat>50+ TB</Stat> of satellite imagery — drove <Stat>35%</Stat> false positive reduction for <a href="https://ai.meta.com/blog/how-maps-built-with-facebook-ai-can-help-with-covid-19-vaccine-delivery/" target="_blank" rel="noopener noreferrer" style={{ color: "#c0392b" }} className="hover:opacity-60">COVID-19 vaccine delivery planning maps</a></>,
    ],
  },
  {
    company: "Deloitte",
    role: "Data Scientist / Analytics Consultant",
    period: "Mar – Jul 2019",
    location: "Philadelphia, PA",
    bullets: [
      <>Built ARIMA pipelines forecasting patient movement across <Stat>700+</Stat> treatment codes — surfaced via <Stat>dynamic dashboards</Stat> to support operational planning</>,
    ],
  },
  {
    company: "Comcast",
    role: "Data Science Developer",
    period: "May – Dec 2018",
    location: "Philadelphia, PA",
    bullets: [
      <>Built ML system to classify network traffic patterns and detect anomalies in real time — integrated <Stat>Slack API</Stat> alerting for ops response</>,
      <>Reduced pipeline runtime by <Stat>90%</Stat> through parallelisation</>,
    ],
  },
];

function Stat({ children }: { children: React.ReactNode }) {
  return <span style={{ color: "#c0392b" }}>{children}</span>;
}

function JobCard({ company, role, period, location, bullets }: (typeof jobs)[0]) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="py-6 pl-5 pr-1 transition-all duration-200 cursor-default"
      style={{
        borderLeft: `3px solid ${hovered ? "#c0392b" : "transparent"}`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
        <h2
          className="text-2xl"
          style={{ fontFamily: "'DM Serif Display', serif", color: "#1a1816" }}
        >
          {company}
        </h2>
        <span
          className="text-xs"
          style={{ color: "#7a7670", fontFamily: "'DM Mono', monospace" }}
        >
          {period}
        </span>
      </div>

      <p
        className="text-sm mb-1"
        style={{ color: "#7a7670", fontFamily: "'DM Mono', monospace" }}
      >
        {role}
      </p>
      <p
        className="text-xs mb-4"
        style={{ color: "#7a7670", fontFamily: "'DM Mono', monospace" }}
      >
        {location}
      </p>

      <ul className="space-y-2">
        {bullets.map((b, i) => (
          <li key={i} className="flex gap-3 text-sm" style={{ color: "#1a1816" }}>
            <span style={{ color: "#c0392b", flexShrink: 0 }}>—</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function WorkPage() {
  return (
    <div className="page-enter pt-4">
      <h1
        className="text-3xl sm:text-4xl mb-8 sm:mb-12"
        style={{ fontFamily: "'DM Serif Display', serif", color: "#1a1816" }}
      >
        Work
      </h1>

      <div className="divide-y" style={{ borderColor: "#e8e5df" }}>
        {jobs.map((job) => (
          <JobCard key={job.company + job.period} {...job} />
        ))}
      </div>
    </div>
  );
}
