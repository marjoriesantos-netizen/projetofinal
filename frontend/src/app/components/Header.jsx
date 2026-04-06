import Link from "next/link";

export default function Header() {
  return (
    <header style={{ background: "#333", padding: "10px" }}>
      <nav style={{ display: "flex", gap: "15px" }}>
        <Link href="/" style={{ color: "#fff" }}>Home</Link>
        <Link href="/login" style={{ color: "#fff" }}>Login</Link>
        <Link href="/cadastro" style={{ color: "#fff" }}>Cadastro</Link>
      </nav>
    </header>
  );
}