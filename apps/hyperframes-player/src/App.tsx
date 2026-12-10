import { useEffect, useMemo, useRef, useState } from "react";
import type { HyperframesPlayer } from "@hyperframes/player";
import { RENDER_COMMAND, renderComposition } from "./lib/composition.ts";
import { SAMPLE_BRIEF, TEMPLATES, type Brief, type TemplateId } from "./lib/sample.ts";
import {
  buildTimeline,
  clampDuration,
  formatClock,
  sceneAt,
  totalDuration,
  type SceneId,
} from "./lib/timing.ts";

type RuntimeScene = { id: string; start: number; duration: number };

function downloadHtml(html: string) {
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "index.html";
  link.click();
  URL.revokeObjectURL(url);
}

export default function App() {
  const [brief, setBrief] = useState<Brief>(SAMPLE_BRIEF);
  const [template, setTemplate] = useState<TemplateId>("paper");
  const [liveHtml, setLiveHtml] = useState(() => renderComposition(SAMPLE_BRIEF, "paper"));
  const [time, setTime] = useState(0);
  const [paused, setPaused] = useState(true);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [runtimeScenes, setRuntimeScenes] = useState<RuntimeScene[]>([]);
  const playerRef = useRef<HyperframesPlayer>(null);

  const html = useMemo(() => renderComposition(brief, template), [brief, template]);
  const scenes = useMemo(() => buildTimeline(brief.durations), [brief.durations]);
  const duration = totalDuration(scenes);
  const active = sceneAt(scenes, time);

  useEffect(() => {
    const handle = window.setTimeout(() => setLiveHtml(html), 160);
    return () => window.clearTimeout(handle);
  }, [html]);

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    const onReady = () => {
      setReady(true);
      setError(null);
      setPaused(player.paused);
      setTime(player.currentTime);
      setRuntimeScenes(player.scenes);
    };
    const onTime = (event: Event) => {
      const detail = (event as CustomEvent<{ currentTime: number }>).detail;
      setTime(detail.currentTime);
    };
    const onScenes = (event: Event) => {
      const detail = (event as CustomEvent<{ scenes: RuntimeScene[] }>).detail;
      setRuntimeScenes(detail.scenes);
    };
    const onError = (event: Event) => {
      const detail = (event as CustomEvent<{ message?: string }>).detail;
      setReady(false);
      setError(detail?.message || "The player could not load this composition.");
    };
    const onPlay = () => setPaused(false);
    const onPause = () => setPaused(true);

    player.addEventListener("ready", onReady);
    player.addEventListener("timeupdate", onTime);
    player.addEventListener("scenes", onScenes);
    player.addEventListener("error", onError);
    player.addEventListener("play", onPlay);
    player.addEventListener("pause", onPause);
    player.addEventListener("ended", onPause);
    return () => {
      player.removeEventListener("ready", onReady);
      player.removeEventListener("timeupdate", onTime);
      player.removeEventListener("scenes", onScenes);
      player.removeEventListener("error", onError);
      player.removeEventListener("play", onPlay);
      player.removeEventListener("pause", onPause);
      player.removeEventListener("ended", onPause);
    };
  }, []);

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;
    setReady(false);
    setRuntimeScenes([]);
    player.setAttribute("srcdoc", liveHtml);
  }, [liveHtml]);

  function patch(partial: Partial<Brief>) {
    setBrief((current) => ({ ...current, ...partial }));
  }

  function setHighlight(index: 0 | 1 | 2, value: string) {
    setBrief((current) => {
      const highlights = [...current.highlights] as Brief["highlights"];
      highlights[index] = value;
      return { ...current, highlights };
    });
  }

  function setDuration(id: SceneId, value: number) {
    if (!Number.isFinite(value)) return;
    setBrief((current) => ({
      ...current,
      durations: { ...current.durations, [id]: value },
    }));
  }

  function togglePlayback() {
    const player = playerRef.current;
    if (!player) return;
    if (player.paused) player.play();
    else player.pause();
  }

  function seek(next: number) {
    playerRef.current?.seek(Math.min(Math.max(0, next), duration));
    setTime(Math.min(Math.max(0, next), duration));
  }

  return (
    <div className="app">
      <header className="mast">
        <div>
          <p className="wordmark">
            <span className="mark" aria-hidden="true" />
            Cypress Command
          </p>
          <h1>Property spotlight</h1>
        </div>
        <p>
          A made-up listing, composed as HyperFrames HTML and played in the browser. Nothing here is a real
          property or tenant.
        </p>
      </header>

      <div className="layout">
        <form
          className="panel"
          onSubmit={(event) => {
            event.preventDefault();
            togglePlayback();
          }}
        >
          <div>
            <label htmlFor="property-name">Property name</label>
            <input
              id="property-name"
              value={brief.propertyName}
              onChange={(event) => patch({ propertyName: event.target.value })}
            />
          </div>
          <div>
            <label htmlFor="address">Address</label>
            <input
              id="address"
              value={brief.address}
              onChange={(event) => patch({ address: event.target.value })}
            />
          </div>
          {([0, 1, 2] as const).map((index) => (
            <div key={index}>
              <label htmlFor={`highlight-${index + 1}`}>Highlight {index + 1}</label>
              <textarea
                id={`highlight-${index + 1}`}
                rows={2}
                value={brief.highlights[index]}
                onChange={(event) => setHighlight(index, event.target.value)}
              />
            </div>
          ))}
          <div>
            <label htmlFor="stat-label">Key stat label</label>
            <input
              id="stat-label"
              value={brief.statLabel}
              onChange={(event) => patch({ statLabel: event.target.value })}
            />
          </div>
          <div>
            <label htmlFor="stat-value">Key stat</label>
            <input
              id="stat-value"
              value={brief.statValue}
              onChange={(event) => patch({ statValue: event.target.value })}
            />
          </div>
          <div>
            <label htmlFor="cta">Call to action</label>
            <input
              id="cta"
              value={brief.callToAction}
              onChange={(event) => patch({ callToAction: event.target.value })}
            />
          </div>

          <fieldset className="templates">
            <legend className="legend">Template</legend>
            {TEMPLATES.map((item) => (
              <button
                key={item.id}
                type="button"
                className="template"
                role="radio"
                aria-checked={template === item.id}
                onClick={() => setTemplate(item.id)}
              >
                <div className={`swatch swatch-${item.id}`} />
                <strong>{item.name}</strong>
                <span>{item.note}</span>
              </button>
            ))}
          </fieldset>

          <div className="actions">
            <button type="button" className="primary" onClick={() => downloadHtml(html)}>
              Download HTML
            </button>
            <button
              type="button"
              className="ghost"
              onClick={() => {
                setBrief(SAMPLE_BRIEF);
                setTemplate("paper");
              }}
            >
              Reset sample
            </button>
          </div>
        </form>

        <section className="stage" aria-label="Spotlight preview">
          <div className="player-frame">
            <hyperframes-player
              ref={playerRef}
              controls
              muted
              width={1920}
              height={1080}
            />
          </div>

          <div className="status">
            <span>
              {ready ? "Playing in the browser" : "Loading composition"}
              {paused ? "" : " · playing"}
            </span>
            <span>
              <em>{formatClock(time)}</em> / {formatClock(duration)}
            </span>
          </div>

          <div className="transport">
            <button type="button" className="primary" onClick={togglePlayback}>
              {paused ? "Play" : "Pause"}
            </button>
            <input
              aria-label="Seek"
              type="range"
              min={0}
              max={duration}
              step={0.1}
              value={Math.min(time, duration)}
              onChange={(event) => seek(Number(event.target.value))}
            />
          </div>

          <ol className="scenes">
            {scenes.map((scene) => (
              <li key={scene.id} className={scene.id === active ? "scene-card active" : "scene-card"}>
                <button type="button" onClick={() => seek(scene.start)}>
                  <strong>{scene.label}</strong>
                  <small>
                    {formatClock(scene.start)} – {formatClock(scene.start + scene.duration)}
                  </small>
                </button>
                <label htmlFor={`duration-${scene.id}`}>Seconds</label>
                <input
                  id={`duration-${scene.id}`}
                  type="number"
                  min={0.8}
                  max={12}
                  step={0.1}
                  value={brief.durations[scene.id]}
                  onChange={(event) => setDuration(scene.id, Number(event.target.value))}
                  onBlur={() => setDuration(scene.id, clampDuration(brief.durations[scene.id]))}
                />
              </li>
            ))}
          </ol>
          <p className="runtime">
            {runtimeScenes.length > 0
              ? `Player reported ${runtimeScenes.length} scenes: ${runtimeScenes.map((scene) => scene.id).join(", ")}.`
              : "Scene chips use the timing written into the composition. The player reports its scene list after the runtime is ready."}
          </p>

          {error ? (
            <div className="error" role="alert">
              The preview could not start. {error} Check that the GSAP and font CDNs are reachable, then edit a
              field to reload the composition.
            </div>
          ) : null}

          <div className="callout">
            <h2>MP4 stays on the CLI</h2>
            <p>
              <code>@hyperframes/player</code> seeks this composition in the page. It does not encode video.
              Download the HTML, save it as <code>index.html</code> in an empty folder, then render with Node
              22.19 or newer and FFmpeg:
            </p>
            <pre>
              <code>{RENDER_COMMAND}</code>
            </pre>
          </div>
        </section>
      </div>
    </div>
  );
}
