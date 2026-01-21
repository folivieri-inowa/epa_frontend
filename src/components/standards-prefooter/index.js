'use client';

import { useState, useEffect } from 'react';
import { m } from 'framer-motion';
import { alpha, useTheme } from '@mui/material/styles';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Collapse from '@mui/material/Collapse';
import Image from 'next/image';

import Iconify from 'src/components/iconify';
import { varFade } from 'src/components/animate';

// Custom viewport config per ritardare l'animazione
const viewportConfig = { once: true, amount: 0.6 };

// ----------------------------------------------------------------------

// Standard e Linee guida
const STANDARDS = [
  { code: 'ISO 31000', name: 'Standard internazionale per la gestione del rischio' },
  { code: 'ISO 31030', name: 'Linee guida per la gestione dei rischi legati ai viaggi d\'affari' },
  { code: 'ISO 22301', name: 'Standard internazionale per i sistemi di gestione della continuità operativa: protegge le organizzazioni da eventi disruptivi garantendo la resilienza e il recupero' },
  { code: 'ISO 27002 ATAB', name: 'Linee guida per la gestione della sicurezza delle informazioni' },
  { code: 'ICAO', name: 'International Civil Aviation Organization: agenzia ONU per gli standard internazionali della navigazione aerea civile' },
  { code: 'ISPS Code', name: 'International Ship and Port Facility Security Code: codice IMO per la sicurezza delle navi e strutture portuali' },
  { code: 'TCCC - Tactical Combat Casualty Care', name: 'Linee guida per il soccorso traumatologico preospedaliero in ambienti operativi' },
  { code: 'TECC - Tactical Emergency Casualty Care', name: 'Protocolli per l\'assistenza ai pazienti in ambienti tattici civili' },
];

// Certificazioni
const CERTIFICATIONS = [
  { 
    title: 'Certificazione Anti Terrorismo',
    org: 'Detective Service - Investigazioni e Sicurezza',
    description: 'Certificazione sullo studio e i protocolli di sicurezza, difesa e protezione anti terrorismo.',
    image: '/assets/images/certifications/detective-service-terrorism.jpg'
  },
  { 
    title: 'Tactical Casualty Care - Crisis Medicine',
    org: 'Accreditato CAPCE',
    description: 'The evaluation and treatment of the tactical casualty during the Care Under Fire/Direct Threat and Tactical Field Care/Indirect Threat phases.',
    image: '/assets/images/certifications/tc2-tactical-casualty-care.jpg'
  },
];

export default function StandardsPreFooter() {
  const theme = useTheme();
  const [expandedStandard, setExpandedStandard] = useState(null);
  const [expandedCert, setExpandedCert] = useState(null);
  const [isMounted, setIsMounted] = useState(false);

  // Ritarda il rendering finché la pagina non è pronta
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMounted(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const handleToggleStandard = (index) => {
    setExpandedStandard(expandedStandard === index ? null : index);
  };

  const handleToggleCert = (index) => {
    setExpandedCert(expandedCert === index ? null : index);
  };

  // Non renderizzare finché la pagina non è pronta
  if (!isMounted) {
    return null;
  }

  return (
    <Box 
      sx={{ 
        py: { xs: 5, md: 6 },
        bgcolor: 'background.neutral',
        borderTop: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container
        component={m.div}
        initial="initial"
        whileInView="animate"
        viewport={viewportConfig}
        variants={{
          animate: {
            transition: {
              staggerChildren: 0.1,
              delayChildren: 0.2,
            },
          },
        }}
      >
        {/* ============================================ */}
        {/* SEZIONE 1: Standard e Linee Guida */}
        {/* ============================================ */}
        
        {/* Header - stesso stile dei Pilastri */}
        <m.div variants={varFade().inUp}>
          <Typography
            variant="overline"
            sx={{ 
              color: 'company.main', 
              fontWeight: 'fontWeightBold',
              textAlign: 'center',
              display: 'block',
              mb: 2
            }}
          >
            I Nostri Standard
          </Typography>
        </m.div>

        <m.div variants={varFade().inUp}>
          <Typography 
            variant="h4" 
            sx={{ 
              textAlign: 'center',
              mb: { xs: 4, md: 5 },
              color: 'primary.contrastText',
              fontWeight: 700,
            }}
          >
            Standard e Linee Guida
          </Typography>
        </m.div>

        {/* Grid 2 colonne */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
            gap: { xs: 1.5, md: 2 },
            maxWidth: 900,
            mx: 'auto',
            mb: { xs: 6, md: 8 },
          }}
        >
          {STANDARDS.map((item, idx) => {
            const isExpanded = expandedStandard === idx;
            
            return (
              <m.div key={item.code} variants={varFade().inUp}>
                <Box
                  onClick={() => handleToggleStandard(idx)}
                  sx={{
                    p: { xs: 2, md: 2.5 },
                    borderRadius: 1,
                    border: '1px solid',
                    borderColor: isExpanded ? 'grey.400' : 'grey.200',
                    bgcolor: isExpanded ? alpha(theme.palette.grey[500], 0.04) : 'transparent',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                    '&:hover': {
                      borderColor: 'grey.400',
                      bgcolor: alpha(theme.palette.grey[500], 0.04),
                    },
                  }}
                >
                  {/* Header */}
                  <Stack 
                    direction="row" 
                    alignItems="center" 
                    justifyContent="space-between"
                    spacing={1.5}
                  >
                    {/* Titolo (codice) */}
                    <Typography 
                      variant="h6" 
                      sx={{ 
                        color: theme.palette.text.primary,
                        fontWeight: 'fontWeightBold',
                        fontSize: { xs: '0.9rem', md: '1rem' },
                        lineHeight: 1.4,
                      }}
                    >
                      {item.code}
                    </Typography>

                    {/* Freccia */}
                    <Iconify 
                      icon="mdi:chevron-down" 
                      width={18}
                      sx={{ 
                        color: 'grey.500',
                        transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.25s ease',
                        flexShrink: 0,
                      }} 
                    />
                  </Stack>

                  {/* Contenuto espandibile */}
                  <Collapse in={isExpanded} timeout={300}>
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        color: theme.palette.text.secondary,
                        fontSize: { xs: '0.9rem', md: '0.95rem' },
                        lineHeight: 1.5,
                        mt: 2,
                        pt: 2,
                        borderTop: '1px solid',
                        borderColor: 'grey.200',
                      }}
                    >
                      {item.name}
                    </Typography>
                  </Collapse>
                </Box>
              </m.div>
            );
          })}
        </Box>

        {/* ============================================ */}
        {/* SEZIONE 2: Certificati da */}
        {/* ============================================ */}
        
        {/* Header - stesso stile */}
        <m.div variants={varFade().inUp}>
          <Typography
            variant="overline"
            sx={{ 
              color: 'company.main', 
              fontWeight: 'fontWeightBold',
              textAlign: 'center',
              display: 'block',
              mb: 2
            }}
          >
            Le Nostre Certificazioni
          </Typography>
        </m.div>

        <m.div variants={varFade().inUp}>
          <Typography 
            variant="h4" 
            sx={{ 
              textAlign: 'center',
              mb: { xs: 4, md: 5 },
              color: 'primary.contrastText',
              fontWeight: 700,
            }}
          >
            Certificati da
          </Typography>
        </m.div>

        {/* Grid per certificazioni */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
            gap: { xs: 1.5, md: 2 },
            maxWidth: 900,
            mx: 'auto',
          }}
        >
          {CERTIFICATIONS.map((cert, idx) => {
            const isExpanded = expandedCert === idx;
            
            return (
              <m.div key={cert.title} variants={varFade().inUp}>
                <Box
                  onClick={() => handleToggleCert(idx)}
                  sx={{
                    p: { xs: 2, md: 2.5 },
                    borderRadius: 1,
                    border: '1px solid',
                    borderColor: isExpanded ? 'grey.400' : 'grey.200',
                    bgcolor: isExpanded ? alpha(theme.palette.grey[500], 0.04) : 'transparent',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                    '&:hover': {
                      borderColor: 'grey.400',
                      bgcolor: alpha(theme.palette.grey[500], 0.04),
                    },
                  }}
                >
                  {/* Header */}
                  <Stack 
                    direction="row" 
                    alignItems="center" 
                    justifyContent="space-between"
                    spacing={1.5}
                  >
                    {/* Titolo */}
                    <Typography 
                      variant="h6" 
                      sx={{ 
                        color: theme.palette.text.primary,
                        fontWeight: 'fontWeightBold',
                        fontSize: { xs: '0.85rem', md: '0.95rem' },
                        lineHeight: 1.4,
                      }}
                    >
                      {cert.title}
                    </Typography>

                    {/* Freccia */}
                    <Iconify 
                      icon="mdi:chevron-down" 
                      width={18}
                      sx={{ 
                        color: 'grey.500',
                        transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.25s ease',
                        flexShrink: 0,
                      }} 
                    />
                  </Stack>

                  {/* Contenuto espandibile */}
                  <Collapse in={isExpanded} timeout={300}>
                    <Box
                      sx={{ 
                        mt: 2,
                        pt: 2,
                        borderTop: '1px solid',
                        borderColor: 'grey.200',
                      }}
                    >
                      {/* Immagine della certificazione */}
                      {cert.image && (
                        <Box
                          sx={{
                            position: 'relative',
                            width: '100%',
                            height: { xs: 180, md: 200 },
                            mb: 2,
                            borderRadius: 1,
                            overflow: 'hidden',
                            bgcolor: 'grey.100',
                          }}
                        >
                          <Image
                            src={cert.image}
                            alt={cert.title}
                            fill
                            style={{ objectFit: 'contain', padding: '12px' }}
                          />
                        </Box>
                      )}
                      
                      <Typography 
                        variant="body2" 
                        sx={{ 
                          color: 'company.main',
                          fontSize: { xs: '0.8rem', md: '0.85rem' },
                          fontWeight: 500,
                          mb: 1,
                        }}
                      >
                        {cert.org}
                      </Typography>
                      <Typography 
                        variant="body2" 
                        sx={{ 
                          color: theme.palette.text.secondary,
                          fontSize: { xs: '0.9rem', md: '0.95rem' },
                          lineHeight: 1.5,
                        }}
                      >
                        {cert.description}
                      </Typography>
                    </Box>
                  </Collapse>
                </Box>
              </m.div>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}
