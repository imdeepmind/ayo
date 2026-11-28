import React from 'react';
import { DownloadIcon } from '@site/src/icons';
import landing from '@site/src/styles/landing.module.css';

export default function NextStep(): React.JSX.Element {
  return (
    <section
      style={{
        position: 'relative',
        padding: '120px 0 130px',
        textAlign: 'center',
        borderTop: '1px solid rgba(255, 255, 255, 0.06)',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(60% 90% at 50% 100%, rgba(225, 29, 72, 0.3), transparent)',
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      />
      <div className={landing.w} style={{ position: 'relative' }}>
        <h2
          className={landing.h}
          style={{
            fontSize: '60px',
            lineHeight: 1.05,
            fontWeight: 700,
            maxWidth: '780px',
            margin: '0 auto 20px',
          }}
        >
          Take control of your storage.
        </h2>
        <p style={{ color: '#B4B4C6', fontSize: '19px', maxWidth: '560px', margin: '0 auto 40px' }}>
          Download Ayo today and experience private, resilient and independent cloud storage.
        </p>
        <a
          className={landing.btn}
          href="https://github.com/imdeepmind/ayo/releases"
          target="_blank"
          rel="noopener noreferrer"
        >
          <DownloadIcon /> Download Ayo
        </a>
      </div>
    </section>
  );
}
