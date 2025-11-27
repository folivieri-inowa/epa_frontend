'use client';

import { useTranslation } from 'react-i18next';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { alpha, useTheme } from '@mui/material/styles';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';
import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

export default function PrivacyPolicyView() {
  const { t } = useTranslation();
  const theme = useTheme();

  const listItemStyle = {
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
  };

  // Cookie data
  const cookieData = [
    { name: 'cc_cookie', tipo: 'Tecnico', finalita: 'Memorizza le preferenze sui cookie', durata: '6 mesi', terze: 'No' },
    { name: 'i18next', tipo: 'Tecnico', finalita: 'Memorizza la preferenza di lingua', durata: 'Sessione', terze: 'No' },
  ];

  return (
    <>
      {/* Hero section */}
      <Box
        sx={{
          height: { xs: '40vh', md: '50vh' },
          minHeight: { xs: 280, md: 380 },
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
            backgroundColor: alpha('#1A2332', 0.85),
          },
        }}
      >
        <Container sx={{ height: 1, position: 'relative', zIndex: 9 }}>
          <Box
            sx={{
              bottom: { md: 60 },
              position: { md: 'absolute' },
              width: 1,
              textAlign: { xs: 'center', md: 'left' },
              pt: { xs: 12, md: 0 },
              pb: { xs: 6, md: 4 },
              px: { xs: 2, md: 0 },
            }}
          >
            <Typography 
              variant="h1" 
              component="h1" 
              sx={{ 
                color: 'common.white', 
                textTransform: 'uppercase', 
                mb: 2,
                fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem', lg: '3.5rem' },
                lineHeight: { xs: 1.2, md: 1.1 }
              }}
            >
              Privacy Policy
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: 'common.white',
                mb: 2,
                textAlign: { xs: 'center', md: 'left' },
                textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
                fontFamily: (thm) => thm.typography.fontSecondaryFamily,
                letterSpacing: 2,
                fontWeight: 600,
              }}
            >
              Informativa sul Trattamento dei Dati Personali ai sensi del Reg. UE 2016/679 (GDPR)
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* Breadcrumbs */}
      <Box sx={{ bgcolor: '#161C24', py: 2 }}>
        <Container>
          <Breadcrumbs
            separator={<Iconify icon="carbon:chevron-right" sx={{ color: 'text.disabled' }} />}
            sx={{ '& .MuiBreadcrumbs-separator': { mx: 1 } }}
          >
            <Link
              component={RouterLink}
              href={paths.home}
              color="text.primary"
              sx={{ 
                display: 'flex', 
                alignItems: 'center',
                fontSize: { xs: '0.875rem', md: '1rem' },
                '&:hover': { color: 'company.main' }
              }}
            >
              <Iconify icon="solar:home-2-bold" sx={{ mr: 0.5, width: 18, height: 18 }} />
              Home
            </Link>
            <Typography sx={{ color: 'company.main', fontWeight: 600, fontSize: { xs: '0.875rem', md: '1rem' } }}>
              Privacy Policy
            </Typography>
          </Breadcrumbs>
        </Container>
      </Box>

      {/* Content */}
      <Box sx={{ bgcolor: 'background.neutral', py: { xs: 6, md: 10 } }}>
        <Container>
          <Stack spacing={6}>
            
            {/* 1. Titolare del Trattamento */}
            <Box>
              <Typography variant="overline" sx={{ color: 'company.main', fontWeight: 'fontWeightBold', display: 'block', mb: 2 }}>
                Art. 13 GDPR
              </Typography>
              <Typography variant="h4" sx={{ mb: 3, fontWeight: 700, color: 'primary.contrastText' }}>
                1. Titolare del Trattamento
              </Typography>
              <Card sx={{ bgcolor: alpha('#1A2332', 0.03), border: '1px solid', borderColor: 'grey.200' }}>
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, lineHeight: 1.8, color: alpha(theme.palette.primary.contrastText, 0.8), mb: 2 }}>
                    Il Titolare del trattamento dei dati personali è:
                  </Typography>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 700, color: 'primary.contrastText' }}>
                    Oracle Executive Protection
                  </Typography>
                  <Stack spacing={1}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Iconify icon="solar:letter-bold" sx={{ color: 'company.main', width: 20, height: 20 }} />
                      <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, color: alpha(theme.palette.primary.contrastText, 0.8) }}>
                        Email: info@oracleprotection.it
                      </Typography>
                    </Stack>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Iconify icon="solar:phone-bold" sx={{ color: 'company.main', width: 20, height: 20 }} />
                      <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, color: alpha(theme.palette.primary.contrastText, 0.8) }}>
                        Telefono: +39 392 926 4907
                      </Typography>
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            </Box>

            {/* 2. Dati Raccolti */}
            <Box>
              <Typography variant="overline" sx={{ color: 'company.main', fontWeight: 'fontWeightBold', display: 'block', mb: 2 }}>
                Categorie di Dati
              </Typography>
              <Typography variant="h4" sx={{ mb: 3, fontWeight: 700, color: 'primary.contrastText' }}>
                2. Tipologie di Dati Raccolti
              </Typography>
              <Stack spacing={3}>
                <Card sx={{ bgcolor: alpha('#1A2332', 0.03), borderLeft: '4px solid', borderLeftColor: 'company.main' }}>
                  <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 700, color: 'primary.contrastText' }}>
                      Dati forniti volontariamente dall&apos;utente
                    </Typography>
                    <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, color: alpha(theme.palette.primary.contrastText, 0.8), mb: 2 }}>
                      Attraverso il modulo di contatto presente sul sito, raccogliamo:
                    </Typography>
                    <Box component="ul" sx={{ pl: 0, m: 0 }}>
                      <Box component="li" sx={listItemStyle}>Nome e cognome</Box>
                      <Box component="li" sx={listItemStyle}>Indirizzo email</Box>
                      <Box component="li" sx={listItemStyle}>Numero di telefono</Box>
                      <Box component="li" sx={listItemStyle}>Oggetto della richiesta</Box>
                      <Box component="li" sx={listItemStyle}>Contenuto del messaggio</Box>
                    </Box>
                  </CardContent>
                </Card>

                <Card sx={{ bgcolor: alpha('#1A2332', 0.03), borderLeft: '4px solid', borderLeftColor: 'grey.400' }}>
                  <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 700, color: 'primary.contrastText' }}>
                      Dati raccolti automaticamente
                    </Typography>
                    <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, color: alpha(theme.palette.primary.contrastText, 0.8), mb: 2 }}>
                      Durante la navigazione, i server web raccolgono automaticamente dati tecnici minimi necessari al funzionamento:
                    </Typography>
                    <Box component="ul" sx={{ pl: 0, m: 0 }}>
                      <Box component="li" sx={listItemStyle}>Indirizzo IP (per log di sicurezza)</Box>
                      <Box component="li" sx={listItemStyle}>Tipo di browser e sistema operativo</Box>
                      <Box component="li" sx={listItemStyle}>Preferenze di lingua</Box>
                    </Box>
                  </CardContent>
                </Card>
              </Stack>
            </Box>

            {/* 3. Finalità e Base Giuridica */}
            <Box>
              <Typography variant="overline" sx={{ color: 'company.main', fontWeight: 'fontWeightBold', display: 'block', mb: 2 }}>
                Art. 6 GDPR
              </Typography>
              <Typography variant="h4" sx={{ mb: 3, fontWeight: 700, color: 'primary.contrastText' }}>
                3. Finalità e Base Giuridica del Trattamento
              </Typography>
              <Stack spacing={2}>
                <Card sx={{ bgcolor: alpha('#1A2332', 0.03), border: '1px solid', borderColor: 'grey.200' }}>
                  <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                    <Stack direction="row" spacing={2} alignItems="flex-start">
                      <Iconify icon="solar:chat-round-dots-bold" sx={{ color: 'company.main', width: 28, height: 28, mt: 0.5 }} />
                      <Box>
                        <Typography variant="h6" sx={{ mb: 1, fontWeight: 700, color: 'primary.contrastText' }}>
                          Risposta alle richieste di contatto
                        </Typography>
                        <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, color: alpha(theme.palette.primary.contrastText, 0.8), lineHeight: 1.8 }}>
                          I dati forniti tramite il modulo di contatto sono trattati per rispondere alle tue richieste di informazioni sui nostri servizi di security management.
                        </Typography>
                        <Typography sx={{ fontSize: { xs: '0.9rem', md: '1rem' }, color: 'company.main', mt: 1, fontWeight: 600 }}>
                          Base giuridica: Esecuzione di misure precontrattuali (Art. 6.1.b GDPR)
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>

                <Card sx={{ bgcolor: alpha('#1A2332', 0.03), border: '1px solid', borderColor: 'grey.200' }}>
                  <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                    <Stack direction="row" spacing={2} alignItems="flex-start">
                      <Iconify icon="solar:shield-check-bold" sx={{ color: 'company.main', width: 28, height: 28, mt: 0.5 }} />
                      <Box>
                        <Typography variant="h6" sx={{ mb: 1, fontWeight: 700, color: 'primary.contrastText' }}>
                          Funzionamento tecnico del sito
                        </Typography>
                        <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, color: alpha(theme.palette.primary.contrastText, 0.8), lineHeight: 1.8 }}>
                          I cookie tecnici necessari per il corretto funzionamento del sito (preferenze lingua, sicurezza) non richiedono consenso.
                        </Typography>
                        <Typography sx={{ fontSize: { xs: '0.9rem', md: '1rem' }, color: 'company.main', mt: 1, fontWeight: 600 }}>
                          Base giuridica: Legittimo interesse del Titolare (Art. 6.1.f GDPR)
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              </Stack>
            </Box>

            {/* 4. Conservazione dei Dati */}
            <Box>
              <Typography variant="overline" sx={{ color: 'company.main', fontWeight: 'fontWeightBold', display: 'block', mb: 2 }}>
                Art. 5.1.e GDPR
              </Typography>
              <Typography variant="h4" sx={{ mb: 3, fontWeight: 700, color: 'primary.contrastText' }}>
                4. Periodo di Conservazione dei Dati
              </Typography>
              <Card sx={{ bgcolor: alpha('#1A2332', 0.03), border: '1px solid', borderColor: 'grey.200' }}>
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Box component="ul" sx={{ pl: 0, m: 0 }}>
                    <Box component="li" sx={listItemStyle}>
                      <strong>Dati del modulo di contatto:</strong> conservati per il tempo necessario a gestire la tua richiesta e, successivamente, per un massimo di 24 mesi per eventuali follow-up, salvo obblighi di legge.
                    </Box>
                    <Box component="li" sx={listItemStyle}>
                      <strong>Dati di navigazione:</strong> conservati secondo le tempistiche indicate nella tabella cookie (da sessione a 6 mesi).
                    </Box>
                    <Box component="li" sx={listItemStyle}>
                      <strong>Dati fiscali/contabili:</strong> in caso di rapporto contrattuale, conservati per 10 anni come previsto dalla normativa fiscale italiana.
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Box>

            {/* 5. Destinatari dei Dati */}
            <Box>
              <Typography variant="overline" sx={{ color: 'company.main', fontWeight: 'fontWeightBold', display: 'block', mb: 2 }}>
                Art. 13.1.e GDPR
              </Typography>
              <Typography variant="h4" sx={{ mb: 3, fontWeight: 700, color: 'primary.contrastText' }}>
                5. Destinatari e Trasferimento dei Dati
              </Typography>
              <Card sx={{ bgcolor: alpha('#1A2332', 0.03), border: '1px solid', borderColor: 'grey.200' }}>
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, lineHeight: 1.8, color: alpha(theme.palette.primary.contrastText, 0.8), mb: 2 }}>
                    I tuoi dati personali potranno essere comunicati a:
                  </Typography>
                  <Box component="ul" sx={{ pl: 0, m: 0, mb: 3 }}>
                    <Box component="li" sx={listItemStyle}>Personale autorizzato di Oracle Executive Protection</Box>
                    <Box component="li" sx={listItemStyle}>Fornitori di servizi IT e hosting (responsabili del trattamento ex Art. 28 GDPR)</Box>
                  </Box>
                  <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, lineHeight: 1.8, color: alpha(theme.palette.primary.contrastText, 0.8) }}>
                    I tuoi dati sono trattati e conservati esclusivamente all&apos;interno dell&apos;Unione Europea, nel rispetto della normativa vigente.
                  </Typography>
                </CardContent>
              </Card>
            </Box>

            {/* 6. Cookie */}
            <Box>
              <Typography variant="overline" sx={{ color: 'company.main', fontWeight: 'fontWeightBold', display: 'block', mb: 2 }}>
                Cookie Policy
              </Typography>
              <Typography variant="h4" sx={{ mb: 3, fontWeight: 700, color: 'primary.contrastText' }}>
                6. Cookie Utilizzati
              </Typography>
              <Card sx={{ bgcolor: alpha('#1A2332', 0.03), border: '1px solid', borderColor: 'grey.200' }}>
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, lineHeight: 1.8, color: alpha(theme.palette.primary.contrastText, 0.8), mb: 3 }}>
                    Questo sito utilizza esclusivamente cookie tecnici necessari per il corretto funzionamento. Non utilizziamo cookie di profilazione o di terze parti.
                  </Typography>
                  <TableContainer>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 700, color: 'company.main' }}>Cookie</TableCell>
                          <TableCell sx={{ fontWeight: 700, color: 'company.main' }}>Tipo</TableCell>
                          <TableCell sx={{ fontWeight: 700, color: 'company.main' }}>Finalità</TableCell>
                          <TableCell sx={{ fontWeight: 700, color: 'company.main' }}>Durata</TableCell>
                          <TableCell sx={{ fontWeight: 700, color: 'company.main' }}>Terze parti</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {cookieData.map((row, idx) => (
                          <TableRow key={idx}>
                            <TableCell sx={{ color: alpha(theme.palette.primary.contrastText, 0.8) }}>{row.name}</TableCell>
                            <TableCell sx={{ color: alpha(theme.palette.primary.contrastText, 0.8) }}>{row.tipo}</TableCell>
                            <TableCell sx={{ color: alpha(theme.palette.primary.contrastText, 0.8) }}>{row.finalita}</TableCell>
                            <TableCell sx={{ color: alpha(theme.palette.primary.contrastText, 0.8) }}>{row.durata}</TableCell>
                            <TableCell sx={{ color: alpha(theme.palette.primary.contrastText, 0.8) }}>{row.terze}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </CardContent>
              </Card>
            </Box>

            {/* 7. Diritti dell'Interessato */}
            <Box>
              <Typography variant="overline" sx={{ color: 'company.main', fontWeight: 'fontWeightBold', display: 'block', mb: 2 }}>
                Artt. 15-22 GDPR
              </Typography>
              <Typography variant="h4" sx={{ mb: 3, fontWeight: 700, color: 'primary.contrastText' }}>
                7. I Tuoi Diritti
              </Typography>
              <Card sx={{ bgcolor: alpha('#1A2332', 0.03), border: '1px solid', borderColor: 'grey.200' }}>
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, lineHeight: 1.8, color: alpha(theme.palette.primary.contrastText, 0.8), mb: 2 }}>
                    In qualità di interessato, hai diritto a:
                  </Typography>
                  <Box component="ul" sx={{ pl: 0, m: 0, mb: 3 }}>
                    <Box component="li" sx={listItemStyle}><strong>Accesso</strong> (Art. 15): ottenere conferma del trattamento e copia dei tuoi dati</Box>
                    <Box component="li" sx={listItemStyle}><strong>Rettifica</strong> (Art. 16): correggere dati inesatti o incompleti</Box>
                    <Box component="li" sx={listItemStyle}><strong>Cancellazione</strong> (Art. 17): richiedere la cancellazione dei tuoi dati (&quot;diritto all&apos;oblio&quot;)</Box>
                    <Box component="li" sx={listItemStyle}><strong>Limitazione</strong> (Art. 18): limitare il trattamento in determinati casi</Box>
                    <Box component="li" sx={listItemStyle}><strong>Portabilità</strong> (Art. 20): ricevere i tuoi dati in formato strutturato</Box>
                    <Box component="li" sx={listItemStyle}><strong>Opposizione</strong> (Art. 21): opporti al trattamento basato su legittimo interesse</Box>
                    <Box component="li" sx={listItemStyle}><strong>Revoca del consenso</strong> (Art. 7): revocare il consenso in qualsiasi momento</Box>
                  </Box>
                  <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, lineHeight: 1.8, color: alpha(theme.palette.primary.contrastText, 0.8) }}>
                    Per esercitare i tuoi diritti, scrivi a: <strong style={{ color: theme.palette.company.main }}>info@oracleprotection.it</strong>
                  </Typography>
                </CardContent>
              </Card>
            </Box>

            {/* 8. Sicurezza */}
            <Box>
              <Typography variant="overline" sx={{ color: 'company.main', fontWeight: 'fontWeightBold', display: 'block', mb: 2 }}>
                Art. 32 GDPR
              </Typography>
              <Typography variant="h4" sx={{ mb: 3, fontWeight: 700, color: 'primary.contrastText' }}>
                8. Misure di Sicurezza
              </Typography>
              <Card sx={{ bgcolor: alpha('#1A2332', 0.03), border: '1px solid', borderColor: 'grey.200' }}>
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, lineHeight: 1.8, color: alpha(theme.palette.primary.contrastText, 0.8) }}>
                    Adottiamo misure tecniche e organizzative appropriate per proteggere i tuoi dati personali, tra cui:
                  </Typography>
                  <Box component="ul" sx={{ pl: 0, m: 0, mt: 2 }}>
                    <Box component="li" sx={listItemStyle}>Connessione sicura HTTPS con crittografia TLS</Box>
                    <Box component="li" sx={listItemStyle}>Accesso ai dati limitato al personale autorizzato</Box>
                    <Box component="li" sx={listItemStyle}>Backup regolari e sistemi di disaster recovery</Box>
                    <Box component="li" sx={listItemStyle}>Hosting su server conformi agli standard di sicurezza</Box>
                  </Box>
                </CardContent>
              </Card>
            </Box>

          </Stack>
        </Container>
      </Box>

      {/* CTA Section - Reclamo e Contatti */}
      <Box sx={{ py: { xs: 5, md: 6 }, bgcolor: '#1A2332' }}>
        <Container>
          <Stack spacing={4} alignItems="center" textAlign="center">
            <Typography variant="overline" sx={{ color: 'company.main', fontWeight: 'fontWeightBold', letterSpacing: 2 }}>
              Art. 77 GDPR
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, color: 'common.white' }}>
              Diritto di Reclamo e Contatti
            </Typography>
            <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, color: alpha('#ffffff', 0.8), lineHeight: 1.8, maxWidth: 700 }}>
              Se ritieni che il trattamento dei tuoi dati personali violi il GDPR, hai diritto di proporre reclamo all&apos;Autorità Garante per la Protezione dei Dati Personali:
            </Typography>
            <Card sx={{ bgcolor: alpha('#ffffff', 0.05), border: '1px solid', borderColor: alpha('#ffffff', 0.1), maxWidth: 500 }}>
              <CardContent sx={{ p: 3 }}>
                <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, color: 'common.white', fontWeight: 600, mb: 1 }}>
                  Garante per la Protezione dei Dati Personali
                </Typography>
                <Typography sx={{ fontSize: { xs: '0.9rem', md: '1rem' }, color: alpha('#ffffff', 0.7) }}>
                  www.gpdp.it - Piazza Venezia 11, 00187 Roma
                </Typography>
              </CardContent>
            </Card>
            
            <Typography variant="h6" sx={{ color: 'common.white', mt: 2 }}>
              Per qualsiasi domanda sulla privacy:
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Iconify icon="solar:letter-bold" sx={{ color: 'company.main', width: 24, height: 24 }} />
                <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, color: 'common.white', fontWeight: 600 }}>
                  info@oracleprotection.it
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <Iconify icon="solar:phone-bold" sx={{ color: 'company.main', width: 24, height: 24 }} />
                <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, color: 'common.white', fontWeight: 600 }}>
                  +39 392 926 4907
                </Typography>
              </Stack>
            </Stack>
            <Typography sx={{ fontSize: { xs: '0.85rem', md: '0.9rem' }, fontStyle: 'italic', color: alpha('#ffffff', 0.5), mt: 3 }}>
              Ultimo aggiornamento: {new Date().toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })}
            </Typography>
          </Stack>
        </Container>
      </Box>
    </>
  );
}
