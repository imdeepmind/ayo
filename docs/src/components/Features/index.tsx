import React from 'react';
import { LockIcon, LayersIcon, ShieldCheckIcon, UserIcon } from '@site/src/icons';
import landing from '@site/src/styles/landing.module.css';

const ITEMS = [
  {
    icon: LockIcon,
    title: 'Complete privacy',
    desc: 'Your files are end-to-end encrypted before they leave your device.',
  },
  {
    icon: LayersIcon,
    title: 'Multi-cloud storage',
    desc: 'Bring your own providers and use them as one unified storage.',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Built-in resilience',
    desc: 'Recover your data even if a provider goes down.',
  },
  {
    icon: UserIcon,
    title: 'Your control',
    desc: 'Choose your infrastructure. Keep your data yours.',
  },
];

export default function Features(): React.JSX.Element {
  return (
    <section id="features" className={landing.w} style={{ paddingBottom: '120px' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: '32px 0',
        }}
      >
        {ITEMS.map(({ icon: Icon, title, desc }) => (
          <div key={title} style={{ textAlign: 'center', padding: '8px 24px' }}>
            <div className={landing.ic} style={{ margin: '0 auto 20px' }}>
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
