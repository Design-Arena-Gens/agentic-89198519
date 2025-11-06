"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import styles from "./page.module.css";
import { questionSets } from "@/data/questionSets";

const ALL_SUBJECTS = "All Subjects";
const ALL_EXAMS = "All Exams";
const ALL_YEARS = "All Years";

export default function Home() {
  const subjects = useMemo(() => {
    const unique = new Set<string>();
    questionSets.forEach((set) => unique.add(set.subject));
    return [ALL_SUBJECTS, ...Array.from(unique).sort()];
  }, []);

  const exams = useMemo(() => {
    const unique = new Set<string>();
    questionSets.forEach((set) => unique.add(set.exam));
    return [ALL_EXAMS, ...Array.from(unique).sort()];
  }, []);

  const years = useMemo(() => {
    const unique = new Set<number>();
    questionSets.forEach((set) => unique.add(set.year));
    return [ALL_YEARS, ...Array.from(unique).sort((a, b) => b - a).map(String)];
  }, []);

  const [search, setSearch] = useState("");
  const [activeSubject, setActiveSubject] = useState(subjects[0]);
  const [activeExam, setActiveExam] = useState(exams[0]);
  const [activeYear, setActiveYear] = useState(years[0]);

  const filteredSets = useMemo(() => {
    return questionSets.filter((set) => {
      const matchesSubject =
        activeSubject === ALL_SUBJECTS || set.subject === activeSubject;

      const matchesExam = activeExam === ALL_EXAMS || set.exam === activeExam;

      const matchesYear =
        activeYear === ALL_YEARS || String(set.year) === activeYear;

      const matchesSearch =
        search.trim().length === 0 ||
        [set.subject, set.description, set.topics.join(" "), set.exam, set.year]
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchesSubject && matchesExam && matchesYear && matchesSearch;
    });
  }, [activeExam, activeSubject, activeYear, search]);

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroBadge}>MBBS Question Bank</div>
        <h1 className={styles.heroTitle}>
          High fidelity screenshots to prep smarter, faster.
        </h1>
        <p className={styles.heroSubtitle}>
          Review curated exam papers, viva drills, and case-based prompts from
          the latest MBBS curriculum. Filter by subject, exam board, or year and
          jump straight into visual revision assets.
        </p>
      </header>

      <section className={styles.filters}>
        <div className={styles.searchContainer}>
          <input
            className={styles.searchInput}
            type="search"
            placeholder="Search topics, keywords, or exams…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className={styles.selectRow}>
          <label className={styles.selectLabel}>
            Exam
            <select
              className={styles.selectInput}
              value={activeExam}
              onChange={(event) => setActiveExam(event.target.value)}
            >
              {exams.map((exam) => (
                <option key={exam} value={exam}>
                  {exam}
                </option>
              ))}
            </select>
          </label>

          <label className={styles.selectLabel}>
            Year
            <select
              className={styles.selectInput}
              value={activeYear}
              onChange={(event) => setActiveYear(event.target.value)}
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className={styles.subjectChips}>
          {subjects.map((subject) => {
            const isActive = subject === activeSubject;
            return (
              <button
                key={subject}
                type="button"
                className={`${styles.chip} ${isActive ? styles.chipActive : ""}`}
                onClick={() => setActiveSubject(subject)}
              >
                {subject}
              </button>
            );
          })}
        </div>
      </section>

      <section className={styles.resultsHeader}>
        <h2 className={styles.resultsTitle}>Screenshot Library</h2>
        <p className={styles.resultsCount}>
          {filteredSets.length} set{filteredSets.length === 1 ? "" : "s"} ready
          to download or revisit.
        </p>
      </section>

      <section className={styles.grid}>
        {filteredSets.map((set, index) => (
          <article key={set.id} className={styles.card}>
            <div className={styles.cardImageWrapper}>
              <Image
                src={set.image}
                alt={`${set.subject} ${set.year} question screenshot`}
                width={640}
                height={400}
                className={styles.cardImage}
                priority={index < 4}
              />
              <div className={styles.cardBadge}>{set.exam}</div>
            </div>
            <div className={styles.cardBody}>
              <div className={styles.cardMeta}>
                <span className={styles.cardSubject}>{set.subject}</span>
                <span className={styles.cardYear}>{set.year}</span>
              </div>
              <h3 className={styles.cardTitle}>{set.description}</h3>
              <ul className={styles.topicList}>
                {set.topics.map((topic) => (
                  <li key={topic} className={styles.topicItem}>
                    {topic}
                  </li>
                ))}
              </ul>
              <div className={styles.cardFooter}>
                <span>{set.questions} prompts</span>
                <span>{set.duration}</span>
                <span>{set.difficulty}</span>
              </div>
              <a
                className={styles.cardLink}
                href={set.image}
                download
                aria-label={`Download ${set.subject} ${set.year} screenshot`}
              >
                Download Screenshot
              </a>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
