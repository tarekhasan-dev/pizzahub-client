"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import useToast from "@/hooks/useToast";
import { Field, TextInput, PasswordInput, GoogleIcon } from "./AuthFields";
import styles from "./Auth.module.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const homeFor = (role) =>
  role === "vendor" || role === "admin" ? `/dashboard/${role}` : "/";

export default function SignInForm() {
  const router = useRouter();
  const toast = useToast();
  const { data: session } = authClient.useSession();
  const submitted = useRef(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (session?.user && !submitted.current) {
      router.replace(homeFor(session.user.role));
    }
  }, [session, router]);

  const validate = () => {
    const next = {};
    if (!EMAIL_RE.test(email.trim())) next.email = "Enter a valid email address.";
    if (!password) next.password = "Enter your password.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    submitted.current = true;

    const { data, error } = await authClient.signIn.email({
      email: email.trim(),
      password,
      rememberMe: remember,
    });

    if (error) {
      submitted.current = false;
      setLoading(false);
      toast.signInError(error.message || "Invalid email or password.");
      return;
    }

    toast.signInSuccess(data?.user?.name);
    router.push(homeFor(data?.user?.role));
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
        title: "Google Sign-In Failed",
        subtitle: error.message || "Google sign-in is not available right now.",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h1 className={styles.title}>Welcome back</h1>
      <p className={styles.sub}>Sign in to continue your order.</p>

      <Field label="Email" htmlFor="si-email" error={errors.email}>
        <TextInput
          id="si-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          error={errors.email}
        />
      </Field>

      <Field label="Password" htmlFor="si-pass" error={errors.password}>
        <PasswordInput
          id="si-pass"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Your password"
          autoComplete="current-password"
          error={errors.password}
        />
      </Field>

      <div className={styles.between}>
        <label className={styles.chk}>
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          Remember me
        </label>
        <Link href="/forgot-password" className={styles.link}>
          Forgot password?
        </Link>
      </div>

      <button type="submit" disabled={loading} className={styles.go}>
        {loading ? "Please wait..." : "Sign In"}
      </button>

      <div className={styles.or}>or</div>

      <button type="button" onClick={handleGoogle} disabled={loading} className={styles.goog}>
        <GoogleIcon /> Continue with Google
      </button>

      <p className={styles.swap}>
        New to PizzaHub?{" "}
        <Link href="/register" className={styles.link}>
          Create an account
        </Link>
      </p>
    </form>
  );
}