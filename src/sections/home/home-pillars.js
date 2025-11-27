'use client';

import { useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { alpha, useTheme } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Collapse from '@mui/material/Collapse';

import Iconify from 'src/components/iconify';
import { MotionViewport, varFade } from 'src/components/animate';

// ----------------------------------------------------------------------

const PILLAR_ICONS = [
  'mdi:shield-check-outline',      // Preventiva
  'mdi:lightning-bolt-outline',    // Pro-attiva  
  'mdi:crystal-ball',              // Predittiva
  'mdi:layers-triple-outline',     // Profonda
];

export default function HomePillars() {
  const { t } = useTranslation();
  const theme = useTheme();
  const [expandedIndex, setExpandedIndex] = useState(null);

  const pillars = t('home.pillars.items', { returnObjects: true }) || [];

  const handleToggle = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <Container component={MotionViewport} sx={{ py: { xs: 6, md: 8 } }}>
      {/* Header - stile coerente con le altre sezioni */}
      <m.div variants={varFade().inUp}>
        <Typography
          variant="overline"
          sx={{ 
            color: 'company.main', 
            fontWeight: 'fontWeightBold',
            textAlign: 'center',
            display: 'block',
            mb: 2
          }}
        >
          {t('home.pillars.overline')}
        </Typography>
      </m.div>

      <m.div variants={varFade().inUp}>
        <Typography 
          variant="h4" 
          sx={{ 
            textAlign: 'center',
            mb: 3,
            color: 'primary.contrastText',
            fontWeight: 700,
          }}
        >
          {t('home.pillars.title')}
        </Typography>
      </m.div>

      <m.div variants={varFade().inUp}>
        <Typography 
          sx={{ 
            fontSize: { xs: '0.9rem', md: '1rem' },
            textAlign: 'center',
            maxWidth: '800px',
            mx: 'auto',
            mb: { xs: 4, md: 5 },
            lineHeight: 1.6,
            color: 'company.main',
            fontWeight: 500,
            fontStyle: 'italic',
          }}
        >
          {t('home.pillars.subtitle')}
        </Typography>
      </m.div>

      {/* Layout: Grid 2x2 su desktop, lista verticale su mobile */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
          gap: { xs: 1.5, md: 2 },
          maxWidth: 800,
          mx: 'auto',
        }}
      >
        {pillars.map((item, idx) => {
          const isExpanded = expandedIndex === idx;
          
          return (
            <m.div key={item.title || idx} variants={varFade().inUp}>
              <Box
                onClick={() => handleToggle(idx)}
                sx={{
                  p: { xs: 2, md: 2.5 },
                  borderRadius: 1,
                  border: '1px solid',
                  borderColor: isExpanded ? 'grey.400' : 'grey.200',
                  bgcolor: isExpanded ? alpha(theme.palette.grey[500], 0.04) : 'transparent',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    borderColor: 'grey.400',
                    bgcolor: alpha(theme.palette.grey[500], 0.04),
                  },
                }}
              >
                {/* Header del pillar */}
                <Stack 
                  direction="row" 
                  alignItems="center" 
                  justifyContent="space-between"
                  spacing={1.5}
                >
                  <Stack direction="row" alignItems="center" spacing={1.5}>
                    {/* Icona */}
                    <Box
                      sx={{
                        width: 32,
                        height: 32,
                        minWidth: 32,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: isExpanded ? 'grey.800' : 'grey.100',
                        transition: 'all 0.25s ease',
                        flexShrink: 0,
                      }}
                    >
                      <Iconify 
                        icon={PILLAR_ICONS[idx]} 
                        width={16} 
                        sx={{ 
                          color: isExpanded ? 'common.white' : 'grey.600',
                          transition: 'color 0.25s ease',
                        }} 
                      />
                    </Box>

                    {/* Titolo */}
                    <Typography 
                      variant="h6" 
                      sx={{ 
                        color: theme.palette.text.primary,
                        fontWeight: 'fontWeightBold',
                        fontSize: { xs: '0.9rem', md: '1rem' },
                        lineHeight: 1.4,
                      }}
                    >
                      {item.title}
                    </Typography>
                  </Stack>

                  {/* Freccia */}
                  <Iconify 
                    icon="mdi:chevron-down" 
                    width={18}
                    sx={{ 
                      color: 'grey.500',
                      transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.25s ease',
                      flexShrink: 0,
                    }} 
                  />
                </Stack>

                {/* Contenuto espandibile */}
                <Collapse in={isExpanded} timeout={300}>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: theme.palette.text.secondary,
                      fontSize: { xs: '1rem', md: '1.1rem' },
                      lineHeight: 1.8,
                      mt: 2,
                      pt: 2,
                      borderTop: '1px solid',
                      borderColor: 'grey.200',
                    }}
                  >
                    {item.description}
                  </Typography>
                </Collapse>
              </Box>
            </m.div>
          );
        })}
      </Box>
    </Container>
  );
}