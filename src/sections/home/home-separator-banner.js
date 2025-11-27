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
        py: { xs: 5, md: 6 },
        position: 'relative',
        bgcolor: '#2D3748',
        backgroundImage: 'linear-gradient(135deg, rgba(45, 55, 72, 0.92) 0%, rgba(35, 45, 60, 0.95) 100%), url(/assets/images/pattern.png)',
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
                mb: 1.5,
                fontSize: { xs: '1.3rem', md: '1.6rem' },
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
                lineHeight: 1.8,
                fontSize: { xs: '1rem', md: '1.1rem' },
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
                mt: 2.5,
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
