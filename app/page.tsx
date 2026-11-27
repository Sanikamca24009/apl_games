import type { CSSProperties } from "react";
import Image from "next/image";
import { sports } from "./sports";

const words = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
const count = (n: number) => words[n] ?? String(n);
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  const open = sports.filter((s) => s.href).length;
  const pending = sports.filter((s) => !s.href).map((s) => s.name);

  return (
    <>
      <a className="skip" href="#sports">
        Skip to the sports
      </a>
      <header className="bar">
        <div className="wrap bar__in">
          <Image
            src="/nexcore-alliance.png"
            alt="Nexcore Alliance"
            width={242}
            height={74}
            priority
            className="bar__logo"
          />
        </div>
      </header>

      <main className="wrap stage">
        <section className="intro" data-enter>
          <h1 className="intro__title">
            Alliance <span>Premier</span> League
          </h1>
          <p className="intro__lead">
            The Nexcore Alliance sports league. Pick your sport to go to its page.
          </p>
          <p className="intro__fact">
            <strong>{cap(count(sports.length))} sports</strong>
            <span>
              {cap(count(open))} open now
              {pending.length > 0 && `, ${pending.join(" and ")} opens soon`}
            </span>
          </p>
        </section>

        <section id="sports" className="sports" aria-labelledby="sports-title">
          <h2 id="sports-title" className="sr-only">
            Sports
          </h2>
          <ol className="grid">
            {sports.map((s, i) => {
              const inner = (
                <>
                  <span className="card__photo">
                    <Image
                      src={s.image}
                      alt={s.alt}
                      fill
                      sizes="(max-width: 639px) 112px, (max-width: 1023px) 45vw, 22vw"
                      priority={i < 3}
                    />
                  </span>
                  <span className="card__body">
                    <span className="card__num" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="card__name">{s.name}</span>
                    {s.href ? (
                      <span className="card__go">
                        <Arrow />
                      </span>
                    ) : (
                      <span className="card__soon">Coming soon</span>
                    )}
                  </span>
                </>
              );
              return (
                <li key={s.name} className="grid__item" style={{ "--i": i } as CSSProperties}>
                  {s.href ? (
                    <a className="card" href={s.href} aria-label={`Open the ${s.name} page`}>
                      {inner}
                    </a>
                  ) : (
                    <div className="card card--off">
                      {inner}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot__in">
          <span>© Nexcore Alliance</span>
          <details className="credits">
            <summary>Photographs via Wikimedia Commons</summary>
            <ul>
              {sports.map((s) => (
                <li key={s.name}>
                  {s.name}:{" "}
                  <a href={s.credit.page}>photo by {s.credit.by}</a>,{" "}
                  <a href={s.credit.licenceUrl}>{s.credit.licence}</a>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </footer>
    </>
  );
}
