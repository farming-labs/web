import Grainient from "@/components/revamps/Grainient";
import { HomeContent } from "@/app/_components/home-content";

export default function HomeGradient({
  farmStars,
}: {
  farmStars: number | null;
}) {
  return (
    <div className="relative min-h-[100dvh] w-full">
      <div className="fixed inset-0 z-0" aria-hidden>
        <Grainient
          color1="#7C7C7C"
          color2="#0A0A0A"
          color3="#000000"
          timeSpeed={0.2}
          colorBalance={0.02}
          warpStrength={0.8}
          warpFrequency={4}
          warpSpeed={1.4}
          warpAmplitude={55}
          blendAngle={-12}
          blendSoftness={0.14}
          rotationAmount={240}
          noiseScale={1.4}
          grainAmount={0.08}
          grainScale={2.2}
          grainAnimated={false}
          contrast={1.02}
          gamma={1.12}
          saturation={0}
          centerX={0}
          centerY={0}
          zoom={0.95}
        />
      </div>
      <div
        className="pointer-events-none fixed inset-0 z-[1] bg-gradient-to-br from-black/62 via-black/42 to-black/68"
        aria-hidden
      />
      <div
        className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(ellipse_85%_65%_at_50%_32%,transparent_8%,rgba(0,0,0,0.62)_100%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none fixed inset-0 z-[1] bg-black/18"
        aria-hidden
      />

      <div className="relative z-10">
        <HomeContent farmStars={farmStars} />
      </div>
    </div>
  );
}
