"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Features.module.css";

const ICONS = {
  flame: <path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z" />,
  bolt: <path d="M13 3 5 14h6l-1 7 8-11h-6z" />,
  leaf: (
    <>
      <path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15" />
      <path d="M5 19c3-5 6-8 10-10" />
    </>
  ),
  hat: (
    <>
      <path d="M7 14a4 4 0 1 1 2-7 4 4 0 0 1 6 0 4 4 0 1 1 2 7v5H7z" />
      <path d="M7 17h10" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  star: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />,
};

function Icon({ name, className }) {
  return (
    <svg
      className={`${styles.svg} ${className || ""}`}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

const FEATURES = [
  {
    icon: "flame",
    badge: "485°C",
    title: "Wood-Fired Oven",
    tag: "Oven",
    tone: "orange",
    image: "/images/features/wood-fired-oven.jpg",
    alt: "Pizza baking inside a wood-fired oven",
    desc: "Volcanic stone deck heated with seasoned oak logs for a leopard-spotted crust.",
    stats: ["Oak logs", "90 sec"],
  },
  {
    icon: "bolt",
    badge: "30 MIN",
    title: "Hot Delivery",
    tag: "Fast",
    tone: "yellow",
    image: "/images/features/hot-delivery.jpg",
    alt: "Pizza delivery in an insulated thermal box",
    desc: "Insulated thermal boxes keep your crust crisp across Dhaka.",
    stats: ["Thermal box", "30 min"],
  },
  {
    icon: "leaf",
    badge: "100%",
    title: "Organic Toppings",
    tag: "Fresh",
    tone: "green",
    image: "/images/features/organic-toppings.jpg",
    alt: "Fresh basil, tomatoes and mozzarella",
    desc: "Farm-fresh basil, heirloom tomatoes and pure buffalo mozzarella.",
    stats: ["Farm-fresh", "Daily"],
  },
  {
    icon: "hat",
    badge: "48 HR",
    title: "Master Pizzaiolos",
    tag: "Craft",
    tone: "red",
    image: "/images/features/master-pizzaiolos.jpg",
    alt: "Pizzaiolo hand-stretching pizza dough",
    desc: "Hand-stretched dough, never rolled, to preserve airy crust bubbles.",
    stats: ["Hand-made", "48 hr"],
  },
];

function FeatureMedia({ feature }) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef(null);

  // catches images that already failed before React hydrated
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setFailed(true);
    }
  }, []);

  return (
    <div className={`${styles.media} ${failed ? styles.noPhoto : ""}`}>
      {failed ? (
        <>
          <span className={styles.ringInner} aria-hidden="true" />
          <span className={styles.ringOuter} aria-hidden="true" />
          <Icon name={feature.icon} className={styles.mainIcon} />
        </>
      ) : (
        <>
          <Image
            ref={imgRef}
            src={feature.image}
            alt={feature.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 260px"
            className={styles.photo}
            onError={() => setFailed(true)}
          />
          <span className={styles.shade} aria-hidden="true" />
        </>
      )}
      <span className={styles.label}>{feature.title}</span>
      <span className={styles.tag}>{feature.tag}</span>
    </div>
  );
}

export default function Features() {
  return (
    <section className={styles.section} aria-labelledby="features-title">
      <div className={styles.head}>
        <div>
          <span className={styles.pill}>Why foodies choose us</span>
          <h2 id="features-title" className={styles.title}>
            Crafted with obsession
          </h2>
          <p className={styles.lead}>
            Every pie starts with wild yeast starter nurtured daily and locally
            sourced organic produce.
          </p>
        </div>
        <Link href="/about" className={styles.more}>
          Our process <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className={styles.grid}>
        {FEATURES.map((f) => (
          <article key={f.title} className={`${styles.card} ${styles[f.tone]}`}>
            <div className={styles.badge}>
              <i>
                <Icon name={f.icon} className={styles.white} />
              </i>
              {f.badge}
            </div>

            <FeatureMedia feature={f} />

            <div className={styles.k}>Why it matters</div>
            <p className={styles.desc}>{f.desc}</p>

            <div className={styles.stats}>
              <span>
                <b>
                  <Icon name="star" className={styles.orange} />
                </b>
                {f.stats[0]}
              </span>
              <span>
                <b>
                  <Icon name="clock" className={styles.red} />
                </b>
                {f.stats[1]}
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className={styles.cta}>
        <div className={styles.proof}>
          <div className={styles.av} aria-hidden="true">
            <i style={{ background: "#6c5ce7" }}>A</i>
            <i style={{ background: "#e8772b" }}>R</i>
            <i style={{ background: "#c8281e" }}>S</i>
          </div>
          <span>
            <strong>2,400+</strong> pizza lovers ordered this week
          </span>
        </div>
        <Link href="/menu" className={styles.dark}>
          Order Slice / Whole <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}