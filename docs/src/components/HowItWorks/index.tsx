import React from 'react';
import landing from '@site/src/styles/landing.module.css';

const STEPS = [
  {
    num: 1,
    eyebrow: 'Your accounts',
    title: 'Connect your own storage',
    desc: 'Ayo doesn’t provide storage, so you bring it. Link your AWS, Azure or any other storage you already use. Add as many as you like; Ayo combines them into one unified storage.',
  },
  {
    num: 2,
    eyebrow: 'On your device',
    title: 'Files are encrypted on your device',
    desc: 'Before anything leaves your computer, Ayo encrypts the file locally, end-to-end. Your storage providers only ever receive encrypted data they cannot read.',
  },
  {
    num: 3,
    eyebrow: 'Your choice',
    title: 'Choose your redundancy',
    desc: 'Decide how much redundancy you want. Ayo uses erasure coding to generate parity shards, so losing some shards or providers will not put your files at risk. More parity shards give you higher fault tolerance, at the cost of using more storage space.',
  },
  {
    num: 4,
    eyebrow: 'Across your clouds',
    title: 'Chunked and spread across providers',
    desc: 'The encrypted file is split into chunks, protected with erasure coding and distributed across your providers. No single provider ever holds the complete file.',
  },
  {
    num: 5,
    eyebrow: 'When you need it',
    title: 'Open and recover anytime',
    desc: 'When you open a file, Ayo gathers the chunks and decrypts them on your device. If a provider is down, the file can potentially be rebuilt from the remaining data, depending on your configured redundancy.',
  },
];

export default function HowItWorks(): React.JSX.Element {
  return (
    <section
      id="how"
      className={landing.w}
      style={{ paddingBottom: '140px', display: 'flex', gap: '80px', flexWrap: 'wrap' }}
    >
      <div style={{ flex: '1 1 300px', minWidth: 0 }}>
        <div style={{ position: 'sticky', top: '40px' }}>
          <div className={landing.eyebrow}>How it works</div>
          <h2 className={landing.h} style={{ fontSize: '48px', lineHeight: 1.05, marginBottom: '20px' }}>
            From your clouds to one private storage.
          </h2>
          <p style={{ margin: 0, color: '#A9A9BB', fontSize: '17px', lineHeight: 1.65 }}>
            Here is what happens at every stage, from connecting your own storage to recovering a file after an outage.
          </p>
        </div>
      </div>

      <div style={{ flex: '1.5 1 520px', minWidth: 0, position: 'relative' }}>
        <div
          style={{
            position: 'absolute',
            left: '26px',
            top: '27px',
            bottom: '27px',
            width: '1px',
            background: 'linear-gradient(180deg, rgba(255, 107, 133, 0.5), rgba(255, 255, 255, 0.08))',
          }}
        />
        {STEPS.map((step, idx) => (
          <div
            key={step.num}
            style={{
              position: 'relative',
              display: 'flex',
              gap: '28px',
              paddingBottom: idx === STEPS.length - 1 ? 0 : '44px',
            }}
          >
            <div
              className={landing.h}
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '50%',
                flex: 'none',
                background: '#E11D48',
                display: 'grid',
                placeItems: 'center',
                fontSize: '20px',
                fontWeight: 700,
                boxShadow: '0 0 0 8px #08080D, 0 0 40px rgba(225, 29, 72, 0.45)',
              }}
            >
              {step.num}
            </div>
            <div style={{ paddingTop: '4px' }}>
              <div
                style={{
                  fontSize: '12px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#FF6B85',
                  marginBottom: '6px',
                  fontWeight: 600,
                }}
              >
                {step.eyebrow}
              </div>
              <h3 className={landing.h} style={{ fontSize: '24px', marginBottom: '10px' }}>
                {step.title}
              </h3>
              <p style={{ margin: 0, color: '#A9A9BB', fontSize: '16px', maxWidth: '520px' }}>
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
