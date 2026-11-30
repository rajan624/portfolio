import React, { useCallback, useEffect, useState } from "react";
import {
  Nav,
  Hero,
  About,
  Experience,
  Work,
  Projects,
  Skills,
  Education,
  Contact,
  Footer,
} from "./components/Sections";
import "./styles.css";

export default function App() {
  const [toast, setToast] = useState("");

  const notify = useCallback((msg) => {
    setToast(msg);
    clearTimeout(notify.t);
    notify.t = setTimeout(() => setToast(""), 1800);
  }, []);

  // Reveal-on-scroll
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const showAll = /[?&]static(=|&|$)/.test(window.location.search);
    if (showAll || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("is-in");
      else io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <div className="bg-grid" aria-hidden="true" />
      <Nav />
      <main>
        <Hero notify={notify} />
        <About />
        <Experience />
        <Work />
        <Projects />
        <Skills />
        <Education />
        <Contact notify={notify} />
      </main>
      <Footer />
      <div className={"toast mono" + (toast ? " is-on" : "")} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  );
}
