"use client";

import { useEffect, useRef, useState } from "react";
import { people, periods, categoryLabels } from "@/data/chronology";
import { events } from "@/data/events";
import { uniquePeriodPeople } from "@/lib/uniquePeriodPeople";
import type { PersonCategory } from "@/types/chronology";
import { PeriodSection } from "./PeriodSection";
import { ComparisonPanel } from "./ComparisonPanel";
import { MobileFilters } from "./MobileFilters";
import { MobilePeriodNavigation } from "./MobilePeriodNavigation";

const everyone = Object.entries(people).sort((a, b) => a[1].name.localeCompare(b[1].name, "ru"));
// Assign people before applying search/category filters, so their era stays stable.
const periodsWithUniquePeople = uniquePeriodPeople(periods);

export function ChronologyExplorer({ periodId }: { periodId?: string }) {
  useEffect(() => {
    if (periodId) setQuery("");
  }, [periodId]);
  const [category, setCategory] = useState<PersonCategory | "all">("all");
  const [eventFilter, setEventFilter] = useState("all");
  useEffect(() => setEventFilter("all"), [periodId]);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("");
  const [isFiltering, setIsFiltering] = useState(false);
  const [pendingPeriod, setPendingPeriod] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const filterTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (filterTimer.current !== null) clearTimeout(filterTimer.current);
  }, []);

  function changeCategory(next: PersonCategory | "all", resetQuery = false, scrollToResults = true) {
    if (filterTimer.current !== null) clearTimeout(filterTimer.current);
    setCategory(next);
    if (resetQuery) setQuery("");
    setIsFiltering(true);

    filterTimer.current = setTimeout(() => {
      setIsFiltering(false);
      filterTimer.current = null;
      if (!scrollToResults) return;
      if (window.matchMedia("(min-width: 1024px)").matches) return;
      resultsRef.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
        block: "start",
      });
    }, 250);
  }

  const normalized = query.trim().toLocaleLowerCase("ru").replaceAll("ё", "е");
  const periodPeopleIds = periodId
    ? new Set(periodsWithUniquePeople.find(period => period.id === periodId)?.groups.flatMap(group => group.people.map(entry => entry.personId)) ?? [])
    : null;
  const eventFilterOptions = periods.find(period => period.id === periodId)?.eventFilters ?? [];
  useEffect(() => {
    if (!periodId) return;
    const filterId = new URLSearchParams(window.location.search).get("eventFilter");
    if (filterId && eventFilterOptions.some(option => option.id === filterId)) {
      setEventFilter(filterId);
    }
  }, [periodId, eventFilterOptions]);

  function selectEventFilter(filterId: string) {
    setEventFilter(filterId);
    const url = new URL(window.location.href);
    if (filterId === "all") url.searchParams.delete("eventFilter");
    else url.searchParams.set("eventFilter", filterId);
    window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
  }
  const categoryOptions = periodPeopleIds
    ? [...new Set([...periodPeopleIds].flatMap(key => people[key]?.categories ?? []))].sort((a, b) => categoryLabels[a].localeCompare(categoryLabels[b], "ru"))
    : (Object.keys(categoryLabels) as PersonCategory[]);
  const matches = (key: string, filter: PersonCategory | "all" = category, search = normalized) => {
    const person = people[key];
    return person && (filter === "all" || person.categories?.includes(filter)) &&
      `${person.name} ${person.cities.join(" ")}`.toLocaleLowerCase("ru").replaceAll("ё", "е").includes(search);
  };
  const filterEvents = (search = normalized, eventFilterId = eventFilter) => events.filter(event => {
    if (periodId && event.periodId !== periodId) return false;
    if (eventFilterId !== "all" && !event.eventFilterIds?.includes(eventFilterId)) return false;
    const text = [event.title, event.description ?? "", ...event.participants.flatMap(entry => {
      const person = people[entry.personId];
      return person ? [person.name, ...person.cities] : [];
    })].join(" ").toLocaleLowerCase("ru").replaceAll("ё", "е");
    return text.includes(search);
  }).sort((a, b) => a.sortOrder - b.sortOrder);
  const visibleEvents = filterEvents();
  const filterPeriods = (filter = category, search = normalized) => periodsWithUniquePeople.filter(period => !periodId || period.id === periodId).map(period => ({ ...period, groups: period.groups
      .map(group => ({ ...group, people: group.people.filter(entry => matches(entry.personId, filter, search)) }))
      .filter(group => group.people.length > 0) })).filter(period => period.groups.length > 0 || filterEvents(search).some(event => event.periodId === period.id));
  const visiblePeriods = filterPeriods();
  const count = new Set(visiblePeriods.flatMap(p => p.groups.flatMap(g => g.people.map(e => e.personId)))).size;
  // Follow shared epoch URLs after hydration and on browser hash/history changes.
  useEffect(() => {
    const followHash = () => {
      let id: string;
      try { id = decodeURIComponent(window.location.hash.slice(1)); }
      catch { return; }
      if (!periods.some(period => period.id === id)) return;
      if (filterTimer.current !== null) clearTimeout(filterTimer.current);
      setCategory("all");
      setEventFilter("all");
      setQuery("");
      setIsFiltering(false);
      setPendingPeriod(id);
    };
    const onAnchorClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
      if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
      const id = link.hash.slice(1);
      if (!periods.some(period => period.id === id)) return;
      // One scroll owns the transition; native anchor scrolling would race with it.
      event.preventDefault();
      if (window.location.hash !== link.hash) window.history.pushState(window.history.state, "", link.hash);
      followHash();
    };
    followHash();
    document.addEventListener("click", onAnchorClick, true);
    window.addEventListener("hashchange", followHash);
    return () => {
      document.removeEventListener("click", onAnchorClick, true);
      window.removeEventListener("hashchange", followHash);
    };
  }, []);

  useEffect(() => {
    if (!pendingPeriod) return;
    // Wait for cleared filters and hydrated content before correcting native anchor scrolling.
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(pendingPeriod);
      if (target) {
        target.querySelector("details")?.setAttribute("open", "");
        const navigation = document.querySelector<HTMLElement>(".mobile-period-strip");
        const offset = (navigation?.getBoundingClientRect().height ?? 0) + 12;
        window.scrollTo({
          top: Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset),
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
      }
      setPendingPeriod(null);
    });
    return () => cancelAnimationFrame(frame);
  }, [pendingPeriod, category, query]);
  
  return <div className={`chronology-layout ${periodId ? "epoch-explorer" : ""}`}>
    <MobileFilters category={category} categoryOptions={categoryOptions} eventFilters={eventFilterOptions} selectedEventFilter={eventFilter} showEpochNavigation={!periodId} showSearch={!periodId} query={query} selected={selected} onQueryChange={setQuery}
      getPeriods={(filter, search) => filterPeriods(filter, search.trim().toLocaleLowerCase("ru").replaceAll("ё", "е"))}
      getEventResultCount={filterId => filterEvents("", filterId).length}
      onApply={(filter, search, person, periodId, filterId) => {
        changeCategory(filter, false, false);
        selectEventFilter(filterId ?? "all");
        setQuery(search);
        setSelected(person);
        if (periodId) setPendingPeriod(periodId);
      }} />
    {!periodId && <MobilePeriodNavigation periods={visiblePeriods} />}
    <aside className="chronology-sidebar" aria-label="Поиск и фильтры">
    <h2 className="sidebar-title desktop-only">Фильтры</h2>
    <h3 className="sidebar-block-title desktop-only">Специальности участников</h3>
    <section className="explorer" aria-label="Фильтры хронологии">
      <div className="filter-buttons" aria-label="Специальности участников">
        <button type="button" aria-pressed={category === "all"} onClick={() => changeCategory("all")}>Все</button>
        {categoryOptions.map(key => <button type="button" key={key} aria-pressed={category === key} onClick={() => changeCategory(key)}>{categoryLabels[key]}</button>)}
      </div>
      {!periodId && <>
        <label className="explorer-label" htmlFor="person-search">Поиск по имени, городу или событию</label>
        <input id="person-search" type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Например, Бадр или Багдад" />
      </>}
      {eventFilterOptions.length > 0 && <>
        <h3 className="sidebar-block-title">События</h3>
        <div className="filter-buttons" role="group" aria-label="Темы событий">
          <button type="button" aria-pressed={eventFilter === "all"} onClick={() => selectEventFilter("all")}>Все события</button>
          {eventFilterOptions.map(option => <button type="button" key={option.id} aria-pressed={eventFilter === option.id} onClick={() => selectEventFilter(option.id)}>{option.label}</button>)}
        </div>
      </>}
      <div className="filter-status"><span role="status">{isFiltering ? "Обновляем список…" : `Найдено личностей: ${count}`}</span><button type="button" onClick={() => { changeCategory("all", true); selectEventFilter("all"); }}>Сбросить фильтры</button></div>
    </section>
    
    {!periodId && <><h3 id="sidebar-periods-title" className="sidebar-block-title desktop-only">Эпохи</h3>
    <section className="sidebar-periods desktop-only" aria-labelledby="sidebar-periods-title">
      <nav className="period-navigation" aria-label="Переход к периоду">
        {visiblePeriods.map(period => <a href={`#${period.id}`} key={period.id}>{period.title}</a>)}
      </nav>
    </section></>}

    {!periodId && <ComparisonPanel idPrefix="desktop" category={category} query={query}
      selected={selected} onSelect={setSelected} />}
    </aside>
    <div className="chronology-results">
    <div ref={resultsRef} style={{ scrollMarginTop: 16 }}>
      <p role="status">
        {isFiltering
          ? "Обновляем список…"
          : `${category === "all" ? "Все личности" : categoryLabels[category]}$ · найдено: ${count}; событий: ${visibleEvents.length}`}
      </p>
    </div>

    {category === "mufassir" && <p>Тафсир — разъяснение смысла Корана. Пророк ﷺ первым разъяснял откровение общине; далее представлены десять известных муфассиров разных поколений, без ранжирования по достоинству.</p>}
    <div className="timeline">{visiblePeriods.map(period => <PeriodSection standalone={!!periodId} preferredView={category === "all" ? undefined : "people"} period={period} periodEvents={visibleEvents.filter(event => event.periodId === period.id)} key={period.id} />)}</div>
    {visiblePeriods.length === 0 && <p role="status">Ничего не найдено. Измени запрос или сбрось фильтры.</p>}
    </div>
  </div>;
}
