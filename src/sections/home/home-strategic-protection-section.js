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
import HtmlText from 'src/components/html-text';
import { varFade, MotionViewport } from 'src/components/animate';

// ----------------------------------------------------------------------

export default function HomeStrategicProtectionSection() {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <Box component={MotionViewport} sx={{ width: '100%' }}>
      <Grid container sx={{ minHeight: { xs: 'auto', md: '55vh' } }}>
        {/* Box con testo e sfondo colorato - Prima posizione */}
        <Grid item xs={12} md={6}>
          <Box
            sx={{
              height: { xs: 'auto', md: '100%' },
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: 'background.neutral',
              py: { xs: 8, md: 0 },
              px: { xs: 3, md: 5 },
            }}
          >
            <Box sx={{ maxWidth: 480, textAlign: 'center' }}>
              <m.div variants={varFade().inUp}>
                <Typography
                  variant="h4"
                  sx={{
                    color: 'primary.contrastText',
                    mb: 2,
                    fontWeight: 700,
                  }}
                >
                  {t('home.strategic_protection_section.title')}
                </Typography>
              </m.div>

              <m.div variants={varFade().inUp}>
                <HtmlText
                  sx={{
                    fontSize: { xs: '1rem', md: '1.1rem' },
                    color: alpha(theme.palette.primary.contrastText, 0.8),
                    lineHeight: 1.8,
                  }}
                >
                  {t('home.strategic_protection_section.description')}
                </HtmlText>
              </m.div>

              <m.div variants={varFade().inUp}>
                <Button
                  component={RouterLink}
                  href={paths.protezione_strategica}
                  color="primary"
                  size="large"
                  variant="contained"
                  endIcon={<Iconify icon="carbon:chevron-right" />}
                  sx={{
                    mt: 2,
                    bgcolor: 'company.main',
                    color: 'common.black',
                    '&:hover': {
                      bgcolor: 'company.dark',
                      color: 'common.black',
                    },
                  }}
                >
                  {t('home.strategic_protection_section.button')}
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
              backgroundImage: 'url(/assets/images/us-army-blackhawk-middle-east-web.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
          />
        </Grid>
      </Grid>

      {/* Linea divisoria orizzontale */}
      <Box
        sx={{
          width: '100%',
          height: '1px',
          bgcolor: 'divider',
        }}
      />
    </Box>
  );
}
