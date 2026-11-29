const skillGroups = [
  {
    category: "AI & Prompt Engineering",
    skills: [
      "Prompt Engineering",
      "RAG",
      "AI Agents",
      "LLM Integration",
      "Document Classification & Field Extraction",
      "NLP",
      "Speech-to-Text",
      "Snowflake Cortex",
    ],
  },
  {
    category: "Backend & Core Programming",
    skills: [
      "Python",
      "Django",
      "FastAPI",
      "Node.js",
      "REST APIs",
      "OOP",
      "Problem-Solving & Analytical Thinking",
      "C++",
      "C#",
      "Java",
      "JavaScript / TypeScript",
    ],
  },
  {
    category: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    category: "Databases & Cloud",
    skills: ["SQL", "MongoDB", "Snowflake Cloud", "AWS (Basics)"],
  },
  {
    category: "Domain & Tools",
    skills: [
      "Healthcare AI Applications",
      "Git",
      "GitHub",
      "VS Code",
      "Visual Studio",
      "Streamlit",
      "Excel",
      "Word",
      "PowerPoint",
    ],
  },
  {
    category: "Libraries",
    skills: ["pandas", "NumPy"],
  },
];

export default function SkillsSection() {
  return (
    <section
      aria-labelledby="skills-title"
      className="section-wrap border-t border-white/[0.07]"
      id="skills"
    >
      <div className="section-grid">
        <div>
          <p className="section-kicker">03 / MY TOOLKIT</p>
          <h2 className="section-title" id="skills-title">
            Tools for
            <br />
            <span className="text-slate-500">good ideas.</span>
          </h2>
        </div>
        <div className="space-y-7 pt-2">
          {skillGroups.map((group) => (
            <div className="space-y-3" key={group.category}>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span className="skill-pill" key={skill}>
                    <span className="mr-2 text-lime">✳</span>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
