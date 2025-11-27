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
import Iconify from 'src/components/iconify';
import Image from 'src/components/image';
import HtmlText from 'src/components/html-text';
import MainLayout from 'src/layouts/main';

// ----------------------------------------------------------------------

export default function EventiView() {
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
        backgroundImage: 'url(/assets/images/events1.jpeg)',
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
            {t('events.hero.title')}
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
            {t('events.hero.subtitle')}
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
              {t('events.hero.cta')}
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
          <Typography color="text.primary">{t('events.hero.title')}</Typography>
        </Breadcrumbs>
      </Container>
    </Box>
  );

  // Overview section - Full width intro centrato
  const renderOverview = (
    <Container component={MotionViewport} sx={{ py: { xs: 5, md: 8 } }}>
      <Box sx={{ textAlign: 'center', maxWidth: 900, mx: 'auto' }}>
        <m.div variants={varFade().inUp}>
          <HtmlText
            sx={{
              fontSize: { xs: '1.5rem', md: '2rem' },
              fontWeight: 700,
              mb: 3,
              color: 'primary.contrastText',
            }}
          >
            {t('events.overview.title')}
          </HtmlText>
        </m.div>

        <m.div variants={varFade().inUp}>
          <HtmlText
            sx={{
              fontSize: { xs: '1rem', md: '1.1rem' },
              color: alpha(theme.palette.primary.contrastText, 0.8),
              lineHeight: 1.8,
            }}
          >
            {t('events.overview.description')}
          </HtmlText>
        </m.div>
      </Box>
    </Container>
  );

  // Key Features section - 3 cards compatte
  const renderKeyFeatures = (
    <Container component={MotionViewport} sx={{ py: { xs: 5, md: 8 } }}>
      {/* Titolo sezione */}
      <Box sx={{ textAlign: 'center', mb: 5 }}>
        <m.div variants={varFade().inUp}>
          <Typography
            variant="h4"
            sx={{
              color: 'primary.contrastText',
              fontWeight: 700,
            }}
          >
            {t('events.features.title')}
          </Typography>
        </m.div>
      </Box>

      <Grid container spacing={3} sx={{ alignItems: 'stretch' }}>
        {/* Card Protocolli */}
        <Grid xs={12} md={4} sx={{ display: 'flex' }}>
          <m.div variants={varFade().inUp} style={{ width: '100%', display: 'flex' }}>
            <Card
              sx={{
                p: 3,
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                bgcolor: alpha(theme.palette.background.default, 0.3),
                border: `1px solid ${alpha(theme.palette.company.main, 0.2)}`,
                '&:hover': {
                  borderColor: 'company.main',
                  boxShadow: theme.customShadows.z8,
                },
                transition: 'all 0.3s ease',
              }}
            >
              <CardContent sx={{ p: 0, flexGrow: 1 }}>
                <HtmlText
                  sx={{
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    mb: 2,
                    color: 'primary.contrastText',
                  }}
                >
                  {t('events.protocols.title')}
                </HtmlText>
                <Box component="ul" sx={{ pl: 0, m: 0 }}>
                  {t('events.protocols.items', { returnObjects: true }).map((item, index) => (
                    <Box
                      component="li"
                      key={index}
                      sx={{
                        listStyle: 'none',
                        position: 'relative',
                        pl: 2,
                        mb: 0.5,
                        '&::before': {
                          content: '"▸"',
                          color: 'company.main',
                          position: 'absolute',
                          left: 0,
                          top: 0,
                        },
                      }}
                    >
                      <HtmlText
                        sx={{
                          fontSize: { xs: '1rem', md: '1.1rem' },
                          color: alpha(theme.palette.primary.contrastText, 0.8),
                          lineHeight: 1.8,
                        }}
                      >
                        {item}
                      </HtmlText>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </m.div>
        </Grid>

        {/* Card VIP Protection */}
        <Grid xs={12} md={4} sx={{ display: 'flex' }}>
          <m.div variants={varFade().inUp} style={{ width: '100%', display: 'flex' }}>
            <Card
              sx={{
                p: 3,
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                bgcolor: alpha(theme.palette.background.default, 0.3),
                border: `1px solid ${alpha(theme.palette.company.main, 0.2)}`,
                '&:hover': {
                  borderColor: 'company.main',
                  boxShadow: theme.customShadows.z8,
                },
                transition: 'all 0.3s ease',
              }}
            >
              <CardContent sx={{ p: 0, flexGrow: 1 }}>
                <HtmlText
                  sx={{
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    mb: 2,
                    color: 'primary.contrastText',
                  }}
                >
                  {t('events.vip_protection.title')}
                </HtmlText>
                <Box component="ul" sx={{ pl: 0, m: 0 }}>
                  {t('events.vip_protection.items', { returnObjects: true }).map((item, index) => (
                    <Box
                      component="li"
                      key={index}
                      sx={{
                        listStyle: 'none',
                        position: 'relative',
                        pl: 2,
                        mb: 0.5,
                        '&::before': {
                          content: '"▸"',
                          color: 'company.main',
                          position: 'absolute',
                          left: 0,
                          top: 0,
                        },
                      }}
                    >
                      <HtmlText
                        sx={{
                          fontSize: { xs: '1rem', md: '1.1rem' },
                          color: alpha(theme.palette.primary.contrastText, 0.8),
                          lineHeight: 1.8,
                        }}
                      >
                        {item}
                      </HtmlText>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </m.div>
        </Grid>

        {/* Card Standards */}
        <Grid xs={12} md={4} sx={{ display: 'flex' }}>
          <m.div variants={varFade().inUp} style={{ width: '100%', display: 'flex' }}>
            <Card
              sx={{
                p: 3,
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                bgcolor: alpha(theme.palette.background.default, 0.3),
                border: `1px solid ${alpha(theme.palette.company.main, 0.2)}`,
                '&:hover': {
                  borderColor: 'company.main',
                  boxShadow: theme.customShadows.z8,
                },
                transition: 'all 0.3s ease',
              }}
            >
              <CardContent sx={{ p: 0, flexGrow: 1 }}>
                <HtmlText
                  sx={{
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    mb: 2,
                    color: 'primary.contrastText',
                  }}
                >
                  {t('events.standards.title')}
                </HtmlText>
                <HtmlText
                  sx={{
                    fontSize: { xs: '1rem', md: '1.1rem' },
                    color: alpha(theme.palette.primary.contrastText, 0.8),
                    lineHeight: 1.8,
                    mb: 1.5,
                  }}
                >
                  {t('events.standards.description')}
                </HtmlText>
                <Box component="ul" sx={{ pl: 0, m: 0 }}>
                  {t('events.standards.items', { returnObjects: true }).map((item, index) => (
                    <Box
                      component="li"
                      key={index}
                      sx={{
                        listStyle: 'none',
                        position: 'relative',
                        pl: 2,
                        mb: 0.5,
                        '&::before': {
                          content: '"▸"',
                          color: 'company.main',
                          position: 'absolute',
                          left: 0,
                          top: 0,
                        },
                      }}
                    >
                      <HtmlText
                        sx={{
                          fontSize: { xs: '1rem', md: '1.1rem' },
                          color: alpha(theme.palette.primary.contrastText, 0.8),
                          lineHeight: 1.8,
                        }}
                      >
                        {item}
                      </HtmlText>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </m.div>
        </Grid>
      </Grid>
    </Container>
  );

  // Assessment section - Banner style compatto con immagine di sfondo
  const renderAssessment = (
    <Box
      sx={{
        position: 'relative',
        py: { xs: 6, md: 10 },
        backgroundImage: 'url(/assets/images/team3.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          bgcolor: alpha('#1A2332', 0.85),
        },
      }}
    >
      <Container component={MotionViewport} sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={4} alignItems="center" justifyContent="center">
          <Grid xs={12} md={8} sx={{ textAlign: 'center' }}>
            <m.div variants={varFade().inUp}>
              <Typography
                variant="overline"
                sx={{ color: 'company.main', letterSpacing: 2, mb: 2, display: 'block' }}
              >
                {t('events.assessment.overline')}
              </Typography>
            </m.div>
            <m.div variants={varFade().inUp}>
              <HtmlText
                sx={{
                  fontSize: { xs: '1.5rem', md: '2rem' },
                  fontWeight: 700,
                  mb: 3,
                  color: 'primary.contrastText',
                }}
              >
                {t('events.assessment.title')}
              </HtmlText>
            </m.div>
            <m.div variants={varFade().inUp}>
              <HtmlText
                sx={{
                  fontSize: { xs: '1rem', md: '1.1rem' },
                  color: alpha(theme.palette.primary.contrastText, 0.8),
                  lineHeight: 1.8,
                }}
              >
                {t('events.assessment.description')}
              </HtmlText>
            </m.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );

  // Call to action
  const renderCTA = (
    <Container component={MotionViewport} sx={{ py: { xs: 5, md: 8 } }}>
      <m.div variants={varFade().inUp}>
        <Box
          sx={{
            textAlign: 'center',
            p: { xs: 4, md: 6 },
            borderRadius: 2,
          }}
        >
          <Typography
            variant="h4"
            sx={{
              color: 'primary.contrastText',
              fontWeight: 700,
              mb: 2,
            }}
          >
            {t('events.cta.title')}
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: '1rem', md: '1.1rem' },
              color: alpha(theme.palette.primary.contrastText, 0.8),
              lineHeight: 1.8,
              mb: 4,
              maxWidth: '600px',
              mx: 'auto',
            }}
          >
            {t('events.cta.subtitle')}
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
                bgcolor: (thm) => alpha(thm.palette.company.main, 0.8),
                color: 'black',
              },
            }}
            startIcon={<Iconify icon="carbon:send" />}
          >
            {t('events.cta.button')}
          </Button>
        </Box>
      </m.div>
    </Container>
  );

  return (
    <MainLayout>
      {renderHero}
      {renderBreadcrumbs}
      <Box sx={{ bgcolor: '#1A2332' }}>
        {renderOverview}
        {renderKeyFeatures}
        {renderAssessment}
        {renderCTA}
      </Box>
    </MainLayout>
  );
}
