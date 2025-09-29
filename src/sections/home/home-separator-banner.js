'use client';

import { m } from 'framer-motion';
import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

import { varFade, MotionViewport } from 'src/components/animate';

// ----------------------------------------------------------------------

export default function HomeSeparatorBanner() {
  const { t } = useTranslation();
  const theme = useTheme();

  return (
    <Box
      component={MotionViewport}
      sx={{
        py: { xs: 6, md: 8 },
        position: 'relative',
        bgcolor: 'rgba(147, 160, 167, 0.8)',
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(/assets/images/pattern.png)',
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        overflow: 'hidden',
      }}
    >
      <Container>
        <Box
          sx={{
            textAlign: 'center',
            position: 'relative',
          }}
        >
          <m.div variants={varFade().inUp}>
            <Typography
              variant="h4"
              sx={{
                color: '#FFFFFF !important',
                fontWeight: 700,
                mb: 2,
                fontSize: { xs: '1.5rem', md: '2rem' },
                letterSpacing: '-0.01em',
                textShadow: '2px 2px 4px rgba(0,0,0,0.7)', // Ombra ancora più forte
              }}
            >
              {t('home.separator_banner.title')}
            </Typography>
          </m.div>

          <m.div variants={varFade().inUp}>
            <Typography
              variant="h6"
              sx={{
                color: '#FFFFFF !important',
                fontWeight: 400,
                maxWidth: 600,
                mx: 'auto',
                lineHeight: 1.6,
                fontSize: { xs: '0.9rem', md: '1.1rem' },
                textShadow: '1px 1px 2px rgba(0,0,0,0.7)', // Ombra ancora più forte
              }}
            >
              {t('home.separator_banner.subtitle')}
            </Typography>
          </m.div>

          {/* Elemento decorativo */}
          <m.div variants={varFade().inUp}>
            <Box
              sx={{
                mt: 4,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 2,
              }}
            >
              <Box
                sx={{
                  width: 60,
                  height: 2,
                  bgcolor: alpha(theme.palette.common.white, 0.6),
                  borderRadius: 1,
                }}
              />
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  bgcolor: 'common.white',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                }}
              />
              <Box
                sx={{
                  width: 60,
                  height: 2,
                  bgcolor: alpha(theme.palette.common.white, 0.6),
                  borderRadius: 1,
                }}
              />
            </Box>
          </m.div>
        </Box>
      </Container>
    </Box>
  );
}
