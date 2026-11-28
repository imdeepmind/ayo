import React, { useState, useEffect } from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { GithubIcon, MenuIcon, CloseIcon, DownloadIcon } from '@site/src/icons';
import styles from './styles.module.css';

export default function Navbar(): React.JSX.Element {
  const logoUrl = useBaseUrl('/img/logo.png');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className={styles.header}>
      <Link
        to="/"
        onClick={closeMenu}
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
          width="36"
          height="36"
          style={{ objectFit: 'contain', display: 'block', borderRadius: '8px' }}
        />
      </Link>

      <nav className={styles.navLinks}>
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

      <div className={styles.headerActions}>
        <a
          href="https://github.com/imdeepmind/ayo"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.githubIconBtn}
          aria-label="GitHub Repository"
        >
          <GithubIcon />
        </a>

        <a
          className={`${styles.btn} ${styles.ghostBtn} ${styles.desktopOnlyBtn}`}
          href="https://github.com/imdeepmind/ayo/releases"
          target="_blank"
          rel="noopener noreferrer"
        >
          Download <DownloadIcon width={15} height={15} />
        </a>

        <button
          type="button"
          className={styles.mobileMenuToggle}
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <div className={`${styles.mobileMenu} ${isOpen ? styles.isOpen : ''}`}>
        <Link className={styles.mobileNavLink} to="/" onClick={closeMenu}>
          Home
        </Link>
        <a
          className={styles.mobileNavLink}
          href="https://github.com/imdeepmind/ayo/discussions"
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeMenu}
        >
          Community
        </a>
        <Link className={styles.mobileNavLink} to="/docs" onClick={closeMenu}>
          Docs
        </Link>
        <div className={styles.mobileCta}>
          <a
            className={styles.btn}
            href="https://github.com/imdeepmind/ayo/releases"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            style={{ width: '100%', boxSizing: 'border-box' }}
          >
            Download <DownloadIcon width={15} height={15} />
          </a>
        </div>
      </div>
    </header>
  );
}
