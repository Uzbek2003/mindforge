import { APP_NAME, APP_VERSION, SUPPORT_EMAIL } from '../constants'
import { WORLDS } from '../config/worlds'
import './LandingPage.css'

interface LandingPageProps {
  onPlay: () => void
  onOpenAdventure: () => void
  onOpenLegal: (page: 'privacy' | 'terms' | 'about' | 'contact') => void
}

const STEPS = [
  {
    title: 'Pick a world',
    body: 'Start in Math Kingdom, Science Lab, History Museum, or Coding Academy — or mix every world in one run.',
  },
  {
    title: 'Choose your session',
    body: 'Play a quick five, a standard ten, a challenge twenty, or keep going in Endless. Daily Challenge resets every day.',
  },
  {
    title: 'Learn from every answer',
    body: 'Hints, explanations, and Review Mistakes turn a miss into the next thing you remember.',
  },
]

const FEATURES = [
  {
    title: '100 reviewed puzzles',
    body: 'Twenty-five questions in each world, with Easy, Medium, and Hard paths.',
  },
  {
    title: 'Number Kingdom story',
    body: 'A short adventure with stages, XP, and boss battles for learners who want a quest.',
  },
  {
    title: 'Voice explanations',
    body: 'Listen to questions and explanations with selectable voice personas.',
  },
  {
    title: 'Progress stays local',
    body: 'Scores, streaks, and settings stay on this device. Export or import them anytime.',
  },
  {
    title: 'No ads, no account',
    body: 'Open the site and play. Nothing to sign up for, and nothing sold in the middle of a puzzle.',
  },
  {
    title: 'Built for focus',
    body: 'Large text, reduced motion, untimed mode, and extended time are there when you need them.',
  },
]

const FAQS = [
  {
    q: 'Is MindForge free?',
    a: 'Yes. All 100 puzzles, Daily Challenge, and Number Kingdom are free to play.',
  },
  {
    q: 'Do I need an account?',
    a: 'No. Progress is saved in this browser or on this device. You can export it from Settings.',
  },
  {
    q: 'Does it work on a phone?',
    a: 'Yes. The website is built for phones and desktops. An Android build of the same game is also in progress.',
  },
  {
    q: 'Where does my data go?',
    a: 'Puzzle progress and settings stay on your device. MindForge does not require an account or collect a profile.',
  },
]

function asset(name: string): string {
  return `${import.meta.env.BASE_URL}${name}`
}

export function LandingPage({ onPlay, onOpenAdventure, onOpenLegal }: LandingPageProps) {
  return (
    <div className="site">
      <a className="site-skip" href="#site-main">
        Skip to content
      </a>

      <header className="site-nav">
        <a className="site-brand" href="#top">
          <img src={asset('logo-mark.png')} alt="" width={44} height={44} />
          <span>{APP_NAME}</span>
        </a>
        <nav className="site-nav-links" aria-label="Website">
          <a href="#worlds">Worlds</a>
          <a href="#how">How it works</a>
          <a href="#faq">FAQ</a>
        </nav>
        <button type="button" className="site-btn site-btn-primary" onClick={onPlay}>
          Play free
        </button>
      </header>

      <main id="site-main">
        <section className="site-hero" id="top">
          <div className="site-hero-copy">
            <p className="site-eyebrow">Educational puzzle and trivia</p>
            <h1>
              <span>Forge knowledge.</span>
              <span>One puzzle at a time.</span>
            </h1>
            <p className="site-lead">
              {APP_NAME} is a free puzzle and trivia game for math, science, history, and computer
              science. Play in the browser with no ads and no account.
            </p>
            <div className="site-hero-actions">
              <button
                type="button"
                className="site-btn site-btn-primary site-btn-large"
                onClick={onPlay}
              >
                Play free
              </button>
              <a className="site-btn site-btn-ghost site-btn-large" href="#worlds">
                Explore the worlds
              </a>
            </div>
            <ul className="site-hero-pills">
              <li>100 puzzles</li>
              <li>4 worlds</li>
              <li>No ads</li>
              <li>No account</li>
            </ul>
          </div>
          <div className="site-hero-art">
            <div className="site-hero-frame">
              <img
                src={asset('icon-512.png')}
                alt="MindForge Knowledge Cube"
                width={420}
                height={420}
              />
            </div>
          </div>
        </section>

        <section className="site-section" id="worlds">
          <div className="site-section-heading">
            <p className="site-eyebrow">Four adventure worlds</p>
            <h2>Choose where you want to learn</h2>
            <p>
              Each world has its own questions, colors, and difficulty path. Mixed worlds draws from
              every subject in one session.
            </p>
          </div>
          <div className="site-world-grid">
            {WORLDS.map((world) => (
              <article
                key={world.id}
                className="site-world-card"
                style={{ ['--world-accent' as `--${string}`]: world.theme.accent }}
              >
                <span className="site-world-icon" aria-hidden="true">
                  {world.icon}
                </span>
                <h3>{world.shortName}</h3>
                <p>{world.tagline}</p>
                <span className="site-world-meta">25 puzzles · Easy to Hard</span>
              </article>
            ))}
          </div>
        </section>

        <section className="site-section" id="how">
          <div className="site-section-heading">
            <p className="site-eyebrow">How it works</p>
            <h2>A short session, then a clearer head</h2>
          </div>
          <ol className="site-steps">
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <span className="site-step-index">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="site-section" id="features">
          <div className="site-section-heading">
            <p className="site-eyebrow">Inside the game</p>
            <h2>Everything you need for a focused practice run</h2>
          </div>
          <div className="site-feature-grid">
            {FEATURES.map((feature) => (
              <article key={feature.title} className="site-feature-card">
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="site-section site-kingdom">
          <div>
            <p className="site-eyebrow">Story adventure</p>
            <h2>Enter Number Kingdom</h2>
            <p>
              Follow a short quest through counting gates, pattern paths, and a final keeper battle.
              Earn XP, clear stages, and learn the same math ideas in story form.
            </p>
            <button type="button" className="site-btn site-btn-primary" onClick={onOpenAdventure}>
              Start the adventure
            </button>
          </div>
        </section>

        <section className="site-section" id="faq">
          <div className="site-section-heading">
            <p className="site-eyebrow">Questions</p>
            <h2>Before you play</h2>
          </div>
          <div className="site-faq">
            {FAQS.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="site-cta">
          <h2>Ready when you are</h2>
          <p>Open a world, answer a few puzzles, and keep the streak going.</p>
          <button
            type="button"
            className="site-btn site-btn-primary site-btn-large"
            onClick={onPlay}
          >
            Play {APP_NAME}
          </button>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer-brand">
          <img src={asset('logo-mark.png')} alt="" width={36} height={36} />
          <div>
            <strong>{APP_NAME}</strong>
            <p>Version {APP_VERSION}</p>
          </div>
        </div>
        <nav className="site-footer-links" aria-label="Legal and support">
          <button type="button" onClick={() => onOpenLegal('about')}>
            About
          </button>
          <button type="button" onClick={() => onOpenLegal('privacy')}>
            Privacy
          </button>
          <button type="button" onClick={() => onOpenLegal('terms')}>
            Terms
          </button>
          <button type="button" onClick={() => onOpenLegal('contact')}>
            Support
          </button>
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
        </nav>
      </footer>
    </div>
  )
}
