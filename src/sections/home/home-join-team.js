'use client';

import { m } from 'framer-motion';
import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

import { RouterLink } from 'src/routes/components';

import { varFade, MotionViewport } from 'src/components/animate';
import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

export default function HomeJoinTeam() {
  const { t } = useTranslation();
  const theme = useTheme();

  return (
    <Box
      sx={{
        py: { xs: 3, md: 4 },
      }}
    >
      <Container 
        component={MotionViewport}
        sx={{
          borderBottom: '1px solid',
          borderColor: (theme) => alpha(theme.palette.divider, 0.3),
          pb: { xs: 3, md: 4 },
        }}
      >
      <m.div variants={varFade().inUp}>
        <Box
          sx={{
            textAlign: 'center',
            p: { xs: 2, md: 3 },
            borderRadius: 2,
          }}
        >
          <Typography variant="h5" sx={{ mb: 1.5, color: 'primary.contrastText', fontWeight: 700 }}>
            {t('home.joinTeam.title')}
          </Typography>
          
          <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, mb: 2, maxWidth: '600px', mx: 'auto', color: alpha(theme.palette.primary.contrastText, 0.8), lineHeight: 1.8 }}>
            {t('home.joinTeam.description')}
          </Typography>
          
          <Button
            size="large"
            variant="contained"
            color="primary"
            component={RouterLink}
            href="/contact-us"
            sx={{
              bgcolor: 'company.main',
              color: 'common.black',
              '&:hover': {
                bgcolor: 'company.dark',
                color: 'common.black',
              },
            }}
          >
            {t('home.joinTeam.button')}
          </Button>
        </Box>
      </m.div>
      </Container>
    </Box>
  );
}
