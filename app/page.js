import fs from "node:fs";
import Link from "next/link";
import Nav from "./components/Nav";
import { projects } from "../data/projects";

export default function Home() {
  const hasCv = fs.existsSync("public/cv.pdf"); // button appears once the file is added
  return (
    <>
      <Nav />
      <main className="wrap">
        <header className="hero">
          <h1>&gt; KANZA LBASRI<span className="caret">_</span></h1>
          <p className="muted">Cybersecurity Student, Security Engineering &amp; Technology</p>
          <p>Building practical projects at the intersection of cybersecurity, infrastructure and development.</p>
          <div className="links">
            <a className="btn" href="#projects">View projects</a>
            {hasCv && <a className="btn" href="/cv.pdf" download>Download CV</a>}
          </div>
        </header>

        <section id="about">
          <h2>About</h2>
          <p>Second-year cybersecurity student in Ouarzazate, Morocco. I build labs to understand how attacks work and how to detect them.</p>
          <p className="muted">My work covers security monitoring, Linux and scripting.</p>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          {projects.map((p) => (
            <article className="card" key={p.slug}>
              <p className="muted">{p.kicker}</p>
              <h3><Link href={`/projects/${p.slug}`}>{p.name}</Link></h3>
              <p>{p.text}</p>
              <ul className="tags">{p.tools.map((t) => <li key={t}>{t}</li>)}</ul>
            </article>
          ))}
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p><a href="mailto:kanzalbasri07@gmail.com">kanzalbasri07@gmail.com</a></p>
          <p><a href="https://www.linkedin.com/in/kanza-lbasri-137550337/">LinkedIn</a></p>
          <p><a href="https://github.com/KANZALBASRI">GitHub</a></p>
        </section>
      </main>
    </>
  );
}
