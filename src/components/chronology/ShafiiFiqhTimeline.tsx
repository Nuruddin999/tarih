"use client";

import { useEffect, useRef, useState } from "react";
import { shafiiBooks, shafiiPeriods, shafiiScholars } from "@/data/shafii-fiqh";
import { DateLabel } from "./DateLabel";

function TimelineIcon({ book = false }: { book?: boolean }) {
  return <span className="epoch-timeline__icon" aria-hidden="true">
    {book ? <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" /><path d="M4 5.5v16M8 7h8M8 11h8" /></svg>
      : <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4" /><path d="M4 21v-2a8 8 0 0 1 16 0v2" /></svg>}
  </span>;
}

function ScholarBiography({ scholar }: { scholar: (typeof shafiiScholars)[number] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return <>
    <div className="epoch-timeline__person">
      <h3>{scholar.name}</h3>
      <p>{scholar.detail}</p>
      <button className="epoch-timeline__more" type="button" onClick={() => setIsOpen(true)}>Подробнее</button>
    </div>
    {isOpen && <dialog ref={dialogRef} className="person-biography-dialog" aria-labelledby={`shafii-scholar-title-${scholar.id}`} onCancel={event => { event.preventDefault(); setIsOpen(false); }}>
      <div className="person-biography-dialog__backdrop" aria-hidden="true" />
      <div className="person-biography-dialog__panel">
        <header className="person-biography-dialog__header">
          <h2 id={`shafii-scholar-title-${scholar.id}`}>Личность</h2>
          <button className="person-biography-dialog__close" type="button" aria-label="Закрыть карточку" onClick={() => setIsOpen(false)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
        </header>
        <div className="person-biography-dialog__body">
          <article className="person">
            <div className="person__info"><h3 className="person__name">{scholar.name}</h3><p className="person__description">{scholar.detail}</p></div>
            <div className="person__dates">
              {scholar.birthYear && <DateLabel label="Год рождения" date={{ hijri: `${scholar.birthYear} г. х.`, gregorian: "" }} />}
              <DateLabel label="Год смерти" date={{ hijri: `${scholar.deathYear} г. х.`, gregorian: "" }} />
            </div>
            {scholar.birthNote && <p className="person__date-note">{scholar.birthNote}</p>}
            {scholar.birthSource && <p className="shafii-scholar-source"><a href={scholar.birthSource} target="_blank" rel="noreferrer">Источник даты рождения</a></p>}
          </article>
        </div>
      </div>
    </dialog>}
  </>;
}

export function ShafiiFiqhTimeline() {
  const [view, setView] = useState<"events" | "people" | "books">("people");
  const panelId = "shafii-collection-content";

  return <div className="epoch-explorer shafii-chronology">
    <div className="period-views" role="group" aria-label="Содержимое подборки шафиитского фикха">
      <button type="button" aria-pressed={view === "events"} aria-controls={panelId} onClick={() => setView("events")}>События <span>{shafiiPeriods.length}</span></button>
      <button type="button" aria-pressed={view === "people"} aria-controls={panelId} onClick={() => setView("people")}>Личности <span>{shafiiScholars.length}</span></button>
      <button type="button" aria-pressed={view === "books"} aria-controls={panelId} onClick={() => setView("books")}>Книги <span>{shafiiBooks.length}</span></button>
    </div>
    {view === "events" ? <div id={panelId} className="epoch-timeline epoch-timeline--people shafii-timeline shafii-periods-timeline">
      <p className="epoch-timeline__note">В справочнике выделены четыре периода развития шафиитской школы.</p>
      <ol className="epoch-timeline__list">
        {shafiiPeriods.map(period => <li className="epoch-timeline__row" key={period.id}>
          <div className="epoch-timeline__date"><DateLabel date={{ hijri: period.date, gregorian: "" }} label="Период" /></div>
          <div className="epoch-timeline__entry"><TimelineIcon book />
            <article className="shafii-period">
              <h3>{period.title}</h3>
              <p>{period.description}</p>
              {period.scholarIds?.length ? <ul className="shafii-period__scholars" aria-label="Учёные этого периода">
                {period.scholarIds.map(id => {
                  const scholar = shafiiScholars.find(item => item.id === id);
                  return scholar ? <li key={scholar.id}>{scholar.name}<span>{scholar.deathYear} г. х.</span></li> : null;
                })}
              </ul> : null}
            </article>
          </div>
        </li>)}
      </ol>
    </div> : view === "people" ? <div id={panelId} className="epoch-timeline epoch-timeline--people shafii-timeline">
      <ol className="epoch-timeline__list">
        {shafiiScholars.map(scholar => <li className="epoch-timeline__row" key={scholar.id}>
          <div className="epoch-timeline__date">
            {scholar.birthYear && <div className="shafii-birth"><span>Рождение</span><strong>{scholar.birthYear} г. х.</strong></div>}
            <DateLabel date={{ hijri: `${scholar.deathYear} г. х.`, gregorian: "" }} label="Смерть" />
          </div>
          <div className="epoch-timeline__entry"><TimelineIcon /><ScholarBiography scholar={scholar} /></div>
        </li>)}
      </ol>
    </div> : <div id={panelId} className="epoch-timeline epoch-timeline--people shafii-timeline shafii-books-timeline">
      <ol className="epoch-timeline__list">
        {shafiiBooks.map(book => <li className="epoch-timeline__row" key={`${book.author}-${book.title}`}>
          <div className="epoch-timeline__date"><DateLabel date={{ hijri: `${book.authorDeathYear} г. х.`, gregorian: "" }} label="Год смерти автора" /></div>
          <div className="epoch-timeline__entry"><TimelineIcon book />
            <article className="shafii-book">
              <h3>{book.title}</h3>
              <p className="shafii-book__author">{book.authorName}</p>
              {book.source && <p className="shafii-scholar-source"><a href={book.source} target="_blank" rel="noreferrer">Источник: Islamweb</a></p>}
            </article>
          </div>
        </li>)}
      </ol>
    </div>}
  </div>;
}
