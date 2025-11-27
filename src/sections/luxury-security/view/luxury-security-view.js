'use client';

import { m } from 'framer-motion';
import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import { alpha, useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';
import Button from '@mui/material/Button';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { varFade, MotionViewport } from 'src/components/animate';
import HtmlText from 'src/components/html-text';
import Iconify from 'src/components/iconify';

import MainLayout from 'src/layouts/main';

// ----------------------------------------------------------------------

export default function LuxurySecurityView() {
  const { t } = useTranslation();
  const theme = useTheme();

  // Hero section
  const renderHero = (
    <Box
      sx={{
        height: { xs: '50vh', md: '60vh' },
        minHeight: { xs: 320, md: 480 },
        position: 'relative',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundImage: 'url(/assets/images/ftcms_0553cc2d-4512-4130-b780-f25ccdc324f2.avif)',
        '&:after': {
          top: 0,
          content: '""',
          width: '100%',
          height: '100%',
          position: 'absolute',
          backgroundColor: alpha('#1A2332', 0.7),
        },
      }}
    >
      <Container sx={{ height: 1, position: 'relative', zIndex: 9 }}>
        <Box
          sx={{
            bottom: { md: 80 },
            position: { md: 'absolute' },
            width: 1,
            textAlign: { xs: 'center', md: 'left' },
            pt: { xs: 15, md: 0 },
            pb: { xs: 8, md: 4 },
            px: { xs: 2, md: 0 },
          }}
        >
          <Typography 
            variant="h1" 
            component="h1" 
            sx={{ 
              color: 'common.white', 
              textTransform: 'uppercase', 
              mb: 3,
              fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem', lg: '3.5rem' },
              lineHeight: { xs: 1.2, md: 1.1 }
            }}
          >
            {t('counterSurveillance.hero.title')}
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: 'common.white',
              mb: 2,
              textAlign: 'left',
              textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
              fontFamily: (theme) => theme.typography.fontSecondaryFamily,
              letterSpacing: 2,
              fontWeight: 600,
            }}
          >
            {t('counterSurveillance.hero.subtitle')}
          </Typography>

          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={2}
            sx={{ mt: 5 }}
            justifyContent={{ xs: 'center', md: 'flex-start' }}
          >
            <Button
              size="large"
              variant="contained"
              color="primary"
              component={RouterLink}
              href={paths.contact}
              sx={{
                bgcolor: 'company.main',
                color: 'black',
                '&:hover': {
                  bgcolor: (theme) => alpha(theme.palette.company.main, 0.8),
                  color: 'black',
                },
              }}
              startIcon={<Iconify icon="carbon:send" />}
            >
              {t('counterSurveillance.hero.cta')}
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );

  // Breadcrumbs section
  const renderBreadcrumbs = (
    <Box
      sx={{
        py: 2,
        bgcolor: '#161C24',
      }}
    >
      <Container>
        <Breadcrumbs separator={<Iconify icon="carbon:chevron-right" />}>
          <Link href="/" component={RouterLink} color="inherit">
            {t('counterSurveillance.breadcrumbs.home')}
          </Link>
          <Typography color="text.primary">{t('counterSurveillance.breadcrumbs.current')}</Typography>
        </Breadcrumbs>
      </Container>
    </Box>
  );

  // Overview/Intro section
  const renderOverview = (
    <Container component={MotionViewport} sx={{ py: { xs: 5, md: 8 } }}>
      <Grid container spacing={4} alignItems="center">
        <Grid xs={12} md={6}>
          <m.div variants={varFade().inLeft}>
            {/* Titolo e Logo in linea */}
            <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
              <Typography
                variant="h4"
                sx={{
                  color: 'primary.contrastText',
                  fontWeight: 700,
                }}
              >
                {t('counterSurveillance.intro.title')}
              </Typography>

              <Box
                component="img"
                alt="Detective Service Logo"
                src="/assets/images/deactiveservice.png"
                sx={{
                  height: { xs: 32, md: 40 },
                  width: 'auto',
                }}
              />
            </Stack>

            <HtmlText
              sx={{
                fontSize: { xs: '1rem', md: '1.1rem' },
                color: alpha(theme.palette.primary.contrastText, 0.8),
                lineHeight: 1.8,
              }}
            >
              {t('counterSurveillance.intro.description')}
            </HtmlText>
          </m.div>
        </Grid>

        <Grid xs={12} md={6}>
          <m.div variants={varFade().inRight}>
            <Box
              component="img"
              alt="Detective Service"
              src="/assets/images/ab5b15_d2c841fdde8743b3b4eff80254c92661~mv2.avif"
              sx={{
                width: 1,
                height: { xs: 250, md: 320 },
                objectFit: 'cover',
                borderRadius: 2,
                boxShadow: theme.customShadows.z8,
              }}
            />
          </m.div>
        </Grid>
      </Grid>
    </Container>
  );

  // Sweeping section
  const renderSweeping = (
    <Container component={MotionViewport} sx={{ py: { xs: 5, md: 8 } }}>
      <Grid container spacing={4} alignItems="center">
        <Grid xs={12} md={6} order={{ xs: 2, md: 1 }}>
          <m.div variants={varFade().inLeft}>
            <Box
              component="img"
              alt="Bonifiche Ambientali"
              src="/assets/images/image2.jpeg"
              sx={{
                width: 1,
                height: { xs: 280, md: 360 },
                objectFit: 'cover',
                borderRadius: 2,
                boxShadow: (theme) => theme.customShadows.z8,
              }}
            />
          </m.div>
        </Grid>

        <Grid xs={12} md={6} order={{ xs: 1, md: 2 }}>
          <m.div variants={varFade().inRight}>
            <Typography
              variant="h4"
              sx={{
                color: 'primary.contrastText',
                fontWeight: 700,
                mb: 1,
              }}
            >
              {t('counterSurveillance.sweeping.title')}
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: '1rem', md: '1.1rem' },
                color: 'company.main',
                fontStyle: 'italic',
                mb: 2,
              }}
            >
              {t('counterSurveillance.sweeping.subtitle')}
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: '1rem', md: '1.1rem' },
                color: alpha(theme.palette.primary.contrastText, 0.8),
                lineHeight: 1.8,
                mb: 2,
              }}
            >
              {t('counterSurveillance.sweeping.description')}
            </Typography>

            <Box component="ul" sx={{ pl: 0, m: 0 }}>
              {t('counterSurveillance.sweeping.items', { returnObjects: true }).map((item, index) => (
                <Typography
                  component="li"
                  key={index}
                  sx={{
                    fontSize: { xs: '1rem', md: '1.1rem' },
                    color: alpha(theme.palette.primary.contrastText, 0.8),
                    lineHeight: 1.8,
                    listStyle: 'none',
                    position: 'relative',
                    pl: 2,
                    mb: 1,
                    '&::before': {
                      content: '"▸"',
                      color: 'company.main',
                      position: 'absolute',
                      left: 0,
                    },
                    '& .gold': {
                      color: 'company.main',
                    },
                  }}
                  dangerouslySetInnerHTML={{ __html: item }}
                />
              ))}
            </Box>
          </m.div>
        </Grid>
      </Grid>
    </Container>
  );

  // Encrypted Communications section
  const renderEncrypted = (
    <Container component={MotionViewport} sx={{ py: { xs: 5, md: 8 } }}>
      <Grid container spacing={4} alignItems="center">
        <Grid xs={12} md={6}>
          <m.div variants={varFade().inLeft}>
            <Typography
              variant="h4"
              sx={{
                color: 'primary.contrastText',
                fontWeight: 700,
                mb: 1,
              }}
            >
              {t('counterSurveillance.encrypted.title')}
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: '1rem', md: '1.1rem' },
                color: 'company.main',
                fontStyle: 'italic',
                mb: 2,
              }}
            >
              {t('counterSurveillance.encrypted.subtitle')}
            </Typography>

            <HtmlText
              sx={{
                fontSize: { xs: '1rem', md: '1.1rem' },
                color: alpha(theme.palette.primary.contrastText, 0.8),
                lineHeight: 1.8,
                mb: 2,
              }}
            >
              {t('counterSurveillance.encrypted.description')}
            </HtmlText>

            <Box component="ul" sx={{ pl: 0, m: 0 }}>
              {t('counterSurveillance.encrypted.items', { returnObjects: true }).map((item, index) => (
                <Typography
                  component="li"
                  key={index}
                  sx={{
                    fontSize: { xs: '1rem', md: '1.1rem' },
                    color: alpha(theme.palette.primary.contrastText, 0.8),
                    lineHeight: 1.8,
                    listStyle: 'none',
                    position: 'relative',
                    pl: 2,
                    mb: 1,
                    '&::before': {
                      content: '"▸"',
                      color: 'company.main',
                      position: 'absolute',
                      left: 0,
                    },
                    '& .gold': {
                      color: 'company.main',
                    },
                  }}
                  dangerouslySetInnerHTML={{ __html: item }}
                />
              ))}
            </Box>
          </m.div>
        </Grid>

        <Grid xs={12} md={6}>
          <m.div variants={varFade().inRight}>
            <Box
              component="img"
              alt="Comunicazioni Criptate"
              src="/assets/images/image10.jpeg"
              sx={{
                width: 1,
                height: { xs: 280, md: 360 },
                objectFit: 'cover',
                borderRadius: 2,
                boxShadow: (theme) => theme.customShadows.z8,
              }}
            />
          </m.div>
        </Grid>
      </Grid>
    </Container>
  );

  // Proactive section (solo titolo e descrizione, senza card)
  const renderProactive = (
    <Container component={MotionViewport} sx={{ py: { xs: 5, md: 8 } }}>
      <m.div variants={varFade().inUp}>
        <Typography
          variant="h4"
          sx={{
            color: 'primary.contrastText',
            fontWeight: 700,
            textAlign: 'center',
            mb: 2,
          }}
        >
          {t('counterSurveillance.proactive.title')}
        </Typography>

        <Typography
          sx={{
            color: alpha(theme.palette.primary.contrastText, 0.8),
            textAlign: 'center',
            fontSize: { xs: '1rem', md: '1.1rem' },
            lineHeight: 1.8,
            maxWidth: 800,
            mx: 'auto',
          }}
        >
          {t('counterSurveillance.proactive.description')}
        </Typography>
      </m.div>
    </Container>
  );

  // Separatore
  const renderSeparator = (
    <Container sx={{ py: { xs: 3, md: 4 } }}>
      <Box
        sx={{
          width: '100%',
          height: '1px',
          bgcolor: alpha(theme.palette.common.white, 0.1),
        }}
      />
    </Container>
  );

  // Call to action
  const renderCTA = (
    <Container component={MotionViewport} sx={{ textAlign: 'center', py: { xs: 5, md: 8 } }}>
      <m.div variants={varFade().inUp}>
        <Typography
          variant="h4"
          sx={{
            color: 'primary.contrastText',
            fontWeight: 700,
            mb: 2,
          }}
        >
          {t('counterSurveillance.cta.title')}
        </Typography>

        <Typography
          sx={{
            fontSize: { xs: '1rem', md: '1.1rem' },
            color: alpha(theme.palette.primary.contrastText, 0.8),
            lineHeight: 1.8,
            mb: 4,
            maxWidth: 600,
            mx: 'auto',
          }}
        >
          {t('counterSurveillance.cta.subtitle')}
        </Typography>

        <Button
          size="large"
          variant="contained"
          color="primary"
          component={RouterLink}
          href={paths.contact}
          sx={{
            bgcolor: 'company.main',
            color: 'black',
            '&:hover': {
              bgcolor: (theme) => alpha(theme.palette.company.main, 0.8),
              color: 'black',
            },
          }}
          startIcon={<Iconify icon="carbon:send" />}
        >
          {t('counterSurveillance.cta.button')}
        </Button>
      </m.div>
    </Container>
  );

  return (
    <MainLayout>
      {renderHero}
      {renderBreadcrumbs}
      <Box sx={{ bgcolor: '#1A2332' }}>
        {renderOverview}
        {renderSweeping}
        {renderEncrypted}
        {renderProactive}
        {renderSeparator}
        {renderCTA}
      </Box>
    </MainLayout>
  );
}
