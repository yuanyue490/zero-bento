import { useEffect, useRef, useState } from "react";
import { GradientShimmer } from "gradient-shimmer";

type Props = {
  name: string;
};

function shouldEnhanceTitle() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return false;
  if (window.matchMedia("(prefers-reduced-data: reduce)").matches) return false;

  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
    .connection;
  if (connection?.saveData) return false;

  return true;
}

/** 叠在静态 h1 上的 shimmer 增强层；语义与 SEO 由底层 h1 承担。仅客户端挂载。 */
export default function HeroTitleShimmer({ name }: Props) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!shouldEnhanceTitle()) return;
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    wrapRef.current
      ?.closest("[data-title-stack]")
      ?.setAttribute("data-shimmer-ready", "true");
  }, [ready]);

  if (!ready) return null;

  return (
    <span ref={wrapRef} className="hero-identity__title-shimmer-wrap" aria-hidden="true">
      <GradientShimmer
        as="span"
        className="hero-identity__title hero-identity__title--shimmer"
        gradient="bay"
        baseColor="#f7f8ff"
        easing="gentle"
        duration={4.5}
        spread={3}
        angle={105}
        pauseBetween={1200}
      >
        {name}
      </GradientShimmer>
    </span>
  );
}
