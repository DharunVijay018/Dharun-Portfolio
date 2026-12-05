import { useEffect } from 'react';
import { Contact } from '../components/Contact';
import { Hero } from '../components/Hero';
import { PortraitSequence } from '../components/PortraitSequence';
import { Projects } from '../components/Projects';
import { ScrollRail } from '../components/ScrollRail';
import { TableTennis } from '../components/TableTennis';
import { SITE_CONFIG } from '../data/portfolioData';

export function HomePage() {
  useEffect(() => {
    document.title = SITE_CONFIG.brandTitle;
  }, []);

  return (
    <>
      <ScrollRail />
      <Hero />
      <PortraitSequence />
      <Projects />
      <TableTennis />
      <Contact />
    </>
  );
}
