import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, ArrowLeft, Play, X } from "lucide-react";
import { useMotionSettings } from "@/components/studio/Motion";
import NotFound from "./not-found";
import "../films.css";

const films = [
  [
    "serein",
    "Serein",
    "Fragrance",
    "A fragrance launch built around the way light catches amber glass.",
    "I open tight on the ribbed cap, pull back to reveal the label, then lift the cap away. The pause before the final shot gives the name time to register.",
  ],
  [
    "olea",
    "Olea",
    "Skincare",
    "Give a serum a sense of weight and texture in ten seconds.",
    "I paired pale green glass with drifting bubbles. A closer look at the dropper slows the rhythm before the bottle returns to fill the frame.",
  ],
  [
    "zippa",
    "Zippa",
    "Beverage",
    "Make a citrus soda feel bright and fizzy on a small screen.",
    "Orange slices repeat the circle of the can. I tilt the lettering with the product and cut between wide and tight shots to keep the flavor in view.",
  ],
  [
    "nightglass",
    "Nightglass",
    "Optics",
    "Introduce a 35 mm prime lens through the movement of its aperture.",
    "I used oversized numerals to establish the focal length, then moved in close to show the aperture blades working together.",
  ],
  [
    "vela",
    "Vela",
    "Fintech",
    "Connect a physical card to its controls in a banking app.",
    "The card moves from a lineup of metallic finishes into the phone. Keeping its color consistent gives the eye a single object to follow.",
  ],
  [
    "dayfold",
    "Dayfold",
    "Planning",
    "Show how a single tap turns a task list into a schedule.",
    "I held the camera still as the same five cards moved into place. Each task keeps its color so you can follow it through the sort.",
  ],
  [
    "mote",
    "Mote",
    "Meeting AI",
    "Follow a spoken promise from a meeting into a task list.",
    "A moving waveform gives way to a transcript. I isolate the action and its deadline so the viewer can check the result against the original words.",
  ],
  [
    "bend",
    "BEND",
    "Music",
    "Show a first-time user how to build a loop in a sampler.",
    "I timed the interface changes to the beat. As new sounds enter, the sequencer lights up to show where each one sits in the loop.",
  ],
].map(([id, name, topic, brief, process], i) => ({
  id,
  name,
  topic,
  brief,
  process,
  seconds: i < 3 ? 10 : 15,
  category: i < 4 ? "Products" : "Interfaces",
}));
const contact = "/contact?project=motion";
function StartProject() {
  return (
    <Link className="performance-button" href={contact}>
      START A MOTION PROJECT <ArrowUpRight size={18} />
    </Link>
  );
}

function Reel() {
  const { enabled } = useMotionSettings();
  const section = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLVideoElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end start"],
  });
  const rise = useTransform(scrollYProgress, [0, 1], ["0%", "-55%"]);
  const fall = useTransform(scrollYProgress, [0, 1], ["0%", "54%"]);
  const zoom = useTransform(scrollYProgress, [0, 0.7], [1, 1.36]);
  useEffect(() => {
    const video = preview.current;
    if (!video || !enabled || open) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [enabled, open]);
  function watch() {
    dialog.current?.showModal();
    setOpen(true);
    const video = player.current!;
    video.currentTime = 0;
    void video.play().catch(() => {});
  }
  return (
    <div ref={section} className={enabled ? "film-track" : undefined}>
      <section className="film-hero">
        <div className="film-intro">
          <span className="film-meta">
            TAHA SOHAIL &nbsp; / &nbsp; MOTION DESIGN
          </span>
          <h1>
            <em>Motion</em> films.
          </h1>
          <p>
            Product launches and app demos in motion. Eight independent concept
            films, from fragrance to fintech.
          </p>
          <button className="performance-button" onClick={watch}>
            <Play size={16} fill="currentColor" /> PLAY REEL &nbsp; 00:24
          </button>
        </div>
        <button
          className="film-strips"
          onClick={watch}
          aria-label="Watch the showreel with sound"
        >
          <motion.img
            style={enabled ? { y: rise } : undefined}
            src="/films/olea.jpg"
            alt=""
          />
          <motion.video
            ref={preview}
            style={enabled ? { scale: zoom } : undefined}
            src={enabled ? "/films/preview.mp4" : undefined}
            muted
            loop
            playsInline
            poster="/films/serein.jpg"
            aria-hidden="true"
          />
          <motion.img
            style={enabled ? { y: fall } : undefined}
            src="/films/zippa.jpg"
            alt=""
          />
        </button>
        <a className="film-meta film-down" href="#films">
          <ArrowDown size={16} /> EXPLORE THE FILMS
        </a>
        <dialog
          className="film-dialog"
          ref={dialog}
          aria-label="Motion showreel"
          onClose={() => {
            player.current?.pause();
            setOpen(false);
          }}
        >
          <button
            onClick={() => dialog.current?.close()}
            aria-label="Close reel"
          >
            <X />
          </button>
          <video
            ref={player}
            controls
            playsInline
            preload="none"
            aria-label="Taha Sohail motion showreel"
            src="/films/showreel.mp4"
          />
        </dialog>
      </section>
    </div>
  );
}
function Gallery() {
  const [filter, setFilter] = useState("All");
  return (
    <div className="film-page">
      <Reel />
      <section className="film-gallery" id="films">
        <div className="film-head">
          <h2>Selected films</h2>
          <div>
            {["All", "Products", "Interfaces"].map((label) => (
              <button
                key={label}
                onClick={() => setFilter(label)}
                aria-pressed={filter === label}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="film-grid">
          {films
            .filter((f) => filter === "All" || f.category === filter)
            .map((f) => (
              <Link key={f.id} href={"/motion/" + f.id}>
                <div>
                  <img loading="lazy" src={"/films/" + f.id + ".jpg"} alt="" />
                  <span>00:{f.seconds}</span>
                </div>
                <h3>
                  {f.name}
                  <ArrowUpRight size={19} />
                </h3>
                <small>{f.topic}</small>
              </Link>
            ))}
        </div>
        <StartProject />
      </section>
    </div>
  );
}
export default function Films({ id }: { id?: string }) {
  if (!id) return <Gallery />;
  const index = films.findIndex((f) => f.id === id);
  if (index < 0) return <NotFound />;
  const film = films[index],
    next = films[(index + 1) % films.length];
  return (
    <article className="film-page film-detail">
      <div>
        <Link href="/motion" className="film-meta">
          <ArrowLeft size={16} /> ALL FILMS
        </Link>
        <h1>{film.name}</h1>
        <span className="film-meta">
          {film.topic} / Concept film / {film.seconds}s
        </span>
        <p>{film.brief}</p>
        <p>{film.process}</p>
        <StartProject />
        <Link className="film-next" href={"/motion/" + next.id}>
          Next film · {next.name} <ArrowUpRight size={18} />
        </Link>
      </div>
      <video
        controls
        playsInline
        preload="none"
        aria-label={film.name + " concept film"}
        src={"/films/" + film.id + ".mp4"}
        poster={"/films/" + film.id + ".jpg"}
      />
    </article>
  );
}
