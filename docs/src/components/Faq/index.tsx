import React from 'react';
import landing from '@site/src/styles/landing.module.css';

const FAQS = [
  {
    q: 'Does Ayo provide storage?',
    a: 'No. Ayo is bring-your-own-storage: you connect your own AWS, Azure or any other storage you use, and Ayo encrypts and distributes your files across them.',
  },
  {
    q: 'Can my storage providers see my files?',
    a: 'No. Ayo encrypts files on your device before they leave it, so providers cannot read them. And with multiple providers, no single provider holds your complete data, because files are split into chunks spread across them.',
  },
  {
    q: 'What if a provider goes down?',
    a: 'Ayo uses redundancy and erasure coding, so files can potentially be recovered from the remaining data, depending on the redundancy you configure.',
  },
  {
    q: 'Am I locked in to one provider?',
    a: 'No. You choose your own storage infrastructure and can combine several providers into one unified storage system.',
  },
  {
    q: 'Is Ayo open source?',
    a: 'Yes. Ayo is open source and released under the MIT license.',
  },
  {
    q: 'Who is Ayo for?',
    a: 'Privacy-conscious individuals, self-hosting enthusiasts, developers, and anyone who wants secure, reliable and independent storage.',
  },
];

export default function Faq(): React.JSX.Element {
  return (
    <section id="faq" className={landing.w} style={{ paddingBottom: '140px' }}>
      <div style={{ maxWidth: '640px', marginBottom: '40px' }}>
        <div className={landing.eyebrow}>FAQ</div>
        <h2 className={landing.h} style={{ fontSize: '52px', lineHeight: 1.05 }}>
          Questions, answered.
        </h2>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '0 64px',
        }}
      >
        {FAQS.map((item) => (
          <div
            key={item.q}
            style={{ padding: '24px 0', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}
          >
            <h3 className={landing.h} style={{ fontSize: '19px', marginBottom: '8px' }}>
              {item.q}
            </h3>
            <p style={{ margin: 0, color: '#A9A9BB', fontSize: '15px' }}>{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
