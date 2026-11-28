import { people } from "@/data/chronology";
import { yearRange } from "@/lib/contemporaries";
import { PersonCard } from "./PersonCard";

// Key transmitters and authors from the existing, source-linked chronology.
// This is a curated path through the school, not an exhaustive tabaqat list.
const scholars = [
  "shafii",
  "muzani",
  "shirazi",
  "juwayni",
  "ghazali",
  "rafii",
  "nawawi",
  "subki",
  "ansari",
  "haytami",
  "ramli",
].map(id => people[id]).filter(Boolean).sort((a, b) => {
  const aYear = yearRange(a.death.hijri)?.[0] ?? Infinity;
  const bYear = yearRange(b.death.hijri)?.[0] ?? Infinity;
  return aYear - bYear;
});

export function ShafiiFiqhTimeline() {
  return <>
    <p className="shafii-count">На шкале — {scholars.length} ключевых учёных; порядок задан по году смерти по хиджре.</p>
    <ol className="scholar-timeline shafii-timeline">
      {scholars.map(person => <li key={person.id}>
        <div className="scholar-timeline__date"><span>Год смерти</span><strong>{person.death.hijri}</strong><small>{person.death.gregorian}</small></div>
        <PersonCard person={person} />
        {person.sources?.length ? <ul className="shafii-timeline__sources" aria-label={`Источники о личности: ${person.name}`}>
          {person.sources.map((source, index) => <li key={`${source.url ?? source.title}-${index}`}>{source.url ? <a href={source.url} target="_blank" rel="noreferrer">Источник: {source.title}</a> : <span>Источник: {source.title}</span>}</li>)}
        </ul> : null}
      </li>)}
    </ol>
  </>;
}
