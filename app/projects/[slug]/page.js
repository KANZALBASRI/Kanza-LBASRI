import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "../../components/Nav";
import { projects } from "../../../data/projects";

const find = (slug) => projects.find((p) => p.slug === slug);

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const p = find((await params).slug);
  return { title: p ? `${p.name} | Kanza Lbasri` : "Project" };
}

export default async function ProjectPage({ params }) {
  const p = find((await params).slug);
  if (!p) notFound();
  return (
    <>
      <Nav />
      <main className="wrap">
        <header className="hero">
          <Link href="/#projects">Back to projects</Link>
          <h1>{p.name}</h1>
          <ul className="tags">{p.tools.map((t) => <li key={t}>{t}</li>)}</ul>
        </header>
        <section><h2>Objective</h2><p>{p.objective}</p></section>
        <section><h2>Approach</h2><ul className="steps">{p.approach.map((s) => <li key={s}>{s}</li>)}</ul></section>
        {p.result && <section><h2>Result</h2><p>{p.result}</p></section>}
        <section><h2>Repository</h2><a href={`https://github.com/KANZALBASRI/${p.repo}`}>{p.repo}</a></section>
      </main>
    </>
  );
}
