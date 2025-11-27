'use client';

import { m } from 'framer-motion';
import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import Iconify from 'src/components/iconify';
import { varFade, MotionViewport } from 'src/components/animate';

// ----------------------------------------------------------------------

export default function HomeLuxurySecuritySection() {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <Box component={MotionViewport} sx={{ width: '100%' }}>
      <Grid container sx={{ minHeight: { xs: 'auto', md: '50vh' } }}>
        {/* Box con testo e sfondo colorato - Prima posizione */}
        <Grid item xs={12} md={6}>
          <Box
            sx={{
              height: { xs: 'auto', md: '100%' },
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: 'background.neutral',
              py: { xs: 5, md: 0 },
              px: { xs: 3, md: 5 },
            }}
          >
            <Box sx={{ maxWidth: 480, textAlign: 'center' }}>
              <m.div variants={varFade().inUp}>
                <Typography
                  variant="h4"
                  sx={{
                    color: 'secondary.contrastText',
                    mb: 2,
                    mt: 2,
                    fontWeight: 700,
                    px: 2,
                  }}
                >
                  {t('home.luxury_security_section.title')}
                </Typography>
              </m.div>

              <m.div variants={varFade().inUp}>
                <Typography
                  sx={{
                    fontSize: { xs: '1rem', md: '1.1rem' },
                    color: alpha(theme.palette.secondary.contrastText, 0.8),
                    lineHeight: 1.8,
                    whiteSpace: 'pre-line',
                    px: 2,
                    mb: 1,
                  }}
                >
                  {t('home.luxury_security_section.description')}
                </Typography>
              </m.div>

              <m.div variants={varFade().inUp}>
                <Button
                  component={RouterLink}
                  href={paths.luxury_security}
                  color="primary"
                  size="large"
                  variant="contained"
                  endIcon={<Iconify icon="carbon:chevron-right" />}
                  sx={{
                    mt: 2,
                    mb: 2,
                    bgcolor: 'company.main',
                    color: 'common.black',
                    '&:hover': {
                      bgcolor: 'company.dark',
                      color: 'common.black',
                    },
                  }}
                >
                  {t('home.luxury_security_section.button')}
                </Button>
              </m.div>
            </Box>
          </Box>
        </Grid>

        {/* Box con immagine - Seconda posizione */}
        <Grid item xs={12} md={6}>
          <Box
            sx={{
              height: { xs: 220, md: '100%' },
              backgroundImage: 'url(/assets/images/ab5b15_d2c841fdde8743b3b4eff80254c92661~mv2.avif)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
          />
        </Grid>
      </Grid>
    </Box>
  );
}
