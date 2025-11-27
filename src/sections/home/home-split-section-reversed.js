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

export default function HomeSplitSectionReversed() {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <Box component={MotionViewport} sx={{ width: '100%' }}>
      <Grid container sx={{ minHeight: { xs: 'auto', md: '55vh' } }}>
        {/* Box con immagine - Prima su desktop, seconda su mobile */}
        <Grid item xs={12} md={6} sx={{ order: { xs: 2, md: 1 } }}>
          <Box
            sx={{
              height: { xs: 220, md: '100%' },
              backgroundImage: 'url(/assets/images/events2.jpg)', // Eventi VIP luxury
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
          />
        </Grid>

        {/* Box con testo e sfondo colorato - Secondo su desktop, primo su mobile */}
        <Grid item xs={12} md={6} sx={{ order: { xs: 1, md: 2 } }}>
          <Box
            sx={{
              height: { xs: 'auto', md: '100%' },
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: 'background.neutral', // Colore diverso per distinguerlo
              py: { xs: 8, md: 0 },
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
                    fontWeight: 700,
                  }}
                >
                  {t('home.split_section_reversed.title')}
                </Typography>
              </m.div>

              <m.div variants={varFade().inUp}>
                <Typography
                  sx={{
                    fontSize: { xs: '1rem', md: '1.1rem' },
                    color: 'company.main',
                    fontWeight: 600,
                    fontStyle: 'italic',
                    mb: 2,
                    lineHeight: 1.4,
                  }}
                >
                  "{t('home.split_section_reversed.quote')}"
                </Typography>
              </m.div>

              <m.div variants={varFade().inUp}>
                <HtmlText
                  sx={{
                    fontSize: { xs: '1rem', md: '1.1rem' },
                    color: alpha(theme.palette.secondary.contrastText, 0.8),
                    lineHeight: 1.8,
                  }}
                >
                  {t('home.split_section_reversed.description')}
                </HtmlText>
              </m.div>

              <m.div variants={varFade().inUp}>
                <Button
                  component={RouterLink}
                  href={paths.eventi}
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
                  {t('home.split_section_reversed.button')}
                </Button>
              </m.div>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}