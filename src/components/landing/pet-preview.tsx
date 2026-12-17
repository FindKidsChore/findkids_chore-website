"use client";

import { useEffect, useRef, useState } from "react";
import type { AnimationItem } from "lottie-web";
import type { LandingCopy } from "./copy";

type PetCopy = LandingCopy["pet"];

function PetArtwork({
  stage,
  paused,
  text,
}: {
  stage: number;
  paused: boolean;
  text: PetCopy;
}) {
  const container = useRef<HTMLDivElement>(null);
  const syncPlayback = useRef(() => {});
  const pausedRef = useRef(paused);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  useEffect(() => {
    pausedRef.current = paused;
    syncPlayback.current();
  }, [paused]);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const controller = new AbortController();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let visible = true;
    let animation: AnimationItem | undefined;
    const sync = () => {
      if (
        pausedRef.current ||
        reducedMotion.matches ||
        !visible ||
        document.hidden
      )
        animation?.pause();
      else animation?.play();
    };
    syncPlayback.current = sync;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    reducedMotion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    const timeout = window.setTimeout(() => controller.abort(), 15000);

    // Load the player and original Mobile artwork only when the Pets tab opens.
    Promise.all([
      import("lottie-web"),
      fetch(`/pets/be-bong-phrase${stage + 1}.json`, {
        signal: controller.signal,
      }).then((response) => {
        if (!response.ok) throw new Error("Pet artwork unavailable");
        return response.json();
      }),
    ])
      .then(([{ default: lottie }, animationData]) => {
        if (disposed) return;
        animation = lottie.loadAnimation({
          container: element,
          renderer: "svg",
          loop: true,
          autoplay: false,
          animationData,
        });
        animation.addEventListener("DOMLoaded", () => {
          if (disposed) return;
          setStatus("ready");
          sync();
        });
        const fail = () => {
          if (!disposed) setStatus("error");
        };
        animation.addEventListener("data_failed", fail);
        animation.addEventListener("error", fail);
      })
      .catch(() => {
        if (!disposed) setStatus("error");
      })
      .finally(() => window.clearTimeout(timeout));

    return () => {
      disposed = true;
      controller.abort();
      window.clearTimeout(timeout);
      observer.disconnect();
      reducedMotion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      syncPlayback.current = () => {};
      animation?.destroy();
    };
  }, [stage]);

  return (
    <div className="pet-artwork" aria-busy={status === "loading"}>
      <div role="img" aria-label={`${text.artwork} ${text.stages[stage]}`}>
        <div className="pet-animation" ref={container} aria-hidden="true" />
      </div>
      {status !== "ready" && (
        <div className="pet-load-state" role="status">
          <span>{status === "error" ? text.error : text.loading}</span>
          {status === "error" && (
            <button type="button" onClick={() => window.location.reload()}>
              {text.retry}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function PetPreview({ text }: { text: PetCopy }) {
  const [stage, setStage] = useState(0);
  const [paused, setPaused] = useState(false);
  return (
    <div className="pet-preview">
      <p className="pet-greeting">{text.greeting}</p>
      <PetArtwork key={stage} stage={stage} paused={paused} text={text} />
      <h4 className="pet-name">{text.name}</h4>
      <p className="pet-stage" aria-live="polite">
        {text.stages[stage]} · {text.milestones[stage]}
      </p>
      <div
        className="pet-milestones"
        role="group"
        aria-label={text.stagesLabel}
      >
        {text.milestones.map((milestone, index) => (
          <button
            type="button"
            key={milestone}
            aria-pressed={stage === index}
            onClick={() => setStage(index)}
          >
            {milestone}
          </button>
        ))}
      </div>
      <p className="pet-hint">{text.hint}</p>
      <button
        type="button"
        className="pet-motion-toggle"
        aria-pressed={paused}
        onClick={() => setPaused(!paused)}
      >
        {paused ? text.play : text.pause}
      </button>
    </div>
  );
}
