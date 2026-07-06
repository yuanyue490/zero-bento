import { GradientShimmer } from "gradient-shimmer";

type Props = {
  name: string;
};

export default function HeroTitleShimmer({ name }: Props) {
  return (
    <GradientShimmer
      as="h1"
      className="hero-identity__title"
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
  );
}
