"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { copy, type Language, type LandingCopy } from "./copy";
import { PetPreview } from "./pet-preview";

const ANDROID_APK_URL =
  "https://expo.dev/artifacts/eas/UmVW9s-O6WN6EhzwPUJp6dfOj-puAuQt8ghDD5rhu50.apk";

type IconName =
  | "star"
  | "check"
  | "arrow"
  | "download"
  | "chevron"
  | "menu"
  | "close"
  | "home"
  | "gift"
  | "users"
  | "sun"
  | "moon"
  | "bed"
  | "brush"
  | "blocks"
  | "book"
  | "film"
  | "tree"
  | "clock"
  | "paw"
  | "heart";
const paths: Record<IconName, ReactNode> = {
  star: (
    <path d="m12 3 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3L3 9.6l6.2-.9L12 3Z" />
  ),
  check: <path d="m5 12 4 4L19 6" />,
  download: <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />,
  arrow: (
    <>
      <path d="M4 12h16m-6-6 6 6-6 6" />
    </>
  ),
  chevron: <path d="m6 9 6 6 6-6" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  home: (
    <>
      <path d="m3 10 9-7 9 7v10H3V10Z" />
      <path d="M9 20v-7h6v7" />
    </>
  ),
  gift: (
    <>
      <path d="M3 8h18v4H3zM5 12v9h14v-9M12 8v13" />
      <path d="M12 8H8a3 3 0 1 1 3-3l1 3Zm0 0h4a3 3 0 1 0-3-3l-1 3Z" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="7" r="3" />
      <path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6m3 11v-3a6 6 0 0 0-2-4" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
    </>
  ),
  moon: <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />,
  bed: (
    <>
      <path d="M3 6v15m18-8v8M3 17h18M3 11h15a3 3 0 0 1 3 3v3" />
      <rect x="5" y="7" width="5" height="4" rx="1" />
    </>
  ),
  brush: (
    <>
      <path d="M10 21V8h4v13M8 3h8v5H8V3Zm2 0v2m4-2v2" />
      <path d="M10 17h4" />
    </>
  ),
  blocks: (
    <>
      <path d="M3 12h9v9H3zM12 12h9v9h-9zM7 3h10v9H7zM7 16v1m9-1v1M12 7v1" />
    </>
  ),
  book: (
    <>
      <path d="M12 5v16M3 4h5a4 4 0 0 1 4 2 4 4 0 0 1 4-2h5v15h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3V4Z" />
    </>
  ),
  film: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M7 3v18M17 3v18M3 8h4m10 0h4M3 16h4m10 0h4" />
    </>
  ),
  tree: (
    <>
      <path d="m12 2 7 9h-3l5 6H3l5-6H5l7-9ZM12 17v5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  paw: (
    <>
      <ellipse cx="5" cy="8" rx="2" ry="2.7" transform="rotate(-25 5 8)" />
      <ellipse cx="10" cy="5" rx="2" ry="2.7" />
      <ellipse cx="16" cy="5" rx="2" ry="2.7" />
      <ellipse cx="21" cy="9" rx="2" ry="2.7" transform="rotate(25 21 9)" />
      <path d="M5.5 17c0-2 2-3 3-5 2-3 5-3 7 0 1 2 3 3 3 5 0 3-3 4-6.5 2.5C8.5 21 5.5 20 5.5 17Z" />
    </>
  ),
  heart: (
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
  ),
};

function Icon({
  name,
  className = "",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      className={`icon ${className}`}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill={name === "star" ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const taskIcons: IconName[] = ["bed", "brush", "blocks", "book"];
const rewardIcons: IconName[] = ["film", "book", "tree", "blocks"];
const rewardPrices = [50, 80, 30, 120];
const badgeFiles = ["first-step", "hard-worker", "midas-touch"];

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <span className={`brand${footer ? " brand-footer" : ""}`}>
      <Image
        src="/brand/app-icon.webp"
        alt=""
        width={48}
        height={48}
        loading="eager"
        priority={!footer}
      />
      <span>
        FindKids<span className="brand-chore">Chore</span>
      </span>
    </span>
  );
}

function StarValue({ value }: { value: number }) {
  return (
    <span className="star-value">
      {value}
      <Icon name="star" />
    </span>
  );
}

function ChoreList({
  text,
  interactive = false,
  large = false,
}: {
  text: LandingCopy;
  interactive?: boolean;
  large?: boolean;
}) {
  const [checked, setChecked] = useState([false, true, false, false]);
  const p = text.phone;
  return (
    <div className={large ? "chore-list chore-list-large" : "chore-list"}>
      <div className="mini-person">
        <span className="avatar avatar-peach">M</span>
        <div>
          <small>{p.greeting}</small>
          <strong>{p.child}</strong>
        </div>
        <StarValue value={80} />
      </div>
      <div className="mini-date">
        {p.today}
        <span>
          <Icon name="sun" />
        </span>
      </div>
      <h3>{p.chores}</h3>
      {[0, 1, 2, 3].map((index) => (
        <div key={index}>
          {(index === 0 || index === 2) && (
            <div className="time-label">
              <Icon name={index === 0 ? "sun" : "moon"} />
              {index === 0 ? p.morning : p.evening}
            </div>
          )}
          {interactive ? (
            <button
              className={`chore-row tone-${index}${checked[index] ? " is-done" : ""}`}
              role="checkbox"
              aria-checked={checked[index]}
              aria-label={`${p.completeTask}: ${p.tasks[index]}`}
              onClick={() =>
                setChecked((current) =>
                  current.map((item, i) => (i === index ? !item : item)),
                )
              }
            >
              <span className="check-circle">
                {checked[index] && <Icon name="check" />}
              </span>
              <span className="chore-symbol">
                <Icon name={taskIcons[index]} />
              </span>
              <span className="chore-name">
                {p.tasks[index]}
                <small>{p.times[index]}</small>
              </span>
              <StarValue value={index === 3 ? 10 : 5} />
            </button>
          ) : (
            <div
              className={`chore-row tone-${index}${checked[index] ? " is-done" : ""}`}
            >
              <span className="check-circle">
                {checked[index] && <Icon name="check" />}
              </span>
              <span className="chore-symbol">
                <Icon name={taskIcons[index]} />
              </span>
              <span className="chore-name">
                {p.tasks[index]}
                <small>{p.times[index]}</small>
              </span>
              <StarValue value={index === 3 ? 10 : 5} />
            </div>
          )}
        </div>
      ))}
      <div
        className="chore-progress"
        aria-live={interactive ? "polite" : "off"}
      >
        <span>{p.done}</span>
        <strong>{checked.filter(Boolean).length}/4</strong>
        <div>
          <span style={{ width: `${checked.filter(Boolean).length * 25}%` }} />
        </div>
      </div>
      {interactive && <p className="demo-hint">{p.demoHint}</p>}
    </div>
  );
}

function RewardGrid({
  text,
  compact = false,
}: {
  text: LandingCopy;
  compact?: boolean;
}) {
  return (
    <div className={`reward-grid${compact ? " reward-grid-compact" : ""}`}>
      {text.phone.rewardNames.map((name, index) => (
        <div className={`reward-item reward-${index}`} key={name}>
          <span className="reward-art">
            <Icon name={rewardIcons[index]} />
          </span>
          <strong>{name}</strong>
          <StarValue value={rewardPrices[index]} />
        </div>
      ))}
    </div>
  );
}

function FamilyList({
  text,
  floating = false,
}: {
  text: LandingCopy;
  floating?: boolean;
}) {
  return (
    <div
      className={floating ? "family-list family-list-floating" : "family-list"}
    >
      {text.phone.members.map((name, index) => (
        <div className={`family-member member-${index}`} key={name}>
          <span
            className={`avatar avatar-${["peach", "blue", "green", "purple"][index]}`}
          >
            {["M", "B", "A", "G"][index]}
          </span>
          <span>
            <strong>{name}</strong>
            <small>{text.phone.roles[index]}</small>
          </span>
          {index === 0 && <Icon name="heart" />}
        </div>
      ))}
    </div>
  );
}

type PhoneKind = "chores" | "create" | "rewards" | "wallet" | "family";
function Phone({
  kind,
  text,
  className = "",
  interactive = false,
}: {
  kind: PhoneKind;
  text: LandingCopy;
  className?: string;
  interactive?: boolean;
}) {
  const p = text.phone;
  return (
    <div className={`phone ${className}`}>
      <div className="phone-screen">
        <div className="phone-status" aria-hidden="true">
          <span>9:41</span>
          <span className="phone-island" />
          <span className="phone-signal">
            <svg
              width="14"
              height="10"
              viewBox="0 0 14 10"
              fill="currentColor"
              aria-hidden="true"
            >
              <rect x="0" y="7" width="2" height="3" rx=".4" />
              <rect x="4" y="4" width="2" height="6" rx=".4" />
              <rect x="8" y="1" width="2" height="9" rx=".4" />
            </svg>
            <span className="phone-battery" />
          </span>
        </div>
        <div className={`phone-content phone-${kind}`}>
          {kind === "chores" && (
            <ChoreList text={text} interactive={interactive} />
          )}
          {kind === "create" && (
            <>
              <h3>{p.edit}</h3>
              <div className="new-chore-icon">
                <Icon name="bed" />
              </div>
              <h4>{p.taskName}</h4>
              <p>{p.taskNote}</p>
              <div className="mock-field">
                <span>{p.taskReward}</span>
                <StarValue value={5} />
              </div>
              <div className="mock-field">
                <span>{p.taskTime}</span>
                <strong>{p.taskWhen}</strong>
              </div>
              <div className="mock-field">
                <span>{p.taskAssign}</span>
                <span className="avatar avatar-green">M</span>
              </div>
              <div className="mock-action">{p.taskCreate}</div>
            </>
          )}
          {kind === "rewards" && (
            <>
              <h3>{p.rewards}</h3>
              <p className="phone-subtitle">{p.shop}</p>
              <RewardGrid text={text} compact />
            </>
          )}
          {kind === "wallet" && (
            <>
              <h3>{p.wallet}</h3>
              <div className="wallet-sun">
                <Icon name="star" />
              </div>
              <div className="wallet-balance">
                80 <small>{p.stars}</small>
              </div>
              <p className="wallet-note">{p.saved}</p>
              <div className="wallet-reward">
                <Icon name="book" />
                <strong>{p.rewardNames[1]}</strong>
                <StarValue value={80} />
              </div>
              <div className="mock-action">{p.redeem}</div>
            </>
          )}
          {kind === "family" && (
            <>
              <h3>{p.familyTitle}</h3>
              <p className="phone-subtitle">{p.familyNote}</p>
              <FamilyList text={text} />
            </>
          )}
        </div>
        <div className="phone-bottom" aria-hidden="true">
          {(["home", "gift", "users"] as const).map((icon, i) => (
            <span
              key={icon}
              className={
                i ===
                (kind === "rewards" || kind === "wallet"
                  ? 1
                  : kind === "family"
                    ? 2
                    : 0)
                  ? "active"
                  : ""
              }
            >
              <Icon name={icon} />
              {[p.home, p.rewards, p.family][i]}
            </span>
          ))}
        </div>
        <div className="phone-home" />
      </div>
    </div>
  );
}

function FeatureTasks({ text }: { text: LandingCopy }) {
  return (
    <div className="task-stack" aria-hidden="true">
      {text.phone.tasks.map((name, index) => (
        <div
          className={`stack-item stack-${index}${index === 1 ? " completed" : ""}`}
          key={name}
        >
          <span className="stack-check">
            {index === 1 && <Icon name="check" />}
          </span>
          <span className={`stack-symbol tone-${index}`}>
            <Icon name={taskIcons[index]} />
          </span>
          <strong>{name}</strong>
          {index !== 1 && <StarValue value={index === 3 ? 10 : 5} />}
        </div>
      ))}
    </div>
  );
}

export function LandingPage({ language }: { language: Language }) {
  const text = copy[language];
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const showcaseRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const showcase = showcaseRef.current;
    if (!showcase) return;
    const resize = () =>
      showcase.style.setProperty(
        "--showcase-scale",
        String(showcase.clientWidth / 1200),
      );
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(showcase);
    return () => observer.disconnect();
  }, []);
  const [demo, setDemo] = useState(0);
  const targets = ["features", "explore", "faq"];
  return (
    <>
      <a className="skip-link" href="#main">
        {text.skip}
      </a>
      <header
        className="site-header"
        onKeyDown={(event) => {
          if (event.key === "Escape" && menuOpen) {
            setMenuOpen(false);
            menuButton.current?.focus();
          }
        }}
      >
        <div className="container header-inner">
          <Link href={`/${language}`} aria-label="FindKids Chore">
            <Brand />
          </Link>
          <nav className="desktop-nav" aria-label={text.product}>
            {text.nav.map((label, index) => (
              <a href={`#${targets[index]}`} key={label}>
                {label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <div className="language-switch" aria-label={text.language}>
              <Link
                href="/vi#top"
                lang="vi"
                hrefLang="vi"
                aria-current={language === "vi" ? "page" : undefined}
              >
                VI
              </Link>
              <span aria-hidden="true" />
              <Link
                href="/en#top"
                lang="en"
                hrefLang="en"
                aria-current={language === "en" ? "page" : undefined}
              >
                EN
              </Link>
            </div>
            <a
              className="button button-primary header-cta"
              href={ANDROID_APK_URL}
            >
              {text.downloadAndroid}
            </a>
            <button
              className="menu-toggle"
              ref={menuButton}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? text.closeMenu : text.menu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Icon name={menuOpen ? "close" : "menu"} />
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav
            id="mobile-menu"
            className="mobile-nav"
            aria-label={text.product}
          >
            {text.nav.map((label, index) => (
              <a
                key={label}
                href={`#${targets[index]}`}
                onClick={() => setMenuOpen(false)}
              >
                {label}
                <Icon name="arrow" />
              </a>
            ))}
            <a href={ANDROID_APK_URL} onClick={() => setMenuOpen(false)}>
              {text.downloadAndroid}
              <Icon name="download" />
            </a>
          </nav>
        )}
      </header>
      <main id="main">
        <section id="top" className="hero" aria-labelledby="hero-title">
          <div className="hero-halo" aria-hidden="true" />
          <div className="container hero-inner">
            <h1 id="hero-title">
              {text.hero}
              <span>{text.highlight}</span>
            </h1>
            <p className="hero-intro">{text.intro}</p>
            <p className="hero-promise">{text.promise}</p>
            <div className="hero-actions">
              <a
                className="button button-primary"
                id="primary-action"
                href={ANDROID_APK_URL}
              >
                {text.downloadAndroid}
                <Icon name="download" />
              </a>
              <a className="button button-secondary" href="#explore">
                {text.start}
                <Icon name="chevron" />
              </a>
            </div>
            <figure className="phone-showcase" ref={showcaseRef}>
              <div className="showcase-stage" aria-hidden="true">
                <div className="showcase-ring" aria-hidden="true" />
                <div className="showcase-phone phone-one" aria-hidden="true">
                  <Phone kind="family" text={text} />
                </div>
                <div className="showcase-phone phone-two" aria-hidden="true">
                  <Phone kind="create" text={text} />
                </div>
                <div className="showcase-phone phone-four" aria-hidden="true">
                  <Phone kind="rewards" text={text} />
                </div>
                <div className="showcase-phone phone-five" aria-hidden="true">
                  <Phone kind="wallet" text={text} />
                </div>
                <div className="showcase-phone phone-three">
                  <Phone kind="chores" text={text} />
                </div>
              </div>
              <figcaption>{text.previewLabel}</figcaption>
            </figure>
          </div>
        </section>
        <div id="features" className="features">
          {text.features.map((feature, index) => (
            <section
              className={`feature feature-${index}`}
              key={feature.title}
              aria-labelledby={`feature-title-${index}`}
            >
              <div className="container feature-inner">
                <div className="feature-art">
                  {index === 0 ? (
                    <FeatureTasks text={text} />
                  ) : index === 1 ? (
                    <RewardGrid text={text} />
                  ) : (
                    <FamilyList text={text} floating />
                  )}
                </div>
                <div className="feature-copy">
                  <h2 id={`feature-title-${index}`}>{feature.title}</h2>
                  <p className="feature-lead">{feature.lead}</p>
                  <p>{feature.body}</p>
                  <p className="feature-note">{feature.note}</p>
                </div>
              </div>
            </section>
          ))}
        </div>
        <section
          className="explore section-space"
          id="explore"
          aria-labelledby="explore-title"
        >
          <div className="container">
            <div className="section-heading">
              <h2 id="explore-title">{text.demoTitle}</h2>
              <p>{text.demoIntro}</p>
            </div>
            <div
              className="demo-tabs"
              role="tablist"
              aria-label={text.demoTitle}
            >
              {text.demoTabs.map((label, index) => (
                <button
                  key={label}
                  role="tab"
                  id={`demo-tab-${index}`}
                  aria-controls="demo-panel"
                  aria-selected={demo === index}
                  tabIndex={demo === index ? 0 : -1}
                  onClick={() => setDemo(index)}
                  onKeyDown={(event) => {
                    let next = index;
                    const count = text.demoTabs.length;
                    if (event.key === "ArrowRight") next = (index + 1) % count;
                    else if (event.key === "ArrowLeft")
                      next = (index + count - 1) % count;
                    else if (event.key === "Home") next = 0;
                    else if (event.key === "End") next = count - 1;
                    else return;
                    event.preventDefault();
                    setDemo(next);
                    document.getElementById(`demo-tab-${next}`)?.focus();
                  }}
                >
                  <Icon
                    name={(["home", "gift", "star", "paw"] as const)[index]}
                  />
                  {label}
                </button>
              ))}
            </div>
            <div
              className={`demo-panel demo-panel-${demo}`}
              id="demo-panel"
              role="tabpanel"
              aria-labelledby={`demo-tab-${demo}`}
              tabIndex={0}
            >
              <div className="demo-copy">
                <h3>{text.demoHeadings[demo]}</h3>
                <p>{text.demoBodies[demo]}</p>
                <p className="sample-label">
                  <Icon name="sun" />
                  {text.sample}
                </p>
              </div>
              <div className="demo-visual">
                {demo === 0 ? (
                  <ChoreList text={text} interactive large />
                ) : demo === 1 ? (
                  <>
                    <div className="demo-wallet">
                      <Icon name="star" />
                      <span>
                        80 <small>{text.phone.stars}</small>
                      </span>
                    </div>
                    <RewardGrid text={text} />
                  </>
                ) : demo === 2 ? (
                  <div className="badge-collection">
                    {badgeFiles.map((file, index) => (
                      <div className="badge-item" key={file}>
                        <Image
                          src={`/achievements/${file}.webp`}
                          alt={text.phone.badgeNames[index]}
                          width={160}
                          height={160}
                        />
                        <strong>{text.phone.badgeNames[index]}</strong>
                      </div>
                    ))}
                  </div>
                ) : (
                  <PetPreview text={text.pet} />
                )}
              </div>
            </div>
          </div>
        </section>
        <section
          className="faq section-space"
          id="faq"
          aria-labelledby="faq-title"
        >
          <div className="container">
            <div className="section-heading">
              <h2 id="faq-title">{text.faqTitle}</h2>
              <p>{text.faqIntro}</p>
            </div>
            <div className="faq-grid">
              {[0, 1].map((column) => (
                <div className="faq-column" key={column}>
                  {text.faqs.slice(column * 4, column * 4 + 4).map((faq) => (
                    <details
                      className="faq-item"
                      key={faq.q}
                      name={`faq-column-${column}`}
                    >
                      <summary>
                        {faq.q}
                        <Icon name="chevron" />
                      </summary>
                      <p>{faq.a}</p>
                    </details>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
        <section
          className="closing section-space"
          aria-labelledby="closing-title"
        >
          <div className="container">
            <div className="closing-star" aria-hidden="true">
              <Icon name="star" />
            </div>
            <h2 id="closing-title">{text.closingTitle}</h2>
            <p>{text.closingBody}</p>
            <a className="button button-primary" href={ANDROID_APK_URL}>
              {text.downloadAndroid}
              <Icon name="download" />
            </a>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <Link href={`/${language}`} aria-label="FindKids Chore">
                <Brand footer />
              </Link>
              <p>{text.footerBody}</p>
            </div>
            <div className="footer-links">
              <div>
                <h3>{text.product}</h3>
                {text.nav.map((label, index) => (
                  <a href={`#${targets[index]}`} key={label}>
                    {label}
                  </a>
                ))}
                <a href={ANDROID_APK_URL}>{text.downloadAndroid}</a>
              </div>
              <div>
                <h3>{text.language}</h3>
                <Link href="/vi#top" hrefLang="vi" lang="vi">
                  Tiếng Việt
                </Link>
                <Link href="/en#top" hrefLang="en" lang="en">
                  English
                </Link>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} FindKids Chore.</span>
            <span>
              {text.madeFor}
              <Icon name="heart" />
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
