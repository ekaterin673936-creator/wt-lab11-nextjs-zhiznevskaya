import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <h1>Web-технологии</h1>
      <p>Обзорная работа по Next.js</p>
      <nav style={{ marginTop: "20px" }}>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li><Link href="/about">О приложении</Link></li>
          <li><Link href="/cars">Автопарк</Link></li>
          <li><Link href="/contacts">Контакты</Link></li>
        </ul>
      </nav>
    </main>
  );
}