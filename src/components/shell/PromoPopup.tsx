"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import "./alia-popup.css";

/* Alia "Mystery Discount" quiz popup, rebuilt from the captured widget DOM
   (reference/popup-alia.json = step 1, popup-alia-step2.json = step 2). */

const STORAGE_KEY = "rise-alia-popup-dismissed";
/* The trigger delay lives in Alia's backend config (not reachable from the capture); 5s matches what was observed. */
const SHOW_DELAY_MS = 5000;
const DESKTOP_QUERY = "(min-width: 1024px)";

const ANSWERS = [
  { id: "alia-6ve3dz4ribbys5du", label: "🧏 I’m deaf / hard of hearing" },
  { id: "alia-9pdmoumohnkarmtp", label: "🦻 I use hearing aids / CI" },
  { id: "alia-rpnw2s40sjxwht2a", label: "😴 I’m a heavy sleeper" },
  { id: "alia-2yozhe8u9o855ayx", label: "⚡ I have ADHD" },
  { id: "alia-yxq1zifjcvq5zmjy", label: "🎁 Shopping for a gift" },
];

const BUTTON_CLASS =
  "flex text-center duration-200 gap-2 justify-center items-center line-clamp-1 transition-[transform,color,background-color,opacity,box-shadow] cursor-pointer disabled:pointer-events-none w-full";

type Step = "quiz" | "email" | "done";

function readDismissed() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function writeDismissed() {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    /* storage unavailable (private mode) — popup just shows again next load */
  }
}

function CloseGlyph() {
  return (
    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" fontSize="inherit" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
      <path fill="none" d="M0 0h24v24H0z" />
      <path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
    </svg>
  );
}

function Heading({ ids }: { ids: [string, string, string] }) {
  return (
    <div id={ids[0]} className="animate-fade-in-up">
      <div id={ids[1]} className="alia-style-heading-2" role="heading" aria-level={2}>
        <p>You&apos;ve Got A</p>
      </div>
      <div id={ids[2]} className="alia-style-heading-1" role="heading" aria-level={1}>
        <p>Mystery Discount</p>
      </div>
    </div>
  );
}

export function PromoPopup() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("quiz");
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);
  const [desktop, setDesktop] = useState(true);

  useEffect(() => {
    if (readDismissed()) return;
    const timer = window.setTimeout(() => setOpen(true), SHOW_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY);
    const update = () => setDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const dismiss = useCallback(() => {
    writeDismissed();
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, dismiss]);

  if (!open) return null;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(true);
      return;
    }
    writeDismissed();
    setStep("done");
  };

  // Desktop and mobile designs use different element ids in Alia (their CSS is keyed on ids).
  const ids = desktop
    ? { root: "alia-u03bdg57ecohmft1", content: "alia-nhh5o89j5sgmw9nw", logo: "alia-rwofmaz2692929ne", closeWrap: "alia-nzsdcfx7y68cxi9y", close: "alia-jw3licwfxaliqlsi", image: "alia-q9qgazjzhu5l2ydy" }
    : { root: "alia-hwru4x22qdhdl2i1", content: "alia-pjdikd4wwt66bz5o", logo: "alia-colrmy4nbjoil77k", closeWrap: "alia-chlpfio0gfwirx3y", close: "alia-chvvwh5qbj0yjyon", image: "alia-i96xb2icy1b1r1d1" };

  return (
    <div
      style={{ position: "fixed", outline: "none", display: "block", inset: 0, width: "100%", height: "100%", zIndex: 2147483647 }}
      id="alia-root-372932"
      tabIndex={-1}
      aria-modal="true"
      role="dialog"
      aria-label="Promotional popup"
    >
      <div id="alia-popup-root-alia-u03bdg57ecohmft1" className="w-full h-full">
        <div
          id={ids.root}
          className="animate-fade-in-up"
          style={{ inset: "unset", zIndex: "unset", width: "100%", height: "100%", maxWidth: "unset", maxHeight: "unset", minWidth: "unset", minHeight: "unset", rotate: "unset", transform: "unset", transformOrigin: "unset" }}
        >
          <div id={ids.content}>
            <img id={ids.logo} src="/risebands-demo/cdn/alia/popup-logo.webp" alt="Logo" className="animate-fade-in-up" />

            {step === "quiz" && (
              <>
                <Heading ids={["alia-7n8m0x5grq3pdtbd", "alia-l5lzjox90g9m1gsq", "alia-gba10n02vc3xx7gi"]} />
                <div id="alia-ifemdzl4aey4m8ji" className="animate-fade-in-up">
                  <div id="alia-6vzzawt7eqqptcd8" className="alia-style-body-2">
                    <p>Which sounds like you?</p>
                  </div>
                </div>
                <div id="alia-b7hi64nfnie0zu6e" className="animate-fade-in-up">
                  {ANSWERS.map((answer) => (
                    <button
                      key={answer.id}
                      id={answer.id}
                      type="button"
                      aria-disabled="false"
                      className={`${BUTTON_CLASS} shiny alia-style-button-primary shiny`}
                      onClick={() => setStep("email")}
                    >
                      {answer.label}
                    </button>
                  ))}
                  <button
                    id="alia-sxqtyj01o6z6zkjp"
                    type="button"
                    aria-disabled="false"
                    className={`${BUTTON_CLASS} alia-style-button-plain`}
                    onClick={() => setStep("email")}
                  >
                    ✕ No thanks, I’d rather not say
                  </button>
                </div>
              </>
            )}

            {step === "email" && (
              <>
                <Heading ids={["alia-x23v40ruql4ume6u", "alia-jtyse97kxn4a3n7s", "alia-q1femwk3n4bf0eaf"]} />
                <div id="alia-0ufbo1nru9biwrln" className="alia-style-body-default animate-fade-in-up">
                  <p>Enter your email and we&apos;ll send your mystery offer straight to your inbox.</p>
                </div>
                <form id="alia-axasl4bbzeit3nry" className="flex flex-col gap-3 animate-fade-in-up" onSubmit={submit} noValidate>
                  <label className="text-primary-500 focus-within:text-accent transition duration-150 flex flex-col gap-1 items-stretch">
                    <input
                      className={`transition duration-150 alia-style-input focus-within:ring-2 outline-none !normal-case${error ? " alia-error" : ""}`}
                      id="alia-673a0otiq6aegfgw"
                      placeholder="Your email address"
                      autoComplete="email"
                      name="email"
                      type="email"
                      aria-label="Email"
                      aria-required="true"
                      aria-invalid={error}
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        setError(false);
                      }}
                    />
                  </label>
                  <button
                    id="alia-i65ttp82rocu0365"
                    type="submit"
                    aria-disabled="false"
                    className={`${BUTTON_CLASS} shiny alia-style-button-primary shiny`}
                  >
                    claim now
                  </button>
                </form>
              </>
            )}

            {step === "done" && (
              <>
                <div id="alia-6flc36lqeczwag5d" className="animate-fade-in-up">
                  <div id="alia-4h85qhadx5rmh74c" className="alia-style-heading-2" role="heading" aria-level={2}>
                    <p>Check your inbox!</p>
                  </div>
                </div>
                <div id="alia-sa704k4votwj2oxf" className="alia-style-body-default animate-fade-in-up">
                  <p>Your mystery offer is on its way to {email.trim()}.</p>
                </div>
                <div id="alia-mzdyvuulbvqwvfv2" className="animate-fade-in-up">
                  <button type="button" className={`${BUTTON_CLASS} shiny alia-style-button-primary shiny`} onClick={dismiss}>
                    Continue shopping
                  </button>
                </div>
              </>
            )}
          </div>

          <div id={ids.closeWrap}>
            <div
              tabIndex={0}
              role="button"
              aria-disabled="false"
              id={ids.close}
              aria-label="Close popup"
              className="animate-fade-in"
              onClick={dismiss}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") dismiss();
              }}
            >
              <div className="flex flex-col justify-center">
                <CloseGlyph />
              </div>
            </div>
          </div>
          <img id={ids.image} src="/risebands-demo/cdn/alia/popup-image.webp" alt="Image" />
        </div>
      </div>
    </div>
  );
}
