'use client';

import { useScroll } from 'framer-motion';

import Box from '@mui/material/Box';

import MainLayout from 'src/layouts/main';

import ScrollProgress from 'src/components/scroll-progress';

import HomeHero from '../home-hero';
import HomeAbout from '../home-about';
import HomeContact from '../home-contact';
import HomePillars from '../home-pillars';
import HomeSplitSection from '../home-split-section';
import HomeSeparatorBanner from '../home-separator-banner';
import HomeSplitSectionReversed from '../home-split-section-reversed';
import HomeSeparatorBanner2 from '../home-separator-banner-2';
import HomeStrategicProtectionSection from '../home-strategic-protection-section';
import HomeCounterSurveillanceSection from '../home-counter-surveillance-section';

// ----------------------------------------------------------------------

export default function HomeView() {
  const { scrollYProgress } = useScroll();

  return (
    <MainLayout>
      <ScrollProgress scrollYProgress={scrollYProgress} />

      <Box sx={{ position: 'relative', zIndex: 0 }}>
        <HomeHero />
      </Box>

      <Box sx={{ position: 'relative', zIndex: 1, mt: 0, bgcolor: 'background.neutral' }}>
        <HomeAbout />
      </Box>

      <Box sx={{ position: 'relative', zIndex: 1, mt: 0 }}>
        <HomePillars />
      </Box>

      <Box sx={{ position: 'relative', zIndex: 1, mt: 0 }}>
        <HomeSplitSection />
      </Box>

      <Box sx={{ position: 'relative', zIndex: 1, mt: 0 }}>
        <HomeSeparatorBanner />
      </Box>

      <Box sx={{ position: 'relative', zIndex: 1, mt: 0 }}>
        <HomeSplitSectionReversed />
      </Box>

      <Box sx={{ position: 'relative', zIndex: 1, mt: 0 }}>
        <HomeSeparatorBanner2 />
      </Box>

      <Box sx={{ position: 'relative', zIndex: 1, mt: 0 }}>
        <HomeStrategicProtectionSection />
      </Box>

      <Box sx={{ position: 'relative', zIndex: 1, mt: 0 }}>
        <HomeCounterSurveillanceSection />
      </Box>

      {/* Sezione finale con sfondo scuro continuo */}
      <Box sx={{ position: 'relative', zIndex: 1, mt: 0, bgcolor: 'background.neutral' }}>
        <HomeContact />
      </Box>
    </MainLayout>
  );
}
