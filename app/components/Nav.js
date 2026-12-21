import Link from "next/link";

export default function Nav() {
  return (
    <nav className="nav wrap">
      <Link href="/" className="brand">KL.SYS</Link>
      <div className="links">
        <Link href="/#about">About</Link>
        <Link href="/#projects">Projects</Link>
        <Link href="/#contact">Contact</Link>
      </div>
    </nav>
  );
}
