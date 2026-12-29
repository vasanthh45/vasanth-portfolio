import Image from "next/image";
import {
  ArrowDown,
  Phone,
  ArrowUpRight,
  ArrowUp,
  Github,
  Linkedin,
  CornerDownRight,
  ArrowRight,
  GraduationCap,
  BriefcaseBusiness,
  Plus,
} from "lucide-react";
import { portfolio as p, projects } from "../lib/portfolio";
import { Nav, Gallery, Flow, CopyEmail } from "../components/Interactive";
function External({ url, label }: { url: string; label: string }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer">
      {label}
      <ArrowUpRight size={16} />
    </a>
  );
}
function Social({ contact = false }: { contact?: boolean }) {
  return (
    <div className="social">
      <a href={p.github} target="_blank" rel="noopener noreferrer">
        <Github size={17} />
        {contact ? "View GitHub" : "GitHub"}
      </a>
      <a href={p.linkedin} target="_blank" rel="noopener noreferrer">
        <Linkedin size={17} />
        {contact ? "Connect on LinkedIn" : "LinkedIn"}
      </a>
    </div>
  );
}
function Project({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className={project.demo ? "retrieval" : "voice"}>
      <div className="overview">
        <div className="label">
          {project.demo
            ? "Document retrieval / RAG"
            : "Real-time voice systems"}
        </div>
        <h3>{project.name}</h3>
        <h4>{project.title}</h4>
        <p>{project.description}</p>
        <div className="actions">
          {project.demo && (
            <External url={project.demo} label="View Live Demo" />
          )}
          <External url={project.repo} label="View Source Code" />
        </div>
        <small>
          {project.demo
            ? "Educational demo. Check recommendations against official OPNsense documentation. The app may take time to wake up."
            : "Local application screenshot. Live voice sessions require configured services."}
        </small>
      </div>
      <Gallery images={project.images} name={project.name} />
      {project.demo && (
        <div className="pipeline">
          <h4>How an answer is built</h4>
          <Flow steps={project.flow} />
        </div>
      )}
      <details>
        <summary>
          Explore the engineering <Plus size={19} />
        </summary>
        <div className="study">
          <div>
            <h4>Problem</h4>
            <p>{project.problem}</p>
          </div>
          <div>
            <h4>Design decisions</h4>
            <p>{project.solution}</p>
          </div>
        </div>
        {!project.demo && (
          <>
            <h4>Voice and tool flow</h4>
            <Flow steps={project.flow} />
          </>
        )}
        <h4>Testing and limitations</h4>
        <p>{project.results}</p>
        <div className="stack">{project.tech.join(" / ")}</div>
      </details>
    </article>
  );
}
const reasoning = [
  [
    "Understand",
    "What happens when a speaker interrupts an answer?",
    "Which instructions can the official guides support?",
  ],
  [
    "Design",
    "Keep audio in LiveKit and let a Python agent call weather and search tools.",
    "Retrieve three passages before asking the model to draft an answer.",
  ],
  [
    "Test",
    "Mock provider failures and check room isolation. Check turn timing separately in live sessions.",
    "Validate citations and quoted text, then review answers against required facts.",
  ],
  [
    "Improve",
    "Treat reconnects, idle timeouts and cleanup as part of the conversation.",
    "Review retrieval misses separately from incorrect answers that cite relevant text.",
  ],
];
export default function Home() {
  const job = p.experience;
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <section id="home" className="wrap">
          <div className="mast">
            <div className="author">
              <Image
                priority
                src={p.profileImage}
                width={750}
                height={937}
                alt="Vasanth P"
              />
              <div>
                <b>{p.name}</b>
                <p>{p.title}</p>
              </div>
            </div>
            <div className="status">
              <strong>Available immediately</strong>
              <p>Open to internships and fresher opportunities</p>
            </div>
          </div>
          <h1>
            Understanding the problem.{" "}
            <span>
              <CornerDownRight aria-hidden="true" strokeWidth={1.75} />
              Engineering the solution.
            </span>
          </h1>
          <div className="lead">
            <p>{p.intro}</p>
            <div>
              <div className="actions">
                <a href="#work" className="primary">
                  Selected work <ArrowDown size={18} />
                </a>
                <a href="#contact">
                  Contact <ArrowUpRight size={17} />
                </a>
              </div>
              <Social />
            </div>
          </div>
        </section>
        <section id="work" className="wrap">
          <div className="index">
            <h2>Engineering in progress</h2>
            <div>
              <a href="#jarvis">
                JARVIS <ArrowDown size={14} />
              </a>
              <a href="#supportlens">
                SupportLens <ArrowDown size={14} />
              </a>
            </div>
          </div>
          {projects.map((project) => (
            <div id={project.name.toLowerCase()} key={project.name}>
              <Project project={project} />
            </div>
          ))}
        </section>
        <section className="notebook">
          <div className="wrap">
            <h2>The thinking behind the build</h2>
            <div className="matrix">
              <div className="columns">
                <b>JARVIS</b>
                <b>SupportLens</b>
              </div>
              {reasoning.map(([stage, voice, docs]) => (
                <div className="decision" key={stage}>
                  <h3>
                    {stage}
                    <ArrowRight size={19} />
                  </h3>
                  <p>
                    <b>JARVIS</b>
                    {voice}
                  </p>
                  <p>
                    <b>SupportLens</b>
                    {docs}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <div className="wrap">
          <section id="about">
            <div className="label">About me</div>
            <h2>More than making it work.</h2>
            <div>
              {p.about.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </section>
          <section id="experience">
            <h2>Experience &amp; education</h2>
            <div className="timeline">
              <div>
                <BriefcaseBusiness />
                <small>
                  {job.duration} · {job.location}
                </small>
                <h3>{job.role}</h3>
                <b>{job.company}</b>
                <ul>
                  {job.tasks.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div>
                <GraduationCap />
                <small>Expected graduation: {p.education.year}</small>
                <h3>{p.education.degree}</h3>
                <p>{p.education.college}</p>
                <p>Languages: {p.languages.join(" and ")}</p>
              </div>
            </div>
            <div className="recognition">
              <div>
                <h3>Recognition</h3>
                {p.awards.map((a) => (
                  <p key={a.name}>
                    <strong>{a.name}</strong>
                    {a.issuer}
                  </p>
                ))}
              </div>
              <div>
                <h3>Certifications</h3>
                {["Oracle", "Infosys Springboard"].map((issuer) => (
                  <p key={issuer}>
                    <strong>{issuer}</strong>
                    {p.certificates
                      .filter((c) => c.issuer === issuer)
                      .map((c) => c.name)
                      .join(" · ")}
                  </p>
                ))}
              </div>
            </div>
          </section>
          <section id="skills">
            <div className="label">Technical skills</div>
            <h2>From Python to retrieval.</h2>
            <div className="tools">
              {Object.entries(p.skills).map(([category, items]) => (
                <div key={category}>
                  <h3>{category}</h3>
                  <p>
                    {items.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
        <section id="contact">
          <div className="wrap">
            <div className="label">Contact</div>
            <h2>Let’s talk software.</h2>
            <p>
              Thanks for stopping by. Interested in my work? I’d be happy to
              connect.
            </p>
            <div className="email">
              <a
                aria-label={"Send an email to " + p.email}
                href={"mailto:" + p.email}
              >
                {p.email}
              </a>
              <CopyEmail />
              <a className="phone" href={"tel:" + p.phone.replaceAll(" ", "")}>
                <Phone size={21} aria-hidden="true" />
                {p.phone}
              </a>
            </div>
            <div className="closing">
              <p>
                {p.availability} · {p.workPreference}
                <br />
                {p.locationStatement}
              </p>
              <Social contact />
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap">
        © {new Date().getFullYear()} {p.name}
        <a href="#home">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </>
  );
}
