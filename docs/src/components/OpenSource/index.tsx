import React from 'react';
import landing from '@site/src/styles/landing.module.css';

export default function OpenSource(): React.JSX.Element {
  return (
    <section className={landing.w} style={{ paddingBottom: '140px' }}>
      <div
        className={landing.glass}
        style={{
          padding: '48px',
          borderRadius: '28px',
          display: 'flex',
          gap: '40px',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ flex: '1 1 420px', minWidth: 0 }}>
          <div className={landing.eyebrow}>Open source</div>
          <h2 className={landing.h} style={{ fontSize: '40px', lineHeight: 1.1, marginBottom: '12px' }}>
            Free and open source, under the MIT license.
          </h2>
          <p style={{ margin: 0, color: '#B4B4C6', fontSize: '17px', maxWidth: '560px' }}>
            Read the code, audit it and make it your own. Software that holds your private data should be something you can verify.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
          <a
            className={landing.btn}
            href="https://github.com/imdeepmind/ayo"
            target="_blank"
            rel="noopener noreferrer"
          >
            View on GitHub ↗
          </a>
          <a
            className={`${landing.btn} ${landing.ghost}`}
            href="https://github.com/imdeepmind/ayo/blob/develop/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
          >
            MIT license
          </a>
        </div>
      </div>
    </section>
  );
}
