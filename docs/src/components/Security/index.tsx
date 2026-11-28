import React from 'react';
import { FileIcon, LockIcon, CloudIcon, CheckIcon } from '@site/src/icons';
import landing from '@site/src/styles/landing.module.css';

const SHARDS = [
  { cloud: 'Cloud A', status: 'Stored', offline: false },
  { cloud: 'Cloud B', status: 'Stored', offline: false },
  { cloud: 'Cloud C', status: 'Stored', offline: false },
  { cloud: 'Cloud D', status: 'Offline', offline: true },
];

const BULLETS = [
  'End-to-end encryption',
  'Distributed storage',
  'Data recovery & redundancy',
  'A unified, easy-to-use experience',
];

export default function Security(): React.JSX.Element {
  return (
    <section
      id="security"
      className={landing.w}
      style={{
        paddingBottom: '140px',
        display: 'flex',
        gap: '80px',
        alignItems: 'center',
        flexWrap: 'wrap',
      }}
    >
      <div className={landing.glass} style={{ flex: '1 1 460px', minWidth: 0, padding: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <span style={{ color: '#FF6B85', display: 'inline-flex' }}>
            <FileIcon />
          </span>
          <div className={landing.mono} style={{ fontSize: '14px', flex: 1 }}>
            tax-2025.pdf
          </div>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12px',
              color: '#34D399',
              padding: '4px 10px',
              borderRadius: '99px',
              background: 'rgba(52, 211, 153, 0.1)',
            }}
          >
            <LockIcon width={13} height={13} /> Encrypted on device
          </span>
        </div>

        <div
          style={{
            fontSize: '12px',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#6B6B80',
            marginBottom: '10px',
          }}
        >
          Distributed across providers
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {SHARDS.map((shard) => (
            <div
              key={shard.cloud}
              className={landing.row}
              style={shard.offline ? { opacity: 0.55 } : undefined}
            >
              <span style={{ color: '#A9A9BB', display: 'inline-flex' }}>
                <CloudIcon />
              </span>
              <div style={{ flex: 1, fontWeight: 600, fontSize: '15px' }}>{shard.cloud}</div>
              <span
                style={{
                  fontSize: '13px',
                  color: shard.offline ? '#FF8FA3' : '#34D399',
                  minWidth: '64px',
                  textAlign: 'right',
                }}
              >
                {shard.status}
              </span>
            </div>
          ))}
        </div>

        <div
          className={landing.row}
          style={{
            marginTop: '16px',
            background: 'rgba(52, 211, 153, 0.08)',
            boxShadow: 'inset 0 0 0 1px rgba(52, 211, 153, 0.25)',
            color: '#6EE7B7',
            fontSize: '14px',
          }}
        >
          <span className={landing.dot} aria-hidden="true">
            ✓
          </span>
          File recovered from the remaining shards
        </div>
      </div>

      <div style={{ flex: '1 1 420px', minWidth: 0 }}>
        <div className={landing.eyebrow}>The better way to store</div>
        <h2 className={landing.h} style={{ fontSize: '52px', lineHeight: 1.05, marginBottom: '24px' }}>
          Privacy. Resilience. Freedom.
        </h2>
        <p style={{ fontSize: '18px', color: '#B4B4C6', margin: '0 0 28px', lineHeight: 1.65 }}>
          Traditional cloud storage makes you trust a single company with your data. Ayo changes that. By combining client-side encryption, multi-cloud distribution and redundancy, you get a storage system that works for you, not a provider.
        </p>
        <ul
          style={{
            listStyle: 'none',
            margin: 0,
            padding: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            fontSize: '17px',
            color: '#DADAE6',
          }}
        >
          {BULLETS.map((text) => (
            <li key={text} style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
              <span
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: 'rgba(225, 29, 72, 0.18)',
                  color: '#FF6B85',
                  display: 'grid',
                  placeItems: 'center',
                  flex: 'none',
                }}
              >
                <CheckIcon />
              </span>
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
