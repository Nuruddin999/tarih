import type { Metadata } from "next";
import Link from "next/link";
import { ShafiiFiqhTimeline } from "@/components/chronology/ShafiiFiqhTimeline";
import { DateLabel } from "@/components/chronology/DateLabel";

export const metadata: Metadata = {
  title: "Шафиитский фикх — Исламская хронология",
  description: "Хронология имама аш-Шафии, его учеников и выдающихся факихов шафиитского мазхаба.",
  alternates: { canonical: "/collections/shafii-fiqh/" },
  openGraph: {
    title: "Шафиитский фикх",
    description: "Учёные и развитие шафиитского мазхаба на временной шкале.",
    url: "/collections/shafii-fiqh/",
  },
};

export default function ShafiiFiqhPage() {
  return <main className="chronology scholars-page shafii-page">
    <header className="site-header"><Link href="/" className="brand">Люди и эпохи</Link><Link href="/#collections">Все подборки</Link></header>
    <nav className="breadcrumbs" aria-label="Хлебные крошки">
      <ol>
        <li><Link href="/">Главная</Link></li>
        <li aria-hidden="true"><svg viewBox="0 0 16 16" fill="none"><path d="m6 3 5 5-5 5" /></svg></li>
        <li><Link href="/#collections">Тематические подборки</Link></li>
        <li aria-hidden="true"><svg viewBox="0 0 16 16" fill="none"><path d="m6 3 5 5-5 5" /></svg></li>
        <li aria-current="page">Шафиитский фикх</li>
      </ol>
    </nav>
    <section className="epoch-intro shafii-intro">
      <p className="eyebrow">Тематическая подборка</p>
      <DateLabel date={{ hijri: "150–1406 гг. х.", gregorian: "VIII–XX вв." }} large />
      <h1>Хронология шафиитского фикха</h1>
      <p>Путь мазхаба через поколения: от имама аш-Шафии и его учеников к факихам, чьи труды стали опорой шафиитской правовой традиции.</p>
    </section>
    <ShafiiFiqhTimeline />
    <p className="shafii-source">Справочник «Генеалогия оригинального текста “Аль-Мухаззаб”» содержит четыре периода и 58 учёных до эпохи аш-Ширази (478 г. х.). Поздние учёные, комментаторы и редакторы добавлены отдельно по биографическим источникам. Годы рождения указаны там, где их удалось установить; спорные даты отмечены. Даты создания большинства книг в справочнике не приведены, поэтому список книг расположен по годам смерти авторов.</p>
    <footer className="site-footer"><Link href="/#collections">← К тематическим подборкам</Link></footer>
  </main>;
}
