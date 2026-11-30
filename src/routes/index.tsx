import { createFileRoute } from "@tanstack/react-router";
import { createElement, useEffect, useState } from "react";
import { hasReachedVideoMidpoint } from "@/lib/video-progress";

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
  const [secs, setSecs] = useState(60);
  const [viewers, setViewers] = useState(415);
  const [showCtas, setShowCtas] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setSecs((s) => (s > 0 ? s - 1 : 0)), 1000);
    const v = setInterval(() => setViewers((n) => Math.max(380, n + Math.floor(Math.random() * 7) - 3)), 3000);
    const player = document.querySelector("wistia-player");
    const updateProgress = () => {
      const video = player as (Element & { currentTime: number; duration: number }) | null;
      if (video && hasReachedVideoMidpoint(video.currentTime, video.duration)) {
        setShowCtas(true);
      }
    };
    player?.addEventListener("second-change", updateProgress);
    player?.addEventListener("loaded-metadata", updateProgress);
    for (const src of ["https://fast.wistia.com/player.js", "https://fast.wistia.com/embed/q9aw2ryto6.js"]) {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      if (src.includes("q9aw")) s.type = "module";
      document.body.appendChild(s);
    }
    return () => {
      player?.removeEventListener("second-change", updateProgress);
      player?.removeEventListener("loaded-metadata", updateProgress);
      clearInterval(t);
      clearInterval(v);
    };
  }, []);

  const mm = String(Math.floor(secs / 60)).padStart(2, "0");
  const ss = String(secs % 60).padStart(2, "0");

  return (
    <div className="min-h-screen bg-white px-2 py-6 sm:px-[50px] sm:py-[50px]">
      <style>{`wistia-player[media-id='q9aw2ryto6']:not(:defined){background:center / contain no-repeat url('https://fast.wistia.com/embed/medias/q9aw2ryto6/swatch');display:block;filter:blur(5px);padding-top:133.33%;}`}</style>
      <div
        className="py-3 text-center font-bold text-white shadow-md"
        style={{ background: "linear-gradient(90deg,#00b32d,#008c22)", fontFamily: "Arial, sans-serif", fontSize: 20 }}
      >
        ⏳ Oferta expira em {mm}:{ss}
      </div>
      <h3
        className="mx-auto mt-12 mb-14 max-w-6xl text-center text-xl sm:text-[32px] leading-snug font-semibold"
        style={{ color: "#ff6a00", fontFamily: "Montserrat, sans-serif" }}
      >
        O único simulador que explica cada pergunta em áudio e vídeo para garantir tua aprovação no exame!
      </h3>
      <p className="mb-4 text-center font-bold" style={{ fontFamily: "Montserrat, sans-serif" }}>
        Assista o video de 1 min e veja como fazer o teste grátuito agora
      </p>
      <div className="w-full overflow-hidden rounded-2xl">
        {createElement("wistia-player", { "media-id": "q9aw2ryto6", aspect: "0.75" })}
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
    </div>
  );
}
