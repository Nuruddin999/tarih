import type { Metadata } from "next";
import Link from "next/link";
import { ShafiiFiqhTimeline } from "@/components/chronology/ShafiiFiqhTimeline";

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
    <nav className="breadcrumbs" aria-label="Хлебные крошки"><Link href="/">Главная</Link><span aria-hidden="true"> / </span><Link href="/#collections">Тематические подборки</Link><span aria-hidden="true"> / </span><span aria-current="page">Шафиитский фикх</span></nav>
    <section className="scholar-intro">
      <p className="eyebrow">Тематическая подборка</p>
      <h1>Хронология шафиитского фикха</h1>
      <p>Путь мазхаба через поколения: от имама аш-Шафии и его учеников к факихам, чьи труды стали опорой шафиитской правовой традиции.</p>
      <p className="scholar-intro__note">Личности расположены по году смерти по хиджре. Это обзорная подборка ключевых имён, а не полный перечень шафиитских учёных. Источники указаны в тех карточках, для которых ссылки уже есть в базе проекта.</p>
    </section>
    <ShafiiFiqhTimeline />
    <footer className="site-footer"><Link href="/#collections">← К тематическим подборкам</Link></footer>
  </main>;
}
