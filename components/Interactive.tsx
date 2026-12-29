"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, X, Maximize2, Copy, Check } from "lucide-react";
import { portfolio as p } from "../lib/portfolio";
const sections = ["Home", "Work", "About", "Experience", "Skills", "Contact"];
export function Nav() {
  const [active, setActive] = useState("home"),
    [open, toggle] = useState(false);
  useEffect(() => {
    const update = () => {
      const current = sections
        .map((name) => document.getElementById(name.toLowerCase()))
        .filter((el) => el && el.getBoundingClientRect().top < 125)
        .pop();
      setActive(
        scrollY + innerHeight >= document.documentElement.scrollHeight - 3
          ? "contact"
          : current?.id || "home",
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <nav className="wrap">
        <a className="logo" href="#home" onClick={() => toggle(false)}>
          <span>VP</span>
          {p.name}
        </a>
        <button
          className="menu"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <div className={open ? "links open" : "links"}>
          {sections.map((name) => (
            <a
              key={name}
              href={"#" + name.toLowerCase()}
              aria-current={
                active === name.toLowerCase() ? "location" : undefined
              }
              onClick={() => toggle(false)}
            >
              {name}
              {name === "Contact" && <ArrowUpRight size={16} />}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
export function Gallery({
  images,
  name,
}: {
  images: string[][];
  name: string;
}) {
  const [selected, set] = useState(0),
    dialog = useRef<HTMLDialogElement>(null);
  const [file, label] = images[selected],
    src = "/images/projects/" + file + ".webp",
    mock = file.includes("answer");
  const dimensions: Record<string, [number, number]> = {
    jarvis: [1432, 825],
    desktop: [1280, 850],
    "desktop-answer": [1280, 1120],
    mobile: [390, 844],
    "mobile-answer": [390, 1430],
  };
  const [width, height] = dimensions[file];
  const alt = name + " — " + label + (mock ? " (mock response)" : "");
  return (
    <figure>
      <button
        className="preview"
        aria-label={"Enlarge " + alt}
        onClick={() => dialog.current?.showModal()}
      >
        <Image unoptimized src={src} width={width} height={height} alt={alt} />
        <Maximize2 />
      </button>
      {images.length > 1 && (
        <div className="choices">
          {images.map(([key, text], i) => (
            <button
              key={key}
              aria-pressed={i === selected}
              onClick={() => set(i)}
            >
              {text}
            </button>
          ))}
        </div>
      )}
      {mock && (
        <figcaption>Mock response for interface demonstration.</figcaption>
      )}
      <dialog ref={dialog} aria-label={alt}>
        <div className="bar">
          <a href={src} target="_blank" rel="noopener noreferrer">
            Full resolution ↗
          </a>
          <button
            aria-label="Close screenshot"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <Image unoptimized src={src} width={width} height={height} alt={alt} />
        {mock && <p>Mock response for interface demonstration.</p>}
      </dialog>
    </figure>
  );
}
export function Flow({ steps }: { steps: string[][] }) {
  const [selected, set] = useState(0);
  return (
    <div>
      <div className="choices flow">
        {steps.map(([label], i) => (
          <button
            key={label}
            aria-pressed={i === selected}
            onClick={() => set(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <p aria-live="polite">{steps[selected][1]}</p>
    </div>
  );
}
export function CopyEmail() {
  const [copied, set] = useState(false);
  return (
    <button
      aria-label={copied ? "Copied" : "Copy email"}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(p.email);
          set(true);
        } catch {
          window.prompt("Copy email", p.email);
        }
      }}
    >
      {copied ? <Check /> : <Copy />}
    </button>
  );
}
