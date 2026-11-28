import React from 'react';
import { CloudIcon, HardDriveIcon } from '@site/src/icons';
import landing from '@site/src/styles/landing.module.css';

const PROVIDERS = [
  { name: 'AWS', isLocal: false },
  { name: 'Azure', isLocal: false },
  { name: 'Local Storage', isLocal: true },
  { name: 'Any other storage', isLocal: false },
];

export default function Byos(): React.JSX.Element {
  return (
    <section
      id="byos"
      className={landing.w}
      style={{
        paddingBottom: '140px',
        display: 'flex',
        gap: '80px',
        alignItems: 'center',
        flexWrap: 'wrap',
      }}
    >
      <div style={{ flex: '1 1 420px', minWidth: 0 }}>
        <div className={landing.eyebrow}>Bring your own storage</div>
        <h2 className={landing.h} style={{ fontSize: '52px', lineHeight: 1.05, marginBottom: '24px' }}>
          Ayo doesn’t host your files. You do.
        </h2>
        <p style={{ fontSize: '18px', color: '#B4B4C6', margin: '0 0 20px', lineHeight: 1.65 }}>
          Ayo does not provide storage. Instead, you connect the storage you already use, whether that is a leading cloud platform like AWS or Azure, an open-source solution like MinIO, or a folder on your local machine, and Ayo turns them into one unified, encrypted storage system.
        </p>
        <p style={{ fontSize: '18px', color: '#B4B4C6', margin: 0, lineHeight: 1.65 }}>
          That means no vendor lock-in and no new company to trust: you choose the infrastructure, and your accounts stay yours.
        </p>
      </div>

      <div className={landing.glass} style={{ flex: '1 1 420px', minWidth: 0, padding: '28px' }}>
        <div
          style={{
            fontSize: '12px',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#6B6B80',
            marginBottom: '14px',
          }}
        >
          Your connected storage
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {PROVIDERS.map((provider) => (
            <div key={provider.name} className={landing.row}>
              <span style={{ color: '#FF6B85', display: 'inline-flex' }}>
                {provider.isLocal ? <HardDriveIcon /> : <CloudIcon />}
              </span>
              <div style={{ flex: 1, fontWeight: 600, fontSize: '15px' }}>{provider.name}</div>
              <span style={{ fontSize: '13px', color: '#34D399' }}>Connected</span>
            </div>
          ))}
          <div
            className={landing.row}
            style={{
              background: 'transparent',
              boxShadow: 'inset 0 0 0 1.5px rgba(255, 107, 133, 0.3)',
              color: '#FF8FA3',
              justifyContent: 'center',
              fontSize: '14px',
              fontWeight: 500,
            }}
          >
            + Add another storage provider
          </div>
        </div>
      </div>
    </section>
  );
}
