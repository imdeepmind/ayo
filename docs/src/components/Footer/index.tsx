import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

export default function Footer(): React.JSX.Element {
  const logoUrl = useBaseUrl('/img/logo.png');

  return (
    <footer className={styles.footer}>
      <div className={`${styles.w} ${styles.footerInner}`}>
        <Link
          to="/"
          aria-label="Ayo Home"
          style={{
            display: 'flex',
            alignItems: 'center',
            textDecoration: 'none',
          }}
        >
          <img
            src={logoUrl}
            alt="Ayo Logo"
            width="34"
            height="34"
            style={{ objectFit: 'contain', display: 'block', borderRadius: '8px' }}
          />
        </Link>

        <nav className={styles.footerLinks}>
          <Link to="/">Home</Link>
          <a
            href="https://github.com/imdeepmind/ayo/discussions"
            target="_blank"
            rel="noopener noreferrer"
          >
            Community
          </a>
          <Link to="/docs">Docs</Link>
        </nav>

        <span>© 2026 Open source under the MIT license.</span>
      </div>
    </footer>
  );
}
