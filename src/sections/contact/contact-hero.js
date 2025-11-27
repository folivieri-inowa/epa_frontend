import PropTypes from 'prop-types';
import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

// ----------------------------------------------------------------------

export default function ContactHero({title, subtitle}) {
  const { t } = useTranslation();
  const theme = useTheme();

  return (
    <Box
      sx={{
        height: { xs: '50vh', md: '60vh' },
        minHeight: { xs: 320, md: 480 },
        position: 'relative',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundImage: 'url(/assets/images/contact/hero2.jpg)',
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
              color: 'primary.contrastText', 
              mb: 3,
              fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem', lg: '3.5rem' },
              fontWeight: 700,
              fontFamily: 'Orbitron, Arial, sans-serif',
            }}
          >
            {t('contact.hero.title')}
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: 'common.white',
              mb: 2,
              textAlign: 'left',
              textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
              fontFamily: theme.typography.fontSecondaryFamily,
              letterSpacing: 2,
              fontWeight: 600,
              maxWidth: { xs: '100%', md: '80%' }
            }}
          >
            {t('contact.hero.description')}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

ContactHero.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string,
};
