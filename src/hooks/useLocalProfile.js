"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const storageKey = (email) => `pizzahub:profile:${email}`;

const EMPTY = {
  phone: "",
  backupPhone: "",
  birthday: "",
  avatar: "initial", // initial | slice | chef | photo
  photo: "",
  diet: [],
  payment: "cod",
  addresses: [],
  notifications: { order: true, promo: false },
};

// ব্যাকএন্ডে প্রোফাইল API না থাকায় আপাতত ব্রাউজারে সেভ হচ্ছে।
// পরে API এলে শুধু এই ফাইলটা বদলালেই হবে।
export default function useLocalProfile(email) {
  const [data, setData] = useState(EMPTY);
  const [ready, setReady] = useState(false);
  const ref = useRef(EMPTY);

  useEffect(() => {
    if (!email) return;
    try {
      const raw = localStorage.getItem(storageKey(email));
      const loaded = { ...EMPTY, ...(raw ? JSON.parse(raw) : {}) };
      ref.current = loaded;
      setData(loaded);
    } catch {}
    setReady(true);
  }, [email]);

  const update = useCallback(
    (patch) => {
      const prev = ref.current;
      const next = {
        ...prev,
        ...(typeof patch === "function" ? patch(prev) : patch),
      };
      ref.current = next;
      setData(next);
      try {
        localStorage.setItem(storageKey(email), JSON.stringify(next));
        // নেভবার ও ড্রপডাউন যাতে সাথে সাথে ছবি বদলায়
        window.dispatchEvent(new Event("pizzahub:profile"));
      } catch {}
    },
    [email]
  );

  return { data, update, ready };
}