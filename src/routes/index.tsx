import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { hasReachedVideoMidpoint } from "@/lib/video-progress";

const VSL_VIDEO = "/__l5e/assets-v1/1d851fdc-6835-4533-ad80-0bd7abab61e8/vsl-inatro.mp4";

const SOCIAL_PROOF_VIDEOS = [
  {
    title: "O que dizem os nossos alunos",
    src: "/__l5e/assets-v1/b29bb06a-89d5-4c23-bbd7-944f07c45b96/prova-social-1.mp4",
  },
  {
    title: "Experiência de quem já utilizou",
    src: "/__l5e/assets-v1/125b08e4-ce20-4dfd-8237-13f5be3222f0/prova-social-2.mp4",
  },
  {
    title: "Mais testemunhos",
    src: "/__l5e/assets-v1/4f0e1085-516c-4dfa-b6c7-fe1d14143b23/prova-social-3.mp4",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Simulador de Inatro" },
      { name: "description", content: "O único simulador que explica cada pergunta em áudio e vídeo para garantir tua aprovação no exame!" },
      { property: "og:title", content: "Simulador de Inatro" },
      { property: "og:description", content: "O único simulador que explica cada pergunta em áudio e vídeo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700&display=swap" },
    ],
  }),
  component: Index,
});

function Index() {
  const [secs, setSecs] = useState(0);
  const [viewers, setViewers] = useState(415);
  const [showCtas, setShowCtas] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const vslRef = useRef<HTMLVideoElement>(null);

  const enableVslSound = () => {
    const video = vslRef.current;
    if (!video) return;
    video.muted = false;
    video.volume = 1;
    setSoundEnabled(true);
    void video.play().catch(() => setSoundEnabled(false));
  };

  useEffect(() => {
    const audience = window.setInterval(
      () => setViewers((n) => Math.max(380, n + Math.floor(Math.random() * 7) - 3)),
      3000,
    );

    return () => {
      window.clearInterval(audience);
    };
  }, []);

  const handleVslProgress = (video: HTMLVideoElement) => {
    if (Number.isFinite(video.duration) && video.duration > 0) {
      setSecs(Math.max(0, Math.ceil(video.duration - video.currentTime)));
    }
    if (hasReachedVideoMidpoint(video.currentTime, video.duration)) {
      setShowCtas(true);
    }
  };

  const mm = String(Math.floor(secs / 60)).padStart(2, "0");
  const ss = String(secs % 60).padStart(2, "0");

  return (
    <main className="min-h-screen bg-white px-2 py-6 sm:px-[50px] sm:py-[50px]">
      <div
        className="py-3 text-center font-bold text-white shadow-md"
        style={{ background: "linear-gradient(90deg,#00b32d,#008c22)", fontFamily: "Arial, sans-serif", fontSize: 20 }}
      >
        ⏳ Oferta expira em {mm}:{ss}
      </div>

      <h1
        className="mx-auto mt-12 mb-10 max-w-6xl text-center text-xl sm:text-[32px] leading-snug font-semibold"
        style={{ color: "#ff6a00", fontFamily: "Montserrat, sans-serif" }}
      >
        O único simulador que explica cada pergunta em áudio e vídeo para garantir tua aprovação no exame!
      </h1>

      <p className="mb-4 text-center font-bold" style={{ fontFamily: "Montserrat, sans-serif" }}>
        Assista ao vídeo completo e veja como fazer o teste grátis agora.
      </p>

      <div className="relative mx-auto w-full max-w-5xl overflow-hidden rounded-2xl bg-black shadow-lg">
        <video
          ref={vslRef}
          className="block h-auto max-h-[80vh] w-full object-contain"
          src={VSL_VIDEO}
          controls
          autoPlay
          muted={!soundEnabled}
          playsInline
          preload="metadata"
          onTimeUpdate={(event) => handleVslProgress(event.currentTarget)}
          onLoadedMetadata={(event) => handleVslProgress(event.currentTarget)}
          onDurationChange={(event) => handleVslProgress(event.currentTarget)}
          onEnded={() => setSecs(0)}
        >
          O teu navegador não suporta a reprodução de vídeo.
        </video>
        {!soundEnabled && (
          <button
            type="button"
            onClick={enableVslSound}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-xl border-2 border-white bg-black/80 px-6 py-4 text-base font-extrabold uppercase tracking-wide text-white shadow-2xl transition hover:scale-105 hover:bg-black sm:px-8 sm:py-5 sm:text-xl"
            style={{ fontFamily: "Montserrat, sans-serif" }}
            aria-label="Ativar o som do vídeo"
          >
            🔊 ATIVAR SOM
          </button>
        )}
      </div>

      {showCtas && (
        <div className="mt-6 flex flex-col items-center gap-3 text-center">
          <a
            href="https://simulador-teste-a.lovable.app/"
            className="inline-block rounded-xl px-8 py-4 text-xl font-bold text-white shadow-lg"
            style={{ background: "linear-gradient(90deg,#00b32d,#008c22)", fontFamily: "Montserrat, sans-serif" }}
          >
            FAZER TESTE AGORA
          </a>
          <a
            href="https://pay.tutora.co.mz/f75f445ae5ca4739ae0123e2fde04035"
            className="inline-block rounded-xl px-8 py-4 text-xl font-bold text-white shadow-lg"
            style={{ background: "linear-gradient(90deg,#00b32d,#008c22)", fontFamily: "Montserrat, sans-serif" }}
          >
            COMPRAR AGORA
          </a>
        </div>
      )}

      <p className="mt-4 text-center font-bold" style={{ color: "#d32f2f", fontFamily: "Arial, sans-serif" }}>
        🔴 {viewers} pessoas estão assistindo agora
      </p>

      <section className="mx-auto mt-14 max-w-5xl" aria-labelledby="social-proof-heading">
        <h2
          id="social-proof-heading"
          className="mb-6 text-center text-2xl font-bold sm:text-3xl"
          style={{ fontFamily: "Montserrat, sans-serif" }}
        >
          Veja o que dizem sobre o simulador
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SOCIAL_PROOF_VIDEOS.map((video) => (
            <article key={video.src} className="min-w-0 overflow-hidden rounded-2xl bg-gray-50 p-3 shadow-sm">
              <h3 className="mb-3 text-center font-semibold">{video.title}</h3>
              <video
                className="block h-auto max-h-[70vh] w-full rounded-xl bg-black object-contain"
                src={video.src}
                controls
                playsInline
                preload="none"
              >
                O teu navegador não suporta a reprodução de vídeo.
              </video>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
