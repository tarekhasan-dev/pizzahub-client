"use client";


import { useState } from "react";
import Image from "next/image";
import { FALLBACK_IMAGE } from "@/constants/menu";

export default function SafeImage({ src, alt, ...props }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const finalSrc = !src || failedSrc === src ? FALLBACK_IMAGE : src;

  return (
    <Image
      src={finalSrc}
      alt={alt}
      onError={() => setFailedSrc(src)}
      {...props}
    />
  );
}