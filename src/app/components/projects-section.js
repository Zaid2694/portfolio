import ArrowIcon from "./arrow-icon";

const projects = [
  {
    number: "01",
    category: "TEAM PROJECT / AI DOCUMENT AUTOMATION",
    title: "AI-Powered Intelligent Document Management System",
    description:
      "Worked in a three-person team on a cloud platform for classifying invoices, purchase orders, and bank receipts, extracting key fields, summarizing documents, and answering natural-language questions. Contributed pdfplumber text extraction and LLM workflows with Python, Streamlit, and Snowflake Cortex AI, with structured exports to reduce manual review.",
    stack: ["Python", "Streamlit", "Snowflake Cortex AI", "pdfplumber"],
    github: "",
    accent: "violet",
  },
  {
    number: "02",
    category: "AI VIDEO & MEETING ASSISTANT",
    title: "AI Video Assistant With RAG",
    description:
      "Built an AI assistant that transcribes and translates English and Hinglish audio or YouTube videos, summarizes meetings, extracts action items, and enables RAG-powered question answering.",
    stack: ["Streamlit", "LangChain", "RAG", "ChromaDB", "Whisper", "Groq"],
    github: "https://github.com/Zaid2694/AI-Video-Assistant-With-RAG-",
    accent: "lime",
  },
  {
    number: "03",
    category: "AI AGENT",
    title: "AI Agent Projects",
    description:
      "Developed LangChain and Gemini-based AI agents with web search, function calling, tool use, and book-search workflows through an interactive terminal interface.",
    stack: ["LangChain", "Google Gemini", "Python", "Function Calling"],
    github: "https://github.com/Zaid2694/ai-agent-projects",
    accent: "violet",
  },
  {
    number: "04",
    category: "STUDENT MANAGEMENT",
    title: "Student Management System",
    description:
      "Built a responsive student records app with a Next.js frontend and JSON Server REST API, supporting create, read, update, and delete operations.",
    stack: ["Next.js", "JSON Server", "REST API", "CRUD"],
    github: "https://github.com/Zaid2694/Student-Management-System",
    accent: "lime",
  },
  {
    number: "05",
    category: "BLOG APPLICATION",
    title: "Blogger Using React",
    description:
      "Built a responsive React blog app for browsing posts, reading individual articles, and creating or deleting posts, with routing and API requests.",
    stack: ["React", "Bootstrap 5", "React Router", "Axios"],
    github: "https://github.com/Zaid2694/BloggerUsingReact",
    accent: "orange",
  },
];

export default function ProjectsSection() {
  return (
    <section
      aria-labelledby="work-title"
      className="section-wrap border-t border-white/[0.07]"
      id="projects"
    >
      <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="section-kicker">02 / SELECTED WORK</p>
          <h2 className="section-title" id="work-title">
            Things I&apos;ve <span className="text-slate-500">worked on.</span>
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-6 text-slate-500">
          AI and full-stack projects from my CV, built around practical user
          problems.
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            className={`project-card project-card-${project.accent}`}
            key={project.number}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-slate-500">
                / {project.number}
              </span>
              <ArrowIcon diagonal />
            </div>
            <div aria-hidden="true" className="project-preview">
              <div className="preview-window">
                <div className="flex gap-1.5">
                  <span className="window-dot bg-white/20" />
                  <span className="window-dot bg-white/20" />
                  <span className="window-dot bg-white/20" />
                </div>
                <div className="preview-content">
                  <span className="preview-line preview-line-long" />
                  <span className="preview-line preview-line-medium" />
                  <span className="preview-block" />
                </div>
              </div>
            </div>
            <p className="project-category">{project.category}</p>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white">
              {project.title}
            </h3>
            <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-400">
              {project.description}
            </p>
            <ul
              aria-label={`${project.title} technologies`}
              className="mt-6 flex flex-wrap gap-2"
            >
              {project.stack.map((item) => (
                <li className="tag" key={item}>
                  {item}
                </li>
              ))}
            </ul>
            {project.github ? (
              <a
                className="text-link mt-6"
                href={project.github}
                rel="noreferrer"
                target="_blank"
              >
                Explore project <ArrowIcon diagonal />
              </a>
            ) : (
              <span className="mt-6 inline-block text-sm font-semibold text-slate-500">
                Team project - no public repository
              </span>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
