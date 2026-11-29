"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import useToast from "@/hooks/useToast";
import { Field, TextInput, PasswordInput, GoogleIcon } from "./AuthFields";
import styles from "./Auth.module.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const METER_COLORS = ["#c81f1f", "#e8590c", "#d9a21b", "#4f8a3c"];
const METER_TEXT = ["Too weak", "Getting there", "Good", "Strong password"];

function strength(pw) {
  let s = 0;
  if (pw.length >= 6) s++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (pw.length >= 10 || /[^A-Za-z0-9]/.test(pw)) s++;
  return s;
}

export default function SignUpForm() {
  const router = useRouter();
  const toast = useToast();
  const { data: session } = authClient.useSession();
  const submitted = useRef(false);

  const [role, setRole] = useState("customer");
  const [form, setForm] = useState({
    name: "",
    businessName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (session?.user && !submitted.current) router.replace("/");
  }, [session, router]);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const score = strength(form.password);

  const validate = () => {
    const next = {};
    const name = form.name.trim();
    if (name.length < 2 || name.length > 50) next.name = "Name must be 2 to 50 characters.";
    if (role === "vendor") {
      const biz = form.businessName.trim();
      if (biz.length < 2 || biz.length > 100)
        next.businessName = "Business name must be 2 to 100 characters.";
    }
    if (!EMAIL_RE.test(form.email.trim())) next.email = "Enter a valid email address.";
    if (form.password.length < 6 || !/[a-z]/.test(form.password) || !/[A-Z]/.test(form.password))
      next.password = "Use 6+ characters with an uppercase and a lowercase letter.";
    if (form.confirmPassword !== form.password)
      next.confirmPassword = "Passwords do not match.";
    if (!terms) next.terms = "Please accept the terms to continue.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    submitted.current = true;

    const { error } = await authClient.signUp.email({
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
      role,
      ...(role === "vendor" ? { businessName: form.businessName.trim() } : {}),
    });

    if (error) {
      submitted.current = false;
      setLoading(false);
      toast.showToast({
        type: "error",
        title: "Sign Up Failed",
        subtitle: error.message || "Could not create your account.",
      });
      return;
    }

    toast.showToast({
      type: "success",
      title: "Account created",
      subtitle: "Welcome to PizzaHub!",
    });
    router.push(role === "vendor" ? "/dashboard/vendor" : "/");
    router.refresh();
  };

  const handleGoogle = async () => {
    setLoading(true);
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: window.location.origin,
    });
    if (error) {
      setLoading(false);
      toast.showToast({
        type: "error",
        title: "Google Sign-Up Failed",
        subtitle: error.message || "Google sign-up is not available right now.",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h1 className={styles.title}>Create account</h1>
      <p className={styles.sub}>Join in a minute and get 20% off your first pizza.</p>

      <span className={styles.lbl}>I want to</span>
      <div className={styles.seg}>
        {[
          { key: "customer", title: "Order pizza", sub: "Customer account" },
          { key: "vendor", title: "Sell pizza", sub: "Vendor account" },
        ].map((r) => (
          <button
            key={r.key}
            type="button"
            aria-pressed={role === r.key}
            onClick={() => setRole(r.key)}
            className={`${styles.segBtn} ${role === r.key ? styles.segOn : ""}`}
          >
            <b>{r.title}</b>
            <span>{r.sub}</span>
          </button>
        ))}
      </div>

      <Field label="Full name" htmlFor="su-name" error={errors.name}>
        <TextInput id="su-name" value={form.name} onChange={set("name")} placeholder="Your name" autoComplete="name" error={errors.name} />
      </Field>

      {role === "vendor" && (
        <Field label="Business name" htmlFor="su-biz" error={errors.businessName}>
          <TextInput id="su-biz" value={form.businessName} onChange={set("businessName")} placeholder="e.g. Banani Oven House" error={errors.businessName} />
        </Field>
      )}

      <Field label="Email" htmlFor="su-email" error={errors.email}>
        <TextInput id="su-email" type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" autoComplete="email" error={errors.email} />
      </Field>

      <div className={styles.row2}>
        <Field label="Password" htmlFor="su-pass" error={errors.password}>
          <PasswordInput id="su-pass" value={form.password} onChange={set("password")} placeholder="Min 6 characters" autoComplete="new-password" error={errors.password} />
        </Field>
        <Field label="Confirm password" htmlFor="su-confirm" error={errors.confirmPassword}>
          <PasswordInput id="su-confirm" value={form.confirmPassword} onChange={set("confirmPassword")} placeholder="Repeat password" autoComplete="new-password" error={errors.confirmPassword} />
        </Field>
      </div>

      <div className={styles.meter} aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <i key={i} style={i < score ? { background: METER_COLORS[score - 1] } : undefined} />
        ))}
      </div>
      <p className={styles.hint} aria-live="polite">
        {form.password
          ? METER_TEXT[Math.max(score - 1, 0)]
          : "Use an uppercase letter, a lowercase letter and 6+ characters."}
      </p>

      <label className={styles.chk} style={{ marginTop: 16 }}>
        <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} />
        <span>
          I agree to the <Link href="/terms" className={styles.link}>Terms</Link> and{" "}
          <Link href="/privacy" className={styles.link}>Privacy Policy</Link>.
        </span>
      </label>
      {errors.terms && <p role="alert" className={styles.err} style={{ marginTop: -10, marginBottom: 14 }}>{errors.terms}</p>}

      <button type="submit" disabled={loading} className={styles.go}>
        {loading ? "Please wait..." : "Create Account"}
      </button>

      <div className={styles.or}>or</div>

      <button type="button" onClick={handleGoogle} disabled={loading} className={styles.goog}>
        <GoogleIcon /> Sign up with Google
      </button>

      <p className={styles.swap}>
        Already have an account?{" "}
        <Link href="/login" className={styles.link}>
          Sign in
        </Link>
      </p>
    </form>
  );
}