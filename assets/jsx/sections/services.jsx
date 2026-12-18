/* global React, SplitHeading, reducedMotion, services */
/*
 * A small looping "scene" per service, keyed by data.jsx's `icon` field — a
 * server blinking and pushing packets out, a browser loading, a phone feed
 * scrolling, a path being drawn, a terminal typing, a network pulsing, a
 * chat replying. Built from plain shapes (no icon set, no stock imagery) so
 * it stays in the site's typographic, no-photography language.
 *
 * Chrome (borders, window dots, placeholder bars) stays neutral ink so the
 * scene reads as a clean mock — color lives only in the part that's actually
 * moving (the blinking light, the flowing packet, the loading bars, the
 * caret, the pulsing nodes, the typing dots), tinted with the service's own
 * `tone`. That's the section's only use of color here; there's no longer a
 * full-bleed tone background behind it.
 *
 * The animation classes (svc-*) live in assets/css/global.css, alongside
 * this section's other keyframes, and are flattened by the shared
 * reduced-motion rule.
 */
const SVC_LINE = "rgba(11, 11, 11, 0.14)";
const SVC_LINE_STRONG = "rgba(11, 11, 11, 0.22)";
// Outlines (frames, rails, connectors) are drawn in the heading ink, as hairlines.
// The stage scales a scene up to 1.75x on desktop, so 0.6px lands at about 1px
// there, and on a phone (1x) it is the thinnest line the screen can draw.
// The stage enlarges a scene with CSS zoom (.svc-zoom in global.css), not a
// scale() transform: a border under 1px is rounded up to a whole pixel before
// a transform is applied, so 0.6px came out ~1.75px; under zoom the width is
// enlarged first (0.6 x 1.75 = 1.05) and then snapped, to one crisp pixel.
const SVC_INK = "#0b0b0b";
const SVC_HAIR = "0.6px";
const SVC_BORDER = `${SVC_HAIR} solid ${SVC_INK}`;

function ServiceScene({ icon, tone }) {
  switch (icon) {
    case "server":
      return (
        <div className="flex w-full max-w-[280px] flex-col gap-3">
          {[0, 1].map((row) => (
            <div
              key={row}
              className="flex items-center gap-3 rounded-[4px] px-4 py-3"
              style={{ border: SVC_BORDER }}
            >
              <span
                className="svc-blink h-2 w-2 shrink-0 rounded-full"
                style={{ background: tone, animationDelay: `${row * 0.5}s` }}
              />
              <span className="h-1.5 flex-1 rounded-full" style={{ background: SVC_LINE }} />
              <span className="h-1.5 w-8 rounded-full" style={{ background: SVC_LINE }} />
            </div>
          ))}
          <div className="relative mt-1 w-full" style={{ height: SVC_HAIR, background: SVC_INK }}>
            <span
              className="svc-flow top-1/2 h-2 w-2 -translate-y-1/2 rounded-full"
              style={{ background: tone }}
            />
          </div>
        </div>
      );
    case "globe":
      return (
        <div
          className="w-full max-w-[320px] overflow-hidden rounded-[8px] bg-paper"
          style={{ border: SVC_BORDER }}
        >
          <div
            className="flex items-center gap-2 px-3.5 py-2.5"
            style={{ borderBottom: SVC_BORDER }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="h-2 w-2 rounded-full"
                style={{ background: SVC_LINE_STRONG }}
              />
            ))}
            <span className="ml-2 h-2 flex-1 rounded-full" style={{ background: SVC_LINE }} />
          </div>
          <div className="flex flex-col gap-3 px-4 py-4">
            {[0.9, 0.6, 0.75].map((w, i) => (
              <span
                key={i}
                className="svc-grow h-2 rounded-full"
                style={{
                  background: tone,
                  opacity: 0.55,
                  "--svc-line-w": `${w * 100}%`,
                  animationDelay: `${i * 0.25}s`,
                }}
              />
            ))}
          </div>
        </div>
      );
    case "smartphone":
      return (
        <div
          className="relative h-[190px] w-[104px] overflow-hidden rounded-[20px]"
          style={{ border: SVC_BORDER }}
        >
          <div className="svc-scroll absolute inset-x-0 top-0 flex flex-col gap-2.5 p-2.5">
            {[...Array(6)].map((_, i) => (
              <span
                key={i}
                className="h-12 w-full shrink-0 rounded-[6px]"
                style={{ background: SVC_LINE }}
              />
            ))}
          </div>
        </div>
      );
    case "palette":
      return (
        <svg viewBox="0 0 120 70" className="h-24 w-full max-w-[280px]">
          <path
            d="M6 55 C 20 10, 60 10, 70 30 S 100 55, 114 20"
            fill="none"
            stroke={tone}
            strokeWidth="2.5"
            strokeLinecap="round"
            pathLength="1"
            className="svc-draw"
          />
          <circle cx="30" cy="18" r="4" fill={tone} fillOpacity="0.85" />
          <circle cx="60" cy="46" r="4" fill={tone} fillOpacity="0.55" />
          <circle cx="95" cy="14" r="4" fill={tone} fillOpacity="0.3" />
        </svg>
      );
    case "monitor":
      return (
        <div
          className="w-full max-w-[320px] overflow-hidden rounded-[8px] bg-paper"
          style={{ border: SVC_BORDER }}
        >
          <div
            className="flex items-center gap-2 px-3.5 py-2.5"
            style={{ borderBottom: SVC_BORDER }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="h-2 w-2 rounded-full"
                style={{ background: SVC_LINE_STRONG }}
              />
            ))}
          </div>
          <div className="flex flex-col gap-3 px-4 py-4">
            {[0.7, 0.5].map((w, i) => (
              <span
                key={i}
                className="svc-grow h-2 rounded-[2px]"
                style={{
                  background: tone,
                  opacity: 0.55,
                  "--svc-line-w": `${w * 100}%`,
                  animationDelay: `${i * 0.6}s`,
                }}
              />
            ))}
            <span className="svc-caret h-4 w-2 rounded-[1px]" style={{ background: tone }} />
          </div>
        </div>
      );
    case "cpu": {
      const nodes = [
        [20, 20],
        [20, 60],
        [70, 40],
        [120, 18],
        [120, 42],
        [120, 66],
      ];
      return (
        <svg viewBox="0 0 140 80" className="h-28 w-full max-w-[280px]">
          {/* viewBox units: this svg draws at 2x its viewBox, so 0.3 matches the 0.6px hairlines elsewhere. */}
          <g stroke={SVC_INK} strokeWidth="0.3">
            <line x1="20" y1="20" x2="70" y2="40" />
            <line x1="20" y1="60" x2="70" y2="40" />
            <line x1="70" y1="40" x2="120" y2="18" />
            <line x1="70" y1="40" x2="120" y2="42" />
            <line x1="70" y1="40" x2="120" y2="66" />
          </g>
          {nodes.map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r="5"
              fill={tone}
              className="svc-pulse-node"
              style={{ transformOrigin: `${cx}px ${cy}px`, animationDelay: `${i * 0.18}s` }}
            />
          ))}
        </svg>
      );
    }
    case "chat":
      return (
        <div className="flex w-full max-w-[260px] flex-col gap-3">
          <div
            className="max-w-[75%] rounded-[12px] rounded-bl-[3px] bg-paper px-4 py-2.5"
            style={{ border: SVC_BORDER }}
          >
            <span className="block h-2 w-20 rounded-full" style={{ background: SVC_LINE }} />
          </div>
          <div
            className="ml-auto flex max-w-[60%] items-center gap-1.5 rounded-[12px] rounded-br-[3px] px-4 py-3"
            style={{ background: `${tone}26` }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="svc-bounce-dot h-2 w-2 rounded-full"
                style={{ background: tone, animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        </div>
      );
    default:
      return null;
  }
}


/*
 * The section is a pinned story: one service on screen at a time, and the
 * scroll itself moves it — nothing here plays on a timer. Each scene carries
 * two numbers the scroll handler writes, --in (1 while it is still to come,
 * easing to 0 as it lands) and --out (0 while it is current, rising to 1 as
 * it leaves). Everything that moves is a calc() over those two in
 * global.css (.svc-*), so a frame is two custom properties per scene.
 *
 * Each scene flies its own path, so no two switches look alike:
 *   card   — where the illustration comes from and where it goes, with a
 *            3D turn on the way (vw/vh so the path scales with the screen)
 *   text   — the same for the words, in px; the title, blurb and tags ride
 *            it at 1×, 1.35× and 1.7×, which is what spreads them apart
 *            into layers while they move and settles them together at rest
 *   ghost  — which way the huge outlined number slides
 * The first scene never enters (it is already there when the section
 * pins) and the last never leaves, so their unused halves are left at 0.
 */
const SVC_PATHS = [
  {
    card: { ix: "80vw", iy: "14vh", iry: "-48deg", irz: "9deg", ox: "-34vw", oy: "-105vh", orx: "24deg", orz: "-16deg" },
    text: { tix: "0px", tiy: "140px", tox: "0px", toy: "-140px" },
    gx: "-30vw",
  },
  {
    card: { ix: "-70vw", iy: "75vh", iry: "40deg", irz: "-18deg", ox: "105vw", oy: "-12vh", ory: "-50deg", orz: "10deg" },
    text: { tix: "220px", tiy: "0px", tox: "-200px", toy: "0px" },
    gx: "30vw",
  },
  {
    card: { iy: "105vh", irx: "58deg", is: "-0.3", ox: "-105vw", oy: "10vh", ory: "52deg", orz: "-8deg" },
    text: { tix: "-220px", tiy: "0px", tox: "0px", toy: "-150px" },
    gx: "-30vw",
  },
  {
    card: { ix: "-10vw", iy: "-40vh", irx: "-30deg", irz: "12deg", is: "1.3", ox: "70vw", oy: "105vh", orz: "20deg" },
    text: { tix: "0px", tiy: "-150px", tox: "220px", toy: "0px" },
    gx: "30vw",
  },
  {
    card: { ix: "90vw", iy: "-20vh", iry: "-60deg", irz: "-10deg", ox: "-20vw", oy: "105vh", orx: "-40deg", os: "-0.3" },
    text: { tix: "0px", tiy: "160px", tox: "-220px", toy: "0px" },
    gx: "-30vw",
  },
  {
    card: { irz: "-25deg", is: "-0.7", oy: "-105vh", orx: "50deg", os: "0.2" },
    text: { tix: "200px", tiy: "60px", tox: "0px", toy: "-150px" },
    gx: "30vw",
  },
  {
    card: { ix: "-90vw", iy: "30vh", iry: "55deg", irz: "14deg" },
    text: { tix: "0px", tiy: "160px", tox: "0px", toy: "0px" },
    gx: "-30vw",
  },
];

// The scroll spent holding a scene still at each end of its stretch, as a
// share of one step: 0.18 leaves the middle 64% for the hand-over.
const SVC_HOLD = 0.18;
// Scroll per service, in viewports. The track height in global.css reads the
// same number (--svc-step), so the two always agree.
const SVC_STEP = 0.8;
const svcEase = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const svcClamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

function svcVars(i) {
  const p = SVC_PATHS[i % SVC_PATHS.length];
  const v = { "--gx": p.gx };
  Object.entries(p.card).forEach(([k, val]) => (v["--" + k] = val));
  Object.entries(p.text).forEach(([k, val]) => (v["--" + k] = val));
  v["--in"] = i === 0 ? 0 : 1;
  v["--out"] = 0;
  return v;
}

function Services() {
  const { useState, useEffect, useRef } = React;
  const trackRef = useRef(null);
  const [motion] = useState(() => !reducedMotion());
  const [active, setActive] = useState(0);
  // Bumped whenever `active` changes and folded into the current scene's key:
  // remounting the incoming illustration restarts its svc-* loop, so it reads
  // as starting up on arrival rather than already being mid-motion.
  const [cycle, setCycle] = useState(0);
  useEffect(() => {
    setCycle((c) => c + 1);
  }, [active]);

  useEffect(() => {
    if (!motion) return;
    const track = trackRef.current;
    if (!track) return;
    const scenes = Array.from(track.querySelectorAll("[data-svc-scene]"));
    const last = scenes.length - 1;

    let raf = 0;
    const update = () => {
      raf = 0;
      // SVC_STEP viewports of scroll per service; the track is sized to match.
      const vh = window.innerHeight * SVC_STEP;
      const p = Math.min(last, Math.max(0, -track.getBoundingClientRect().top / vh));
      scenes.forEach((el, i) => {
        const t = p - i;
        const span = 1 - 2 * SVC_HOLD;
        const inn = svcEase(svcClamp((-t - SVC_HOLD) / span));
        const out = svcEase(svcClamp((t - SVC_HOLD) / span));
        el.style.setProperty("--in", inn.toFixed(4));
        el.style.setProperty("--out", out.toFixed(4));
        const on = inn < 0.999 && out < 0.999;
        el.classList.toggle("is-on", on);
      });
      setActive(Math.round(p));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const ro = new ResizeObserver(onScroll);
    ro.observe(track);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [motion]);

  return (
    <section
      id="services"
      className={"svc-story overflow-x-clip bg-paper pt-24 sm:pt-32 lg:pt-40" + (motion ? " is-motion" : "")}
      style={{ "--svc-n": services.length, "--svc-step": SVC_STEP }}
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <SplitHeading
          as="h2"
          text="Powerful engineering services for your product"
          className="display text-display-lg max-w-[14ch]"
        />
      </div>

      <div ref={trackRef} className="svc-track">
        <div className="svc-pin">
          {services.map((s, i) => {
            const on = active === i;
            return (
              <article
                key={s.num}
                data-svc-scene
                aria-hidden={motion ? !on : undefined}
                className={"svc-scene" + (i % 2 ? " svc-scene--flip" : "") + (i === 0 ? " is-on" : "")}
                style={svcVars(i)}
              >
                <span aria-hidden className="svc-ghost display">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="svc-text">
                  <h3
                    className="svc-layer display text-[clamp(2.25rem,4.8vw,4.75rem)] font-black!"
                    style={{ "--k": 1 }}
                  >
                    {s.title}
                  </h3>
                  <p
                    className="svc-layer mt-5 max-w-md text-[15px] leading-[1.75] text-muted-2 sm:text-[16px]"
                    style={{ "--k": 1.35 }}
                  >
                    {s.blurb}
                  </p>
                  <div className="svc-layer mt-6 flex flex-wrap gap-2" style={{ "--k": 1.7 }}>
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        className="meta rounded-full border border-line px-3.5 py-2 text-ink/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="svc-card-wrap">
                  <div
                    aria-hidden
                    className="svc-glow"
                    style={{ background: `radial-gradient(closest-side, ${s.tone}40, transparent)` }}
                  />
                  {/* The illustration on its own, no window around it — it is
                      the moving part, so it carries the flight by itself. */}
                  <div className="svc-card">
                    <div className="svc-zoom flex w-full items-center justify-center">
                      <ServiceScene
                        key={on ? `on-${cycle}` : "off"}
                        icon={s.icon}
                        tone={s.tone}
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
