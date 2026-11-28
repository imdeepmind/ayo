import React from 'react';
import { LockIcon, CloudUploadIcon, ShieldCheckIcon, MonitorIcon } from '@site/src/icons';
import landing from '@site/src/styles/landing.module.css';

const CARDS = [
  {
    icon: LockIcon,
    title: 'Private by design',
    desc: 'Your data stays yours, with client-side encryption.',
  },
  {
    icon: CloudUploadIcon,
    title: 'Multi-cloud by choice',
    desc: 'Spread your data across multiple providers.',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Resilient by architecture',
    desc: 'Stay accessible even if one provider fails.',
  },
  {
    icon: MonitorIcon,
    title: 'Simple by nature',
    desc: 'Powerful technology, made easy to use.',
  },
];

export default function WhyAyo(): React.JSX.Element {
  return (
    <section id="why" className={landing.w} style={{ paddingBottom: '140px', textAlign: 'center' }}>
      <div className={landing.eyebrow}>Why Ayo</div>
      <h2
        className={landing.h}
        style={{ fontSize: '52px', lineHeight: 1.05, maxWidth: '760px', margin: '0 auto 16px' }}
      >
        More than just encrypted storage.
      </h2>
      <p style={{ color: '#A9A9BB', fontSize: '18px', margin: '0 auto 56px' }}>
        Ayo brings together the best of privacy, reliability and simplicity.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '20px',
          textAlign: 'left',
        }}
      >
        {CARDS.map(({ icon: Icon, title, desc }) => (
          <div key={title} className={landing.glass} style={{ padding: '28px', borderRadius: '20px' }}>
            <div className={landing.ic}>
              <Icon />
            </div>
            <h3 className={landing.h} style={{ fontSize: '20px', marginBottom: '8px' }}>
              {title}
            </h3>
            <p style={{ margin: 0, color: '#A9A9BB', fontSize: '15px' }}>{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
