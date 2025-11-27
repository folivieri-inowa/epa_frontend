'use client';

import { m } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Unstable_Grid2';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';

import { paths } from 'src/routes/paths';
import { useResponsive } from 'src/hooks/use-responsive';
import { RouterLink } from 'src/routes/components';
import { varFade, MotionViewport } from 'src/components/animate';
import HtmlText from 'src/components/html-text';
import Iconify from 'src/components/iconify';
import Image from 'src/components/image';
import MainLayout from 'src/layouts/main';

// ----------------------------------------------------------------------

export default function ChiSiamoView() {
  const { t } = useTranslation();
  const theme = useTheme();
  const mdUp = useResponsive('up', 'md');

  // Hero section
  const renderHero = (
    <Box
      sx={{
        height: { xs: '50vh', md: '60vh' },
        minHeight: { xs: 320, md: 480 },
        position: 'relative',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundImage: 'url(/assets/images/about1.jpg)',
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
            {t('about.page.hero.title')}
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
            {t('about.page.hero.subtitle')}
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
              {t('about.page.hero.cta')}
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
            {t('navigation.home')}
          </Link>
          <Typography color="text.primary">{t('about.page.breadcrumbs.about')}</Typography>
        </Breadcrumbs>
      </Container>
    </Box>
  );

  // Content section - Main content with image (bianco)
  const renderContent = (
    <Container component={MotionViewport} sx={{ py: { xs: 5, md: 8 } }}>
      <Grid container spacing={4} alignItems="center">
        <Grid xs={12} md={6}>
          <m.div variants={varFade().inLeft}>
            <Typography variant="h4" sx={{ mb: 2, color: 'primary.contrastText', fontWeight: 700 }}>
              {t('about.page.content.title')}
            </Typography>

            <HtmlText 
              sx={{ 
                fontSize: { xs: '1rem', md: '1.1rem' },
                lineHeight: 1.8,
                color: alpha(theme.palette.primary.contrastText, 0.8)
              }}
            >
              {t('about.page.content.description')}
            </HtmlText>
          </m.div>
        </Grid>

        <Grid xs={12} md={6}>
          <m.div variants={varFade().inRight}>
            <Image
              alt="Oracle Executive Protection"
              src="/assets/images/image.avif"
              ratio="2/3"
              sx={{ borderRadius: 2, height: { xs: 350, md: 500 } }}
            />
          </m.div>
        </Grid>
      </Grid>
    </Container>
  );

  // Expertise section
  const renderExpertise = (
    <Container component={MotionViewport} sx={{ py: { xs: 5, md: 8 } }}>
      <Grid container spacing={4} alignItems="center">
        <Grid xs={12} md={6}>
          <m.div variants={varFade().inLeft}>
            <Box
              component="img"
              alt="Expertise in Security"
              src="/assets/images/about2.jpg"
              sx={{
                width: { xs: '90%', md: '85%' },
                height: { xs: 400, md: 520 },
                objectFit: 'cover',
                borderRadius: 2,
                boxShadow: (theme) => theme.customShadows.z8,
                mx: 'auto',
                display: 'block',
              }}
            />
          </m.div>
        </Grid>

        <Grid xs={12} md={6}>
          <m.div variants={varFade().inRight}>
            <HtmlText
              variant="h4"
              sx={{ mb: 2, color: 'primary.contrastText', fontWeight: 700 }}
            >
              {t('about.page.expertise.title')}
            </HtmlText>

            <HtmlText
              sx={{
                color: alpha(theme.palette.primary.contrastText, 0.8),
                lineHeight: 1.8,
                fontSize: { xs: '1rem', md: '1.1rem' },
              }}
            >
              {t('about.page.expertise.description')}
            </HtmlText>
          </m.div>
        </Grid>
      </Grid>
    </Container>
  );

  // Technology section
  const renderTechnology = (
    <Container component={MotionViewport} sx={{ py: { xs: 5, md: 8 } }}>
      <Grid container spacing={4} alignItems="center">
        <Grid xs={12} md={6}>
          <Stack spacing={2} sx={{ textAlign: { xs: 'center', md: 'left' } }}>
            <m.div variants={varFade().inLeft}>
              <Typography variant="h4" sx={{ mb: 2, color: 'primary.contrastText', fontWeight: 700 }}>
                {t('about.page.technology.title')}
              </Typography>
            </m.div>

            <m.div variants={varFade().inLeft}>
              <HtmlText 
                sx={{ 
                  fontSize: { xs: '1rem', md: '1.1rem' },
                  lineHeight: 1.8,
                  color: alpha(theme.palette.primary.contrastText, 0.8),
                }}
              >
                {t('about.page.technology.description')}
              </HtmlText>
            </m.div>
          </Stack>
        </Grid>

        <Grid xs={12} md={6}>
          <m.div variants={varFade().inRight}>
            <Box
              component="img"
              alt="Advanced Technology"
              src="/assets/images/team4.jpg"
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

  // Compliance section
  const renderCompliance = (
    <Container component={MotionViewport} sx={{ py: { xs: 5, md: 8 } }}>
      <m.div variants={varFade().inUp}>
        <HtmlText 
          sx={{ 
            fontSize: { xs: '1rem', md: '1.1rem' },
            lineHeight: 1.8,
            color: alpha(theme.palette.primary.contrastText, 0.8),
            fontStyle: 'italic',
            textAlign: 'center',
            maxWidth: 900,
            mx: 'auto',
          }}
        >
          {t('about.page.compliance.description')}
        </HtmlText>
      </m.div>
    </Container>
  );

  // Team section
  const renderTeam = (
    <Container component={MotionViewport} sx={{ py: { xs: 5, md: 8 } }}>
      <Grid container spacing={4} alignItems="center">
        <Grid xs={12} md={6}>
          <Stack spacing={2}>
            <m.div variants={varFade().inLeft}>
              <Typography
                sx={{ 
                  color: 'company.main', 
                  fontWeight: 500,
                  fontSize: { xs: '0.9rem', md: '1rem' },
                  fontStyle: 'italic',
                  mb: 1
                }}
              >
                {t('about.page.team.overline')}
              </Typography>
            </m.div>

            <m.div variants={varFade().inLeft}>
              <Typography variant="h4" sx={{ mb: 2, color: 'primary.contrastText', fontWeight: 700 }}>
                  {t('about.page.team.title')}
                </Typography>
              </m.div>

              <m.div variants={varFade().inLeft}>
                <HtmlText 
                  sx={{ 
                    fontSize: { xs: '0.9rem', md: '1.1rem' },
                    lineHeight: 1.6,
                    color: alpha(theme.palette.primary.contrastText, 0.8)
                  }}
                >
                  {t('about.page.team.description')}
                </HtmlText>
              </m.div>
            </Stack>
          </Grid>

          <Grid xs={12} md={6}>
            <m.div variants={varFade().inRight}>
              <Image
                alt="Oracle Team"
                src="/assets/images/image1.jpeg"
                ratio="4/3"
                sx={{ borderRadius: 2 }}
              />
            </m.div>
          </Grid>
        </Grid>
      </Container>
  );

  // Standards section
  const renderStandards = (
    <Container component={MotionViewport} sx={{ py: { xs: 5, md: 8 } }}>
      <Grid container spacing={4} alignItems="center">
        <Grid xs={12} md={6}>
          <m.div variants={varFade().inLeft}>
            <Image
              alt="Standards Oracle"
              src="/assets/images/image9.jpeg"
              ratio="4/3"
              sx={{ borderRadius: 2 }}
            />
          </m.div>
        </Grid>

        <Grid xs={12} md={6}>
          <Stack spacing={2}>
            <m.div variants={varFade().inRight}>
              <Typography
                sx={{ 
                  color: 'company.main', 
                  fontWeight: 500,
                  fontSize: { xs: '0.9rem', md: '1rem' },
                  fontStyle: 'italic',
                  mb: 1
                }}
              >
                {t('about.page.standards.overline')}
              </Typography>
            </m.div>

            <m.div variants={varFade().inRight}>
              <Typography 
                variant="h4" 
                sx={{ 
                  mb: 2,
                  color: 'primary.contrastText',
                  fontWeight: 700
                }}
              >
                {t('about.page.standards.title')}
              </Typography>
            </m.div>

            <m.div variants={varFade().inRight}>
              <HtmlText 
                sx={{ 
                  fontSize: { xs: '1rem', md: '1.1rem' },
                  lineHeight: 1.8,
                  color: alpha(theme.palette.primary.contrastText, 0.8)
                }}
              >
                {t('about.page.standards.description')}
              </HtmlText>
            </m.div>
          </Stack>
        </Grid>
      </Grid>
    </Container>
  );

  // Call to action
  const renderCTA = (
    <Container component={MotionViewport} sx={{ py: { xs: 5, md: 8 } }}>
      <m.div variants={varFade().inUp}>
        <Box
          sx={{
            textAlign: 'center',
          }}
        >
          <Typography variant="h4" sx={{ mb: 2, color: 'primary.contrastText', fontWeight: 700 }}>
            {t('about.page.cta.title')}
          </Typography>
          
          <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, mb: 3, maxWidth: '600px', mx: 'auto', lineHeight: 1.8, color: alpha(theme.palette.primary.contrastText, 0.8) }}>
            {t('about.page.cta.description')}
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
            {t('about.page.cta.button')}
          </Button>
        </Box>
      </m.div>
    </Container>
  );

  return (
    <MainLayout>
      {renderHero}
      <Box sx={{ bgcolor: 'background.neutral' }}>
        {renderBreadcrumbs}
        {renderContent}
        {renderExpertise}
        {renderTechnology}
        {renderCompliance}
        {renderCTA}
      </Box>
    </MainLayout>
  );
}
