import { useCallback, useEffect, useRef, useState } from "react";
import closePhoto from "../images/people/3.png";
import together from "../images/people/2.png";
import shore from "../images/people/4.png";
import garden from "../images/garden.jpg";

const STORAGE_KEY = "nikki-kevin-rsvp";
const SAMPLE_DATE = "2027-06-12T15:00:00+08:00";

const plan = {
  when: "Date to come",
  where: "A garden",
  whereNote: "Venue name to come",
  dress: "Garden formal",
  dressNote:
    "Jackets and dresses. The ceremony is outdoors, so wear shoes you can stand in. White is for the couple.",
  day: [
    ["Ceremony", "In the garden."],
    ["Drinks", "On the lawn, after the vows."],
    ["Dinner", "One long table."],
  ],
};

const palette = [
  ["#143026", "Forest"],
  ["#f6f1e8", "Ivory"],
  ["#14120f", "Black"],
  ["#c6a35a", "Gold"],
];

const photos = [
  {
    src: closePhoto,
    width: 828,
    height: 1172,
    caption: "Nikki & Kevin",
    focus: "center 18%",
    alt: "Nikki and Kevin close together, her hand resting on his shoulder.",
  },
  {
    src: together,
    width: 882,
    height: 1099,
    caption: "Together",
    focus: "center center",
    alt: "Nikki and Kevin standing together under heart balloons.",
  },
  {
    src: shore,
    width: 869,
    height: 1163,
    caption: "By the water",
    focus: "center 62%",
    alt: "Nikki and Kevin walking hand in hand along the shore at sunset.",
  },
];

function loadReply() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && typeof saved.name === "string" && (saved.answer === "yes" || saved.answer === "no")) {
      return saved;
    }
  } catch {
    /* ignore a broken saved reply */
  }
  return null;
}

function useCountdown(target) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, new Date(target).getTime() - now);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
}

function Bloom() {
  const petals = [0, 45, 90, 135];
  return (
    <svg className="bloom" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <g className="bloom-petals">
        {petals.map((deg) => (
          <ellipse
            key={deg}
            cx="60"
            cy="34"
            rx="9"
            ry="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.7"
            transform={`rotate(${deg} 60 60)`}
          />
        ))}
        <circle cx="60" cy="60" r="4.5" fill="none" stroke="currentColor" strokeWidth="0.7" />
      </g>
    </svg>
  );
}

function Flourish({ draw = false }) {
  return (
    <svg
      className={draw ? "flourish flourish-draw" : "flourish"}
      viewBox="0 0 180 28"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M8 14h58M114 14h58" fill="none" stroke="currentColor" strokeWidth="0.8" />
      <path d="M90 4.5 98 14 90 23.5 82 14Z" fill="none" stroke="currentColor" strokeWidth="0.8" />
      <path d="M74 14c6-7 10-7 16 0M106 14c-6-7-10-7-16 0" fill="none" stroke="currentColor" strokeWidth="0.7" />
    </svg>
  );
}

function Envelope({ onOpened }) {
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    if (!opening) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const openGate = window.setTimeout(() => {
      document.documentElement.dataset.gate = "open";
    }, reduce ? 40 : 1080);
    const done = window.setTimeout(onOpened, reduce ? 320 : 1760);
    return () => {
      window.clearTimeout(openGate);
      window.clearTimeout(done);
    };
  }, [opening, onOpened]);

  return (
    <div className={opening ? "gate is-opening" : "gate"}>
      <button type="button" className="gate-open" onClick={() => setOpening(true)}>
        <span className="env" aria-hidden="true">
          <span className="env-back" />
          <span className="env-letter">
            <span>Nikki</span>
            <span>&amp; Kevin</span>
          </span>
          <span className="env-pocket" />
          <span className="env-flap" />
          <span className="env-seal">NK</span>
        </span>
        <span className="gate-cta">Tap to Open</span>
      </button>
    </div>
  );
}

function Photos() {
  const dialogRef = useRef(null);
  const [open, setOpen] = useState(null);
  const current = photos.find((photo) => photo.caption === open);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    if (!open) {
      if (dialog.open) dialog.close();
      return undefined;
    }
    if (!dialog.open) dialog.showModal();
    function onClose() {
      setOpen(null);
    }
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, [open]);

  return (
    <section className="us" id="us" aria-labelledby="us-title">
      <h2 id="us-title">Us</h2>
      <Flourish />
      <p className="lede">A few photos of us. Tap one to enlarge.</p>
      <ul className="album">
        {photos.map((photo, index) => (
          <li key={photo.caption} data-reveal="rise" style={{ "--i": index }}>
            <button type="button" className="shot" onClick={() => setOpen(photo.caption)}>
              <img
                src={photo.src}
                width={photo.width}
                height={photo.height}
                alt=""
                style={{ objectPosition: photo.focus }}
              />
              <span>{photo.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dialogRef} className="lightbox" aria-label={current ? current.caption : "Photo"}>
        {current ? (
          <figure>
            <img src={current.src} width={current.width} height={current.height} alt={current.alt} />
            <figcaption>{current.caption}</figcaption>
          </figure>
        ) : null}
        <form method="dialog">
          <button type="submit" className="btn btn-line">
            Close
          </button>
        </form>
      </dialog>
    </section>
  );
}

export default function App() {
  const sampleDate = new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(SAMPLE_DATE));

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return undefined;
    const targets = document.querySelectorAll("[data-reveal]");
    if (!targets.length) return undefined;
    document.documentElement.classList.add("io-reveal");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio <= 0) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0 },
    );
    targets.forEach((node) => io.observe(node));
    return () => {
      io.disconnect();
      document.documentElement.classList.remove("io-reveal");
    };
  }, []);

  const [sealed, setSealed] = useState(true);
  const finish = useCallback(() => {
    document.documentElement.dataset.gate = "open";
    setSealed(false);
    window.requestAnimationFrame(() => {
      document.getElementById("invite-title")?.focus({ preventScroll: true });
    });
  }, []);

  return (
    <>
      {sealed ? <Envelope onOpened={finish} /> : null}
      <p className="sr" role="status">
        {sealed ? "" : "The invitation is open."}
      </p>
      <div className="site" inert={sealed}>
      <a className="skip" href="#details">
        Skip to the details
      </a>
      <header className="nav">
        <a className="brand" href="#top" translate="no">
          NK
        </a>
        <nav aria-label="Invitation">
          <a href="#us">Us</a>
          <a href="#garden">Garden</a>
          <a href="#details">Details</a>
          <a href="#day">The Day</a>
          <a href="#dress">Attire</a>
        </nav>
        <a className="nav-reply" href="#rsvp">
          Reply
        </a>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="invite-title">
          <Bloom />
          <p className="eyebrow">You are invited</p>
          <h1 id="invite-title" tabIndex={-1} translate="no">
            <span>Nikki</span>
            <span className="amp">&amp; Kevin</span>
          </h1>
          <Flourish draw />
          <p className="sample">{sampleDate}</p>
          <Countdown />
          <p className="fine center">A sample date, until Nikki &amp; Kevin set the real day.</p>
          <p className="hero-actions">
            <a className="btn btn-fill" href="#rsvp">
              Reply
            </a>
            <a className="btn btn-line" href="#day">
              The Day
            </a>
          </p>
        </section>

        <Photos />

        <section className="garden" id="garden" aria-labelledby="garden-title">
          <h2 id="garden-title">The Garden</h2>
          <Flourish />
          <figure className="polaroid" data-reveal="frame">
            <div className="frame">
              <img
                src={garden}
                width="900"
                height="445"
                alt="Forest-green drapes and crystal chandeliers opening onto a garden."
                fetchPriority="high"
              />
            </div>
            <figcaption>In the garden</figcaption>
          </figure>
          <p className="lede">
            The wedding is outdoors, under green drapes. The venue name is still to come.
          </p>
        </section>

        <section className="details" id="details" aria-labelledby="details-title">
          <h2 id="details-title">The Details</h2>
          <Flourish />
          <dl className="facts">
            <div data-reveal="rise" style={{ "--i": 0 }}>
              <dt>When</dt>
              <dd>
                {plan.when}
                <span>{sampleDate} is only a sample.</span>
              </dd>
            </div>
            <div data-reveal="rise" style={{ "--i": 1 }}>
              <dt>Where</dt>
              <dd>
                {plan.where}
                <span>{plan.whereNote}</span>
              </dd>
            </div>
            <div data-reveal="rise" style={{ "--i": 2 }}>
              <dt>Dress</dt>
              <dd>
                {plan.dress}
                <span>The colors are below.</span>
              </dd>
            </div>
          </dl>
        </section>

        <section className="day" id="day" aria-labelledby="day-title">
          <h2 id="day-title">The Day</h2>
          <Flourish />
          <p className="lede">Hours are not set. This is the order of the day.</p>
          <ol>
            {plan.day.map(([title, text], index) => (
              <li key={title} data-reveal="rise" style={{ "--i": index }}>
                <strong>{title}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="dress" id="dress" aria-labelledby="dress-title">
          <h2 id="dress-title">Attire</h2>
          <Flourish />
          <p className="dress-name">{plan.dress}</p>
          <p className="lede">{plan.dressNote}</p>
          <ul className="swatches">
            {palette.map(([color, name], index) => (
              <li key={name} data-reveal="rise" style={{ "--i": index }}>
                <span style={{ background: color }} />
                {name}
              </li>
            ))}
          </ul>
        </section>

        <Rsvp />
      </main>

      <footer className="foot">
        <Bloom />
        <p translate="no">Nikki &amp; Kevin</p>
        <a href="#rsvp">Reply</a>
      </footer>
      </div>
    </>
  );
}

function Countdown() {
  const left = useCountdown(SAMPLE_DATE);
  const parts = [
    ["Days", left.days],
    ["Hours", left.hours],
    ["Minutes", left.minutes],
    ["Seconds", left.seconds],
  ];
  return (
    <div className="clock" aria-label="Time until the sample date">
      {parts.map(([label, value], index) => (
        <div key={label} style={{ "--i": index }}>
          <strong key={value}>{String(value).padStart(2, "0")}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

function Rsvp() {
  const [name, setName] = useState("");
  const [answer, setAnswer] = useState(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(null);
  const nameRef = useRef(null);
  const yesRef = useRef(null);

  useEffect(() => {
    const existing = loadReply();
    if (existing) setSaved(existing);
  }, []);

  function submit(event) {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Add your name, then choose yes or no.");
      nameRef.current?.focus();
      return;
    }
    if (!answer) {
      setError("Choose yes or no.");
      yesRef.current?.focus();
      return;
    }
    const reply = { name: trimmed, answer };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reply));
    setSaved(reply);
    setError("");
  }

  function edit() {
    if (!saved) return;
    setName(saved.name);
    setAnswer(saved.answer);
    setSaved(null);
    setError("");
  }

  return (
    <section className="rsvp" id="rsvp" aria-labelledby="rsvp-title">
      <h2 id="rsvp-title">Will You Come?</h2>
      <Flourish />
      <div className="card" data-reveal="rise">
        {saved ? (
          <div className="thanks">
            <p>
              {saved.answer === "yes"
                ? `${saved.name}, yes is saved on this device.`
                : `${saved.name}, no is saved on this device.`}
            </p>
            <p className="fine">
              Nikki &amp; Kevin are not receiving replies yet. This stays in the browser until a real reply box is connected.
            </p>
            <button type="button" className="btn btn-line" onClick={edit}>
              Change Reply
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <label htmlFor="guest-name">Your name</label>
            <input
              ref={nameRef}
              id="guest-name"
              name="name"
              type="text"
              autoComplete="name"
              spellCheck={false}
              value={name}
              aria-invalid={Boolean(error && !name.trim())}
              aria-describedby={error ? "reply-error" : undefined}
              onChange={(event) => setName(event.target.value)}
            />
            <fieldset>
              <legend>Will you come?</legend>
              <div className="choice">
                <label>
                  <input
                    ref={yesRef}
                    type="radio"
                    name="attending"
                    value="yes"
                    checked={answer === "yes"}
                    onChange={() => setAnswer("yes")}
                  />
                  Yes
                </label>
                <label>
                  <input
                    type="radio"
                    name="attending"
                    value="no"
                    checked={answer === "no"}
                    onChange={() => setAnswer("no")}
                  />
                  No
                </label>
              </div>
            </fieldset>
            <p id="reply-error" className="error" role="alert" aria-live="polite">
              {error}
            </p>
            <button className="btn btn-fill" type="submit">
              Send Reply
            </button>
            <p className="fine">A preview only. Nothing is emailed. The reply stays on this device.</p>
          </form>
        )}
      </div>
    </section>
  );
}
