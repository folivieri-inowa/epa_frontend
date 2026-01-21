import PropTypes from 'prop-types';

import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

export default function HtmlText({ 
  text,
  children, 
  component = Typography,
  ...other 
}) {
  // Usa text se fornito, altrimenti children
  const content = text || children;
  
  // Se content non è una stringa, ritorna null o un messaggio di errore
  if (typeof content !== 'string') {
    console.warn('HtmlText: content is not a string', typeof content, content);
    return null;
  }
  
  // Controlla se il contenuto contiene tag HTML complessi come <ul>, <li>, <span>, etc.
  const hasComplexHtml = content && /<(ul|ol|li|strong|em|b|i|span)\b[^>]*>/i.test(content);
  
  const Component = component;

  if (hasComplexHtml) {
    // Usa dangerouslySetInnerHTML per HTML complesso
    return (
      <Component
        {...other}
        sx={{
          ...other.sx,
          // Stili per liste HTML interne
          '& ul, & ol': {
            pl: 0,
            m: 0,
            mt: 2,
            listStyle: 'none',
          },
          '& li': {
            position: 'relative',
            pl: 2,
            mb: 1,
            '&::before': {
              content: '"▸"',
              color: 'company.main',
              position: 'absolute',
              left: 0,
            },
          },
          '& ul ul, & ol ol': {
            mt: 1,
            ml: 2,
          },
        }}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  }

  // Per HTML semplice (solo <br />), converti in line breaks
  const processedText = content
    ?.replace(/<br\s*\/?><br\s*\/?>/gi, '\n\n')
    ?.replace(/<br\s*\/?>/gi, '\n');

  return (
    <Component
      {...other}
      sx={{
        whiteSpace: 'pre-line', // Questo fa sì che i \n vengano interpretati come line breaks
        ...other.sx,
      }}
    >
      {processedText}
    </Component>
  );
}

HtmlText.propTypes = {
  text: PropTypes.string,
  children: PropTypes.string,
  component: PropTypes.elementType,
};
