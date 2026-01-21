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
import { bgGradient } from 'src/theme/css';

import Iconify from 'src/components/iconify';
import { MotionViewport, varFade } from 'src/components/animate';

// ----------------------------------------------------------------------

const PILLAR_ICONS = [
  'mdi:shield-check-outline',      // Preventiva
  'mdi:lightning-bolt-outline',    // Pro-attiva  
  'mdi:crystal-ball',              // Predittiva
  'mdi:layers-triple-outline',     // Profonda
];

// Colore dorato per l'effetto glow
const GOLD_COLOR = { main: '#D4AF37', light: '#F4D03F', dark: '#B8960C' };

export default function HomePillars() {
  const { t } = useTranslation();
  const theme = useTheme();
  const [expandedIndex, setExpandedIndex] = useState(null);

  const pillars = t('home.pillars.items', { returnObjects: true }) || [];

  const handleToggle = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        py: { xs: 8, md: 12 },
        ...bgGradient({
          direction: '135deg',
          startColor: alpha(theme.palette.grey[900], 0.88),
          endColor: alpha(theme.palette.grey[900], 0.92),
        }),
      }}
    >
      {/* Background decorativo */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.03,
          backgroundImage: `radial-gradient(circle at 20% 30%, ${alpha(
            theme.palette.company.main,
            0.4
          )} 0%, transparent 50%),
          radial-gradient(circle at 80% 70%, ${alpha(theme.palette.company.main, 0.3)} 0%, transparent 50%)`,
        }}
      />

      <Container component={MotionViewport} sx={{ position: 'relative' }}>
        {/* Header - stile premium */}
        <m.div variants={varFade().inUp}>
          <Typography
            variant="overline"
            sx={{
              color: 'company.main',
              fontWeight: 'fontWeightBold',
              textAlign: 'center',
              display: 'block',
              mb: 2,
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
              color: 'common.white',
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
              mb: { xs: 5, md: 7 },
              lineHeight: 1.6,
              color: 'company.main',
              fontWeight: 500,
              fontStyle: 'italic',
            }}
          >
            {t('home.pillars.subtitle')}
          </Typography>
        </m.div>

        {/* Layout Premium: Grid 2x2 su desktop */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
            gap: { xs: 2.5, md: 3.5 },
            maxWidth: 1000,
            mx: 'auto',
            alignItems: 'start', // Importante: permette alle card di avere altezze indipendenti
          }}
        >
          {pillars.map((item, idx) => {
            const isExpanded = expandedIndex === idx;

            return (
              <m.div 
                key={item.title || idx} 
                variants={varFade().inUp}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
              >
                <Box
                  onClick={() => handleToggle(idx)}
                  sx={{
                    p: { xs: 3, md: 3.5 },
                    borderRadius: 2.5,
                    position: 'relative',
                    cursor: 'pointer',
                    background: isExpanded
                      ? `linear-gradient(135deg, ${alpha(GOLD_COLOR.dark, 0.15)} 0%, ${alpha(
                          GOLD_COLOR.main,
                          0.08
                        )} 100%)`
                      : alpha(theme.palette.grey[800], 0.4),
                    backdropFilter: 'blur(10px)',
                    border: '1px solid',
                    borderColor: isExpanded 
                      ? alpha(GOLD_COLOR.main, 0.4) 
                      : alpha(theme.palette.common.white, 0.08),
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: isExpanded
                      ? `0 8px 32px ${alpha(GOLD_COLOR.main, 0.25)}, 
                         0 0 0 1px ${alpha(GOLD_COLOR.main, 0.1)} inset`
                      : `0 4px 16px ${alpha(theme.palette.common.black, 0.2)}`,
                    '&:hover': {
                      borderColor: alpha(GOLD_COLOR.main, 0.3),
                      background: `linear-gradient(135deg, ${alpha(GOLD_COLOR.dark, 0.1)} 0%, ${alpha(
                        GOLD_COLOR.main,
                        0.05
                      )} 100%)`,
                      transform: 'translateY(-2px)',
                      boxShadow: `0 12px 40px ${alpha(GOLD_COLOR.main, 0.2)}`,
                    },
                  }}
                >
                  {/* Header del pillar */}
                  <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      {/* Icona Premium con effetto glow */}
                      <Box
                        sx={{
                          width: { xs: 48, md: 56 },
                          height: { xs: 48, md: 56 },
                          minWidth: { xs: 48, md: 56 },
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: isExpanded
                            ? `linear-gradient(135deg, ${GOLD_COLOR.main}, ${GOLD_COLOR.dark})`
                            : alpha(theme.palette.grey[700], 0.5),
                          boxShadow: isExpanded
                            ? `0 0 24px ${alpha(GOLD_COLOR.main, 0.5)}, 
                               0 0 0 4px ${alpha(GOLD_COLOR.main, 0.1)}`
                            : `0 4px 12px ${alpha(theme.palette.common.black, 0.3)}`,
                          transition: 'all 0.4s ease',
                          flexShrink: 0,
                          position: 'relative',
                          '&::after': isExpanded ? {
                            content: '""',
                            position: 'absolute',
                            inset: -4,
                            borderRadius: '50%',
                            border: `2px solid ${alpha(GOLD_COLOR.main, 0.3)}`,
                            animation: 'pulse 2s ease-in-out infinite',
                          } : {},
                          '@keyframes pulse': {
                            '0%, 100%': {
                              opacity: 0.4,
                              transform: 'scale(1)',
                            },
                            '50%': {
                              opacity: 0.8,
                              transform: 'scale(1.05)',
                            },
                          },
                        }}
                      >
                        <Iconify
                          icon={PILLAR_ICONS[idx]}
                          width={{ xs: 24, md: 28 }}
                          sx={{
                            color: isExpanded ? 'common.white' : alpha(theme.palette.common.white, 0.7),
                            transition: 'all 0.4s ease',
                            filter: isExpanded ? 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' : 'none',
                          }}
                        />
                      </Box>

                      {/* Titolo */}
                      <Typography
                        variant="h6"
                        sx={{
                          color: 'common.white',
                          fontWeight: 'fontWeightBold',
                          fontSize: { xs: '0.9rem', md: '1rem' },
                          lineHeight: 1.4,
                          transition: 'color 0.4s ease',
                        }}
                      >
                        {item.title}
                      </Typography>
                    </Stack>

                    {/* Freccia elegante */}
                    <Box
                      sx={{
                        width: 32,
                        height: 32,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: isExpanded 
                          ? alpha(GOLD_COLOR.main, 0.2) 
                          : alpha(theme.palette.common.white, 0.05),
                        transition: 'all 0.4s ease',
                      }}
                    >
                      <Iconify
                        icon="mdi:chevron-down"
                        width={20}
                        sx={{
                          color: isExpanded ? GOLD_COLOR.light : alpha(theme.palette.common.white, 0.6),
                          transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'all 0.4s ease',
                          flexShrink: 0,
                        }}
                      />
                    </Box>
                  </Stack>

                  {/* Contenuto espandibile */}
                  <Collapse in={isExpanded} timeout={400}>
                    <Box
                      sx={{
                        mt: 3,
                        pt: 3,
                        borderTop: '1px solid',
                        borderColor: alpha(GOLD_COLOR.main, 0.2),
                        position: 'relative',
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '60px',
                          height: '1px',
                          background: `linear-gradient(90deg, ${GOLD_COLOR.main}, transparent)`,
                        },
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          color: theme.palette.text.secondary,
                          fontSize: { xs: '1rem', md: '1.1rem' },
                          lineHeight: 1.8,
                          fontWeight: 400,
                        }}
                      >
                        {item.description}
                      </Typography>
                    </Box>
                  </Collapse>
                </Box>
              </m.div>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}