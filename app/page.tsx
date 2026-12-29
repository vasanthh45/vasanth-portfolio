import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Github,
  Linkedin,
  MapPin,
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
function Social() {
  return (
    <div className="social">
      <a href={p.github} target="_blank" rel="noopener noreferrer">
        <Github size={17} />
        GitHub
      </a>
      <a href={p.linkedin} target="_blank" rel="noopener noreferrer">
        <Linkedin size={17} />
        LinkedIn
      </a>
    </div>
  );
}
export default function Home() {
  const job = p.experience;
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <main className="wrap" id="main">
        <section id="home">
          <div className="intro">
            <div className="role">{p.title}</div>
            <h1>
              Building software.
              <br />
              <em>Making AI useful.</em>
            </h1>
            <p>{p.intro}</p>
            <div className="actions">
              <a className="primary" href="#work">
                Explore My Work <ArrowDown size={17} />
              </a>
              <a href="#contact">
                Contact <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
          <aside>
            <Image
              priority
              src={p.profileImage}
              width={750}
              height={937}
              alt="Vasanth P"
            />
            <div className="location">
              <MapPin size={15} /> Madurai, India
            </div>
            <Social />
          </aside>
          <div className="availability">
            <strong>Open to internships and fresher opportunities</strong>
            <span>Available to join immediately</span>
            <span>Open to relocation across India</span>
            <span>{p.workPreference}</span>
            <span>Class of {p.education.year}</span>
          </div>
        </section>
        <section id="work">
          <h2>
            Selected <em>work.</em>
          </h2>
          {projects.map((project) => (
            <article key={project.name}>
              <div>
                <h3>{project.name}</h3>
                <h4>{project.title}</h4>
                <p>{project.description}</p>
                <div className="tech">{project.tech.join(" · ")}</div>
                <div className="actions">
                  {project.demo && (
                    <External url={project.demo} label="View Live Demo" />
                  )}
                  <External url={project.repo} label="View Source Code" />
                </div>
                {project.demo && (
                  <small>
                    Educational demo. Verify recommendations against official
                    OPNsense documentation. The app may need time to wake up.
                  </small>
                )}
              </div>
              <Gallery name={project.name} images={project.images} />
              <details>
                <summary>
                  Engineering case study <Plus size={20} />
                </summary>
                <div className="study">
                  <div>
                    <h4>Problem</h4>
                    <p>{project.problem}</p>
                  </div>
                  <div>
                    <h4>Engineering decisions</h4>
                    <p>{project.solution}</p>
                  </div>
                </div>
                <h4>Architecture</h4>
                <Flow steps={project.flow} />
                <h4>Testing and limitations</h4>
                <p>{project.results}</p>
              </details>
            </article>
          ))}
        </section>
        <section id="about" className="split">
          <h2>
            About <em>me.</em>
          </h2>
          <div>
            {p.about.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <h3>Education</h3>
            <b>{p.education.degree}</b>
            <p>
              {p.education.college} · Expected {p.education.year}
            </p>
            <p>Languages · {p.languages.join(" and ")}</p>
          </div>
        </section>
        <section id="experience" className="split">
          <h2>
            Experience<em>.</em>
          </h2>
          <div>
            <h3>{job.role}</h3>
            <b>
              {job.company} · {job.location} · {job.duration}
            </b>
            <ul>
              {job.tasks.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            {["Recognition", "Certifications"].map((title, i) => (
              <div key={title}>
                <h3>{title}</h3>
                {(i ? p.certificates : p.awards).map((item) => (
                  <div className="row" key={item.name}>
                    <b>{item.name}</b>
                    <span>{item.issuer}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
        <section id="skills" className="split">
          <h2>
            Technical <em>skills.</em>
          </h2>
          <div>
            {Object.entries(p.skills).map(([category, skills]) => (
              <div className="row" key={category}>
                <b>{category}</b>
                <span>{skills.join(", ")}</span>
              </div>
            ))}
          </div>
        </section>
        <section id="contact">
          <h2>
            Let’s talk about
            <br />
            <em>what we can build.</em>
          </h2>
          <div className="email">
            <a href={"mailto:" + p.email}>{p.email}</a>
            <CopyEmail />
          </div>
          <p>
            {p.availability}
            <br />
            {p.locationStatement} · {p.workPreference}
          </p>
          <Social />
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
