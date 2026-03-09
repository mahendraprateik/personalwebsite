"use client";

const contacts = [
  {
    label: "Email",
    value: "prateikmahendra@gmail.com",
    href: "mailto:prateikmahendra@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/prateikmahendra",
    href: "https://www.linkedin.com/in/prateikmahendra/",
  },
];

export default function ContactPage() {
  return (
    <div className="page-enter pt-4">
      <h1
        className="text-4xl sm:text-5xl mb-4"
        style={{ fontFamily: "'DM Serif Display', serif", color: "#1a1816" }}
      >
        Let&apos;s talk.
      </h1>
      <p className="mb-12 text-sm" style={{ color: "#7a7670" }}>
        Open to conversations about data systems and speaking engagements.
      </p>

      <div className="divide-y" style={{ borderColor: "#e8e5df" }}>
        {contacts.map(({ label, value, href }) => (
          <div key={label} className="flex items-center justify-between py-5 gap-6">
            <span
              className="text-xs uppercase tracking-widest w-20 shrink-0"
              style={{ color: "#7a7670", fontFamily: "'DM Mono', monospace" }}
            >
              {label}
            </span>
            <a
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="text-sm transition-colors hover:opacity-60"
              style={{ color: "#1a1816" }}
            >
              {value}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
