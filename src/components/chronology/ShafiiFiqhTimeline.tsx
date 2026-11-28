import { people } from "@/data/chronology";
import { yearRange } from "@/lib/contemporaries";
import { DateLabel } from "./DateLabel";
import { PersonBiography } from "./PersonBiography";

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
    <div className="epoch-explorer shafii-chronology">
      <div className="epoch-timeline epoch-timeline--people shafii-timeline">
        <p className="epoch-timeline__note">Личности расположены по году смерти. Нажмите «Биография», чтобы открыть подробную карточку.</p>
        <ol className="epoch-timeline__list">
          {scholars.map(person => <li className="epoch-timeline__row" key={person.id}>
            <div className="epoch-timeline__date"><DateLabel date={person.death} label="Год смерти" /></div>
            <div className="epoch-timeline__entry">
              <span className="epoch-timeline__icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4" /><path d="M4 21v-2a8 8 0 0 1 16 0v2" /></svg></span>
              <PersonBiography person={person} />
            </div>
          </li>)}
        </ol>
      </div>
    </div>
  </>;
}
