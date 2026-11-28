import React from 'react';
import LayoutProvider from '@theme/Layout/Provider';
import { PageMetadata } from '@docusaurus/theme-common';
import Navbar from '@site/src/components/Navbar';
import Hero from '@site/src/components/Hero';
import Features from '@site/src/components/Features';
import Byos from '@site/src/components/Byos';
import Security from '@site/src/components/Security';
import WhyAyo from '@site/src/components/WhyAyo';
import HowItWorks from '@site/src/components/HowItWorks';
import OpenSource from '@site/src/components/OpenSource';
import Faq from '@site/src/components/Faq';
import NextStep from '@site/src/components/NextStep';
import Footer from '@site/src/components/Footer';
import styles from './index.module.css';

export default function Home(): React.JSX.Element {
  return (
    <LayoutProvider>
      <PageMetadata
        title="Ayo - Privacy-focused encrypted storage"
        description="A privacy-first, open-source, multi-cloud storage application that encrypts your files end-to-end and distributes them across the storage you already own."
      />
      <main className={styles.wrapper}>
        <div className={styles.heroWrapper}>
          <div className={styles.heroGlow} aria-hidden="true" />
          <Navbar />
          <Hero />
        </div>

        <Features />
        <Byos />
        <Security />
        <WhyAyo />
        <HowItWorks />
        <OpenSource />
        <Faq />
        <NextStep />
        <Footer />
      </main>
    </LayoutProvider>
  );
}
