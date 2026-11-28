import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {
  DownloadIcon,
  CloudIcon,
  LockIcon,
  HardDriveIcon,
} from '@site/src/icons';
import landing from '@site/src/styles/landing.module.css';
import styles from './styles.module.css';

const NODES = [
  { label: 'Cloud A', left: '50%', top: '8%', depth: 42, isLocal: false },
  { label: 'Cloud B', left: '12%', top: '42%', depth: 24, isLocal: false },
  { label: 'Cloud C', left: '88%', top: '38%', depth: 56, isLocal: false },
  { label: 'Local Storage', left: '50%', top: '88%', depth: 36, isLocal: true },
];

export default function Hero(): React.JSX.Element {
  const logoUrl = useBaseUrl('/img/logo.png');

  return (
    <section className={`${landing.w} ${styles.hero}`}>
      <div className={styles.left}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Open source · MIT
        </div>

        <h1 className={`${landing.h} ${styles.title}`}>
          Your files.<br />
          Multiple clouds.<br />
          <span className={styles.accent}>No single point of failure.</span>
        </h1>

        <p className={styles.subtitle}>
          Ayo is a privacy-first, open-source, multi-cloud storage application that encrypts your files end-to-end and distributes them across the storage you already own, giving you secure, resilient storage without trusting any single cloud.
        </p>

        <div className={styles.actions}>
          <a
            className={landing.btn}
            href="https://github.com/imdeepmind/ayo/releases"
            target="_blank"
            rel="noopener noreferrer"
          >
            <DownloadIcon /> Download Ayo
          </a>
          <Link className={`${landing.btn} ${landing.ghost}`} to="/docs">
            Learn more
          </Link>
        </div>

        <div className={styles.byosNote}>
          <span className={styles.byosIcon}>
            <CloudIcon />
          </span>
          Bring your own storage: connect AWS, Azure, local storage, or any other provider.
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.orbitStage}>
          <div className={styles.orbitFloorGlow} aria-hidden="true" />
          <div className={styles.orbitRingOuter} aria-hidden="true" />
          <div className={styles.orbitRingInner} aria-hidden="true" />

          <svg viewBox="0 0 520 420" className={styles.orbitSvg} aria-hidden="true">
            <defs>
              <linearGradient id="spokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(255, 107, 133, 0.7)" />
                <stop offset="100%" stopColor="rgba(225, 29, 72, 0.15)" />
              </linearGradient>
            </defs>
            <g stroke="url(#spokeGrad)" strokeWidth="1.5" strokeDasharray="4 6">
              <line x1="260" y1="210" x2="260" y2="34" />
              <line x1="260" y1="210" x2="62" y2="176" />
              <line x1="260" y1="210" x2="458" y2="160" />
              <line x1="260" y1="210" x2="260" y2="370" />
            </g>
          </svg>

          <div className={styles.centerNode}>
            <div className={styles.centerRim} aria-hidden="true" />
            <img src={logoUrl} alt="Ayo" className={styles.centerLogo} />
            <span className={styles.lockBadge}>
              <LockIcon width={17} height={17} />
            </span>
          </div>

          {NODES.map((node, index) => (
            <div
              key={node.label}
              className={styles.cloudPill3d}
              style={
                {
                  left: node.left,
                  top: node.top,
                  '--z': `${node.depth}px`,
                  '--delay': `${index * -1.4}s`,
                } as React.CSSProperties
              }
            >
              <span className={styles.cloudIcon}>
                {node.isLocal ? <HardDriveIcon width={18} height={18} /> : <CloudIcon />}
              </span>
              {node.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
