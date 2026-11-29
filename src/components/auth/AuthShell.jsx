import Link from "next/link";
import styles from "./Auth.module.css";

const COPY = {
  signin: {
    title: "Hungry again?",
    text: "Sign in to track orders, reorder your favourites and collect points on every pizza.",
  },
  signup: {
    title: "Join the club.",
    text: "Create a free account to order faster, earn points and unlock your first-order discount.",
  },
};

export default function AuthShell({ mode = "signin", children }) {
  const copy = COPY[mode];

  return (
    <main className={styles.page}>
      <section className={styles.shell}>
        <aside className={styles.art}>
          <div>
            <span className={styles.chip}>Welcome to PizzaHub</span>
            <h2 className={styles.artTitle}>{copy.title}</h2>
            <p className={styles.artText}>{copy.text}</p>
          </div>

          <div className={styles.plate} aria-hidden="true">
            <div className={`${styles.fl} ${styles.f1}`}>
              <small>First order</small>20% off
            </div>
            <div className={`${styles.fl} ${styles.f2}`}>
              <small>Delivery</small>30 min
            </div>
          </div>

          <div className={styles.perks}>
            <span>Live order tracking</span>
            <span>Reward points</span>
            <span>Saved addresses</span>
          </div>
        </aside>

        <div className={styles.panel}>
          <div className={styles.tabs}>
            <Link
              href="/login"
              aria-current={mode === "signin" ? "page" : undefined}
              className={`${styles.tab} ${mode === "signin" ? styles.tabOn : ""}`}
            >
              Sign In
            </Link>
            <Link
              href="/register"
              aria-current={mode === "signup" ? "page" : undefined}
              className={`${styles.tab} ${mode === "signup" ? styles.tabOn : ""}`}
            >
              Sign Up
            </Link>
          </div>

          {children}
        </div>
      </section>
    </main>
  );
}