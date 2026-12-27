import profileImg from "./assets/profile.png";
import {
  profile,
  education,
  certifications,
  projects,
  stack,
} from "./data/site";

function Arrow() {
  return (
    <svg width="40" height="12" viewBox="0 0 40 12" fill="none" aria-hidden="true">
      <path d="M0 6h38M33 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function GitIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 1.8 22.2 12 12 22.2 1.8 12z" strokeLinejoin="round" />
      <circle cx="9" cy="8.5" r="1.4" fill="currentColor" />
      <circle cx="9" cy="15.5" r="1.4" fill="currentColor" />
      <circle cx="15" cy="12" r="1.4" fill="currentColor" />
      <path d="M9 9.9v4.2M9 11c3 0 4.5.2 6 1" />
    </svg>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#work">Skip to my work</a>
      <main>
        {/* decorative shapes (swap for Canva PNG exports if you like) */}
        <div className="shape shape-cylinder" aria-hidden="true" />
        <div className="shape shape-ring" aria-hidden="true" />

        <header className="hero container">
          <div className="hero-text">
            <h1>
              Hi, I'm <span className="accent">{profile.name}</span>,
            </h1>
            <p className="lead">{profile.headline}</p>
            <a className="pill" href="#contact">
              <span>Work with me</span>
              <Arrow />
            </a>
          </div>
          <div className="hero-photo">
            <img src={profileImg} alt={`Portrait of ${profile.name}`} />
          </div>
        </header>

        <section className="container" id="credentials">
          <h2>Credentials</h2>
          <div className="cred">
            <h3 className="accent">Education</h3>
            <ul>
              {education.map((e) => (
                <li key={e.title}>
                  <span className="accent-dim">{e.title}</span>
                  <br />
                  {e.place}
                  <br />
                  {e.period}
                </li>
              ))}
            </ul>
          </div>
          <div className="cred">
            <h3 className="accent">Certification</h3>
            <ul>
              {certifications.map((c) => (
                <li key={c.title}>
                  {c.title}
                  <br />({c.period})
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="container" id="work">
          <h2>My Work</h2>
          <ul className="cards">
            {projects.map((p) => (
              <li key={p.title}>
                <a
                  className="card"
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  style={p.image ? { backgroundImage: `url(${p.image})` } : undefined}
                >
                  <span className="card-title">{p.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="container" id="stack">
          <h2>Stack</h2>
          <p className="stack">
            {stack.map((s, i) => (
              <span key={s}>
                {s}
                {i < stack.length - 1 && <i aria-hidden="true"> | </i>}
              </span>
            ))}
          </p>
        </section>

        <section className="container" id="contact">
          <h2>Let's Talk</h2>
          <p className="small">Open to new role, collaboration, and new project</p>
          <a className="email accent" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <div className="icons">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitIcon />
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
