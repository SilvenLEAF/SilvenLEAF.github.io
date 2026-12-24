import { useEffect, useState, type FormEvent } from "react";
import roadmap from "../../data/roadmap.json";
import dreamSkills from "../../data/dreamskills.json";
import "../../styles/Roadmap.scss";
import MilestoneCard, { getCounts, type Progress } from "./MilestoneCard";
import BackToTop from "../common/BackToTop";

const storageKey = "silvenleaf-roadmap-checklist-v1";

function readProgress(): Progress {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    return saved && typeof saved === "object" && !Array.isArray(saved)
      ? saved
      : {};
  } catch {
    return {};
  }
}

export default function Roadmap() {
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState<Progress>(readProgress);
  const [storageAvailable, setStorageAvailable] = useState(true);
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(progress));
      setStorageAvailable(true);
    } catch {
      setStorageAvailable(false);
    }
  }, [progress]);

  function toggleItem(key: string, checked: boolean) {
    setProgress((current) => ({ ...current, [key]: checked }));
  }

  function handleUnlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password === roadmap.accessCode) {
      setOpen(true);
      setPassword("");
      setError("");
    } else {
      setError("That password doesn’t match. Please try again.");
    }
  }

  if (!open)
    return (
      <main className="roadmap-gate">
        <a className="roadmap-back" href="/">
          ← <span>BACK TO THE WORLD</span>
        </a>
        <div className="gate-layout">
          <section
            className="gate-story"
            aria-label="A letter to my future self"
          >
            <div className="gate-story-top">
              <span>THE JOURNEY WITHIN</span>
              <span>✦</span>
              <span>NO. 01</span>
            </div>
            <div className="gate-art" aria-hidden="true">
              <span className="gate-art-ring gate-art-ring-one" />
              <span className="gate-art-ring gate-art-ring-two" />
              <span className="gate-art-sun" />
              <span className="gate-art-mountain gate-art-mountain-back" />
              <span className="gate-art-mountain gate-art-mountain-front" />
              <span className="gate-art-star">✳</span>
            </div>
            <div className="gate-story-bottom">
              <span>以梦为魂</span>
              <span>WITH DREAMS AS MY SOUL</span>
            </div>
          </section>
          <section className="gate-card" aria-labelledby="gate-title">
            <div className="gate-icon" aria-hidden="true">
              <i className="fas fa-lock" />
            </div>
            <p className="roadmap-kicker">A LITTLE CORNER OF THE UNIVERSE</p>
            <h1 id="gate-title">
              For the person
              <br />
              <em>I'm becoming.</em>
            </h1>
            <p className="gate-description">
              A collection of dreams, milestones, and all the paths that lead to
              tomorrow.
            </p>
            <form className="roadmap-unlock-form" onSubmit={handleUnlock}>
              <label htmlFor="roadmap-password">Your password</label>
              <div className="gate-input-wrap">
                <i className="fas fa-key" aria-hidden="true" />
                <input
                  className="gate-password-input"
                  id="roadmap-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "gate-password-error" : undefined}
                  required
                />
                <button
                  type="button"
                  className="gate-password-toggle"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((value) => !value)}
                >
                  <i
                    className={`far ${
                      showPassword ? "fa-eye-slash" : "fa-eye"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
              {error && (
                <p
                  className="roadmap-unlock-error"
                  id="gate-password-error"
                  role="alert"
                >
                  {error}
                </p>
              )}
              <button type="submit" className="gate-button">
                Open the journey <span aria-hidden="true">↗</span>
              </button>
            </form>
            <p className="gate-footnote">
              A PERSONAL ROADMAP <span>✦</span> MADE WITH HOPE
            </p>
          </section>
        </div>
        <span className="roadmap-side-note" aria-hidden="true">
          DREAMS ARE DESTINATIONS IN THE MAKING
        </span>
      </main>
    );

  const overall = roadmap.chapters.reduce(
    (totals, chapter) => {
      for (const milestone of chapter.milestones) {
        const counts = getCounts(chapter.id, milestone, progress);
        totals.done += counts.done;
        totals.total += counts.total;
      }
      return totals;
    },
    { done: 0, total: 0 }
  );
  const overallPercent = overall.total
    ? Math.round((overall.done / overall.total) * 1000) / 10
    : 0;

  return (
    <main className="roadmap-page">
      <header className="roadmap-topbar">
        <a href="/" className="roadmap-wordmark">
          $ilvenLEAF
        </a>
        <div className="roadmap-top-actions">
          <span className="roadmap-private">
            <i className="fas fa-lock" aria-hidden="true" /> MY JOURNEY
          </span>
          <a href="/">
            Back to portfolio <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>
      <div className="roadmap-shell">
        <section
          className="roadmap-overview roadmap-overall"
          aria-label="Overall roadmap progress"
        >
          <div className="overall-summary">
            <span className="overview-label">MY JOURNEY SO FAR</span>
            <strong>
              {overallPercent}
              <span className="overall-percent-sign">%</span>
            </strong>
            <span className="overall-count">
              {overall.done} of {overall.total} steps completed
            </span>
          </div>
          <div className="overall-track-wrap">
            <div
              className="overview-track"
              role="progressbar"
              aria-label="Overall checklist progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={overallPercent}
              aria-valuetext={`${overall.done} of ${overall.total} steps completed`}
            >
              <div style={{ width: `${overallPercent}%` }} />
            </div>
            <span>Every small step brings you closer. ✦</span>
          </div>
        </section>
        <section className="roadmap-hero">
          <div className="roadmap-hero-copy">
            <p className="roadmap-kicker">
              <span>✦</span> {roadmap.eyebrow}
            </p>
            <h1>{roadmap.title}</h1>
            <p className="roadmap-subtitle">{roadmap.subtitle}</p>
            <div className="roadmap-signature">
              <span>✳</span> A WORK IN PROGRESS, JUST LIKE ME
            </div>
          </div>
          <div className="roadmap-quote">
            <div className="roadmap-quote-star">✳</div>
            <p className="roadmap-chinese">{roadmap.quote}</p>
            <p>{roadmap.quoteTranslation}</p>
            <span>心向远方</span>
          </div>
        </section>

        <div className="roadmap-section-head">
          <div>
            <p className="roadmap-kicker">THE PATH AHEAD</p>
            <h2>
              Dreams in motion<span>.</span>
            </h2>
          </div>
          <p>
            Not a race. Just a promise
            <br />
            to keep becoming.
          </p>
        </div>
        <div className="roadmap-progress-controls">
          <p className="roadmap-progress-hint">
            {storageAvailable
              ? "Your checkmarks are saved in this browser."
              : "Your checkmarks cannot be saved in this browser."}
          </p>
          {!confirmReset ? (
            <button
              type="button"
              className="roadmap-reset-button"
              onClick={() => setConfirmReset(true)}
            >
              <span aria-hidden="true">↺</span> Reset progress
            </button>
          ) : (
            <div
              className="roadmap-reset-confirm"
              role="group"
              aria-label="Confirm progress reset"
            >
              <span>Reset all the progress?</span>
              <button
                type="button"
                onClick={() => {
                  setProgress({});
                  setConfirmReset(false);
                }}
              >
                Yes, reset
              </button>
              <button type="button" onClick={() => setConfirmReset(false)}>
                Cancel
              </button>
            </div>
          )}
        </div>
        <div className="roadmap-chapters">
          {roadmap.chapters.map((chapter) => (
            <section className="roadmap-chapter" key={chapter.id}>
              <div className="chapter-marker">
                <span>✦</span>
              </div>
              <div className="chapter-content">
                <div className="chapter-header">
                  <span>CHAPTER {chapter.number}</span>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.description}</p>
                </div>
                <div className="milestone-grid">
                  {chapter.milestones.map((milestone) => (
                    <MilestoneCard
                      key={milestone.id}
                      chapterId={chapter.id}
                      milestone={milestone}
                      progress={progress}
                      onToggle={toggleItem}
                    />
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>
        <div className="roadmap-ending">
          <span>✦</span>
          <p>See you on the other side of tomorrow.</p>
          <small>WITH LOVE, YOUR PRESENT SELF</small>
        </div>
        <section className="future-skills" aria-labelledby="future-skills-title">
          <div className="future-skills-heading">
            <p className="roadmap-kicker">{dreamSkills.eyebrow}</p>
            <h2 id="future-skills-title">{dreamSkills.title}</h2>
            <p>{dreamSkills.description}</p>
          </div>
          <div className="future-skills-grid">
            {dreamSkills.sections.map((section, index) => (
              <article className="future-skill-card" key={section.id}>
                <div className="future-skill-card-top">
                  <span className="future-skill-icon" aria-hidden="true">{section.icon}</span>
                  <span className="future-skill-number">{String(index + 1).padStart(2, "0")} / {String(dreamSkills.sections.length).padStart(2, "0")}</span>
                </div>
                <h3>{section.title}</h3>
                <ul>{section.skills.map((skill, index) => <li key={`${index}-${skill}`}><span aria-hidden="true">✦</span>{skill}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>
      </div>
      <BackToTop />
    </main>
  );
}
