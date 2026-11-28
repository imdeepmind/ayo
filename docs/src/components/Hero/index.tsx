import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { DownloadIcon, CloudIcon } from '@site/src/icons';
import landing from '@site/src/styles/landing.module.css';
import styles from './styles.module.css';

export default function Hero(): React.JSX.Element {
  const heroImgUrl = useBaseUrl('/img/hero.png');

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
        <div className={styles.previewWrap}>
          <img
            src={heroImgUrl}
            alt="Ayo desktop application preview"
            className={styles.previewImg}
          />
        </div>
      </div>
    </section>
  );
}
