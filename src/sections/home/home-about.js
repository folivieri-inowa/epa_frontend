'use client';

import { m } from 'framer-motion';
import { alpha, useTheme } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';

import { paths } from 'src/routes/paths';
import { useResponsive } from 'src/hooks/use-responsive';
import { RouterLink } from 'src/routes/components';

import Image from 'src/components/image';
import Iconify from 'src/components/iconify';
import { varFade, MotionViewport } from 'src/components/animate';
import useCompanyColors from 'src/hooks/use-company-colors';
import HtmlText from 'src/components/html-text';

// ----------------------------------------------------------------------

export default function HomeAbout() {
  const { t } = useTranslation();
  const theme = useTheme();
  const companyColors = useCompanyColors();
  
  const lightMode = theme.palette.mode === 'light';
  
  const shadow = `-40px 40px 80px ${alpha(
    lightMode ? theme.palette.grey[500] : theme.palette.common.black,
    0.24
  )}`;

  return (
    <Container
      component={MotionViewport}
      sx={{
        py: { xs: 6, md: 10 },
      }}
    >
      <Grid container spacing={4} alignItems="stretch">
        {/* Image - made larger */}
        <Grid xs={12} md={6}>
          <m.div variants={varFade().inLeft} style={{ height: '100%' }}>
            <Image
              alt="security expertise"
              src="/assets/images/WEGOTG031.jpg"
              sx={{ 
                borderRadius: 2, 
                boxShadow: shadow,
                height: { xs: 250, sm: 320, md: '100%' },
                minHeight: { md: 380 },
                objectFit: 'cover'
              }}
            />
          </m.div>
        </Grid>

        {/* Text content */}
        <Grid xs={12} md={6}>
          <Stack spacing={2} sx={{ height: '100%', justifyContent: 'center' }}>
            <m.div variants={varFade().inRight}>
              <Typography variant="h4" sx={{ mb: 2, color: 'primary.contrastText', fontWeight: 700 }}>
                {t('home.aboutSection.title')}              
              </Typography>
            </m.div>

            <m.div variants={varFade().inRight}>
              <Typography sx={{ 
                fontSize: { xs: '0.9rem', md: '1rem' },
                color: 'company.main',
                lineHeight: 1.6,
                fontWeight: 500,
                fontStyle: 'italic',
                mb: 1
              }}>
                {t('home.aboutSection.subtitle')}
              </Typography>
            </m.div>

            <m.div variants={varFade().inRight}>
              <HtmlText sx={{ 
                fontSize: { xs: '1rem', md: '1.1rem' },
                color: alpha(theme.palette.primary.contrastText, 0.8),
                lineHeight: 1.8
              }}>
                {t('home.aboutSection.description')}
              </HtmlText>
            </m.div>

            {/* Activities section */}
            <m.div variants={varFade().inRight}>
              <Typography 
                variant="h6" 
                sx={{ 
                  mb: 1, 
                  mt: 1,
                  fontSize: { xs: '1rem', md: '1.1rem' },
                  fontWeight: 'bold',
                  color: 'company.main'
                }}
              >
                {t('home.aboutSection.activities_title')}
              </Typography>
              
              <Box component="ul" sx={{ 
                pl: 2, 
                margin: 0,
                '& li': {
                  fontSize: { xs: '1rem', md: '1.1rem' },
                  mb: 0.5,
                  color: alpha(theme.palette.primary.contrastText, 0.8)
                }
              }}>
                {t('home.aboutSection.activities', { returnObjects: true }).map((activity, index) => (
                  <li key={index}>{activity}</li>
                ))}
              </Box>
            </m.div>

            <m.div variants={varFade().inRight}>
              <Button
                component={RouterLink}
                href={paths.chi_siamo}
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
                {t('home.aboutSection.button')}
              </Button>
            </m.div>
          </Stack>
        </Grid>
      </Grid>
    </Container>
  );
}
