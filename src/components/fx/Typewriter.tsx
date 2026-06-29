"use client";

import { useEffect, useState } from "react";

const PHRASES = ["web apps", "MVPs that scale", "clean APIs", "your idea →"];

export default function Typewriter() {
  const [text, setText] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(PHRASES[0]);
      return;
    }

    let phrase = 0;
    let chars = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = PHRASES[phrase];
      setText(word.slice(0, chars));

      if (!deleting) {
        chars++;
        if (chars > word.length) {
          deleting = true;
          timer = setTimeout(tick, 1400);
          return;
        }
      } else {
        chars--;
        if (chars === 0) {
          deleting = false;
          phrase = (phrase + 1) % PHRASES.length;
        }
      }
      timer = setTimeout(tick, deleting ? 45 : 90);
    };

    tick();
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="typeline">
      <span className="prompt">&gt;</span>
      building <span className="tw">{text}</span>
      <span className="cursor">_</span>
    </div>
  );
}
