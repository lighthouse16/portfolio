"use client";

import styles from "./Honors.module.css";

interface HonorItem {
  title: string;
  details?: string[];
  outcome: string;
  date: string;
}

interface HonorGroup {
  category: string;
  items: HonorItem[];
}

const honorGroups: HonorGroup[] = [
  {
    category: "Innovation & Entrepreneurship",
    items: [
      {
        title: "PolyU Micro Fund 2026/27",
        details: [
          "Semi-Final Winner · Category A",
          "STEM Pitch Platform · Team award offered",
        ],
        outcome: "HK$20,000",
        date: "Nov 2026",
      },
      {
        title: "Cathay Hackathon 2026",
        details: [
          "Student Track · Finalist",
          "36 of 666 student teams selected",
        ],
        outcome: "Top 5.4%",
        date: "Nov 2026",
      },
    ],
  },
  {
    category: "Computer Science",
    items: [
      {
        title: "CityU\u2013PolyU Collegiate Programming Contest",
        details: ["Individual · Combined university ranking"],
        outcome: "Top 4",
        date: "Sep 2025",
      },
      {
        title: "Provincial Competitive Programming Excellent Student Contest",
        outcome: "2nd Place",
        date: "2025",
      },
      {
        title: "Newton Spark Young Informatics Olympiad",
        outcome: "Finalist",
        date: "2025",
      },
    ],
  },
  {
    category: "Academic Excellence",
    items: [
      {
        title: "PolyU Academic Entry Scholarship",
        details: ["The Hong Kong Polytechnic University"],
        outcome: "Full-ride",
        date: "2025\u20132029",
      },
    ],
  },
  {
    category: "Mathematics",
    items: [
      {
        title: "International Youth Math Challenge (IYMC)",
        outcome: "Special Honour",
        date: "2024",
      },
      {
        title: "Asia International Mathematical Olympiad (AIMO)",
        outcome: "Bronze Prize",
        date: "2024",
      },
    ],
  },
];

export const Honors = () => {
  return (
    <section
      id="honors"
      className={styles.section}
      aria-labelledby="honors-title"
    >
      <div className="container">
        <div className={styles.headerGrid}>
          <p className="eyebrow">05 / Honors</p>
          <h2 id="honors-title" className={styles.title}>
            Recognition &amp; <span>Awards.</span>
          </h2>
        </div>

        <div className={styles.groups}>
          {honorGroups.map((group) => (
            <div key={group.category} className={styles.group}>
              <h3 className={styles.category}>{group.category}</h3>
              <div className={styles.items}>
                {group.items.map((item) => (
                  <article key={item.title} className={styles.item}>
                    <div className={styles.itemMain}>
                      <h4 className={styles.itemTitle}>{item.title}</h4>
                      {item.details && (
                        <div className={styles.itemDetails}>
                          {item.details.map((line) => (
                            <p key={line}>{line}</p>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className={styles.itemOutcome}>
                      <span className={styles.outcome}>{item.outcome}</span>
                      <span className={styles.date}>{item.date}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
